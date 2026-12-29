import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import AxeBuilder from "@axe-core/playwright";
import { chromium, firefox, webkit } from "playwright";

// Explicit deadlines are required when running Playwright directly rather than
// through Playwright Test. A stuck call must fail, never silently skip a check.
const WAIT_MS = 30_000;
const SUITE_MS = 24 * 60 * 1000;
let activeCheck = "initialization";
const suiteWatchdog = setTimeout(() => {
  console.error(`FAIL browser suite deadline exceeded while running: ${activeCheck}`);
  process.exit(1);
}, SUITE_MS);
suiteWatchdog.unref();

async function bounded(promise, label, timeout = WAIT_MS) {
  let timer;
  try {
    return await Promise.race([
      promise,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error(`${label} did not finish within ${timeout}ms`)), timeout);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

async function newContext(engine, options) {
  const context = await bounded(engine.newContext(options), "create browser context");
  context.setDefaultTimeout(WAIT_MS);
  context.setDefaultNavigationTimeout(WAIT_MS);
  return context;
}

// Count temporary snapshots without an indefinite IndexedDB request. A failed,
// blocked or timed-out request rejects the existing assertion rather than
// returning a fabricated count. Close the connection on every outcome.
async function snapshotCount(page) {
  return bounded(page.evaluate((timeout) => new Promise((resolve, reject) => {
    let db;
    let finished = false;
    const finish = (error, value) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      db?.close();
      if (error) reject(error);
      else resolve(value);
    };
    const timer = setTimeout(() => finish(new Error("IndexedDB snapshot count timed out")), timeout);
    const request = indexedDB.open("catnamed-dog-atelier-state");
    request.onerror = () => finish(request.error || new Error("IndexedDB open failed"));
    request.onblocked = () => finish(new Error("IndexedDB open was blocked"));
    request.onsuccess = () => {
      db = request.result;
      if (finished) { db.close(); return; }
      try {
        const transaction = db.transaction("snapshots");
        transaction.onabort = () => finish(transaction.error || new Error("IndexedDB count transaction aborted"));
        transaction.onerror = () => finish(transaction.error || new Error("IndexedDB count transaction failed"));
        const count = transaction.objectStore("snapshots").count();
        count.onerror = () => finish(count.error || new Error("IndexedDB count failed"));
        count.onsuccess = () => finish(null, count.result);
      } catch (error) { finish(error); }
    };
  }), WAIT_MS), "IndexedDB snapshot count", WAIT_MS + 5_000);
}

const root = resolve(fileURLToPath(new URL("../", import.meta.url)));
const locales = ["", "ar", "cs", "es", "fr", "hi", "it", "pt", "ru", "ur"];
const pages = ["", "dress-your-pet", "lyrics"];
const routes = locales.flatMap((locale) => pages.map((page) => {
  const path = [locale, page].filter(Boolean).join("/");
  return `/${path}${path ? "/" : ""}`;
}));
const representative = ["/", "/dress-your-pet/", "/lyrics/", "/ar/", "/ur/dress-your-pet/"];
const atelierRoutes = locales.map((locale) => `/${locale}${locale ? "/" : ""}`);
const viewports = [
  { width: 320, height: 640 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
];
const mime = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mp3": "audio/mpeg",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

function routeFile(pathname) {
  const relative = decodeURIComponent(pathname).replace(/^\/+/, "");
  const candidate = resolve(root, relative || ".");
  if (candidate !== root && !candidate.startsWith(root + sep)) return null;
  return candidate;
}

const server = createServer(async (request, response) => {
  let file = routeFile(new URL(request.url, "http://localhost").pathname);
  try {
    if (!file) throw new Error("outside root");
    if ((await stat(file)).isDirectory()) file = resolve(file, "index.html");
    response.writeHead(200, { "content-type": mime[extname(file)] || "application/octet-stream" });
    response.end(await readFile(file));
  } catch {
    const notFound = await readFile(resolve(root, "404.html"));
    response.writeHead(404, { "content-type": "text/html; charset=utf-8" });
    response.end(notFound);
  }
});

await bounded(new Promise((resolveListen, rejectListen) => {
  server.once("error", rejectListen);
  server.listen(0, "127.0.0.1", resolveListen);
}), "start test HTTP server");
const address = server.address();
const baseUrl = `http://127.0.0.1:${address.port}`;
const browser = await chromium.launch({ headless: true, timeout: WAIT_MS });
let failures = 0;

async function check(name, task) {
  activeCheck = name;
  console.log(`START ${name}`);
  try {
    await task();
    console.log(`PASS ${name}`);
  } catch (error) {
    failures += 1;
    console.error(`FAIL ${name}\n${error.stack || error}`);
  }
}

// Use a fresh context for tests that deliberately clear storage or inject a
// missing snapshot. On a failure, emit synthetic-fixture state rather than
// only the final 30-second timeout; never log a private portrait or token.
async function withRecoveryFixture(name, task) {
  const context = await newContext(browser, { viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  const messages = [];
  const note = (kind, value) => { if (messages.length < 40) messages.push({ kind, value }); };
  page.on("pageerror", (error) => note("pageerror", error.message));
  page.on("console", (message) => {
    if (["warning", "error"].includes(message.type())) note(message.type(), message.text());
  });
  page.on("requestfailed", (request) => note("requestfailed", { url: request.url(), error: request.failure()?.errorText }));
  page.on("response", (response) => {
    if (response.status() >= 400) note("response", { url: response.url(), status: response.status() });
  });
  try {
    await page.bringToFront();
    await task(page);
  } catch (error) {
    let state = null;
    try {
      state = await page.evaluate(() => ({
        url: location.href,
        readyState: document.readyState,
        visibilityState: document.visibilityState,
        documentHasFocus: document.hasFocus(),
        activeElement: { id: document.activeElement?.id, tagName: document.activeElement?.tagName },
        language: document.documentElement.lang,
        hasPawLive: !!document.querySelector(".paw-live"),
        hasAtelierState: !!window.CoutureAtelierState,
        directPositioning: document.querySelector("#art")?.dataset.directPositioning,
        hasMusic: !!document.getElementById("atelier-music"),
        hasNavigationMarker: sessionStorage.getItem("catnamed-dog:atelier-navigation:v2") !== null,
        message: document.getElementById("message")?.textContent,
        restoreFocusDropped: window.restoreFocusDropped === true,
        scripts: [...document.scripts].map((script) => script.src),
      }));
    } catch (readError) {
      note("diagnostic-read", String(readError));
    }
    console.error("RECOVERY FIXTURE DIAGNOSTIC " + name + " " + JSON.stringify({ state, messages }));
    throw error;
  } finally {
    await context.close();
  }
}

async function requireAtelierReady(page) {
  // Poll by elapsed time rather than animation frames; Chromium may throttle
  // animation frames during a reload or inactive-tab transition in Linux CI.
  await page.waitForFunction(() => document.readyState === "complete" &&
    !!window.CoutureAtelierState &&
    document.getElementById("art")?.dataset.directPositioning === "true" &&
    !!document.getElementById("atelier-music"), null, { polling: 100 });
}
async function requireFailedRestoration(page, expectedFocus) {
  await requireAtelierReady(page);
  // Preserve both original privacy and accessible-focus expectations.
  // Separate waits distinguish missing cleanup, absent status, and focus.
  await page.waitForFunction(() => sessionStorage.getItem("catnamed-dog:atelier-navigation:v2") === null, null, { polling: 100 });
  await page.waitForFunction(() => document.getElementById("message")?.textContent.includes("could not be restored"), null, { polling: 100 });
  await page.waitForFunction((target) => document.activeElement?.id === target, expectedFocus, { polling: 100 });
  assert.equal(await page.evaluate(() => sessionStorage.getItem("catnamed-dog:atelier-navigation:v2")), null);
  assert.match(await page.locator("#message").textContent(), /could not be restored/);
}

try {
  const routeContext = await newContext(browser, { viewport: { width: 1280, height: 900 } });
  await check("all published routes load without page errors or failed local resources", async () => {
    for (const route of routes) {
      const page = await routeContext.newPage();
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("response", (response) => {
        if (response.url().startsWith(baseUrl) && response.status() >= 400) {
          errors.push(`${response.status()} ${response.url()}`);
        }
      });
      const response = await page.goto(baseUrl + route, { waitUntil: "networkidle" });
      assert.equal(response.status(), 200, route);
      assert.deepEqual(errors, [], route);
      assert.equal(await page.locator("main").count(), 1, route);
      await page.close();
    }
  });

  await check("unknown routes return a localized accessible 404", async () => {
    const language = {
      "": "en-US",
      ar: "ar-SA",
      cs: "cs-CZ",
      es: "es-ES",
      fr: "fr-FR",
      hi: "hi-IN",
      it: "it-IT",
      pt: "pt-BR",
      ru: "ru-RU",
      ur: "ur-PK",
    };
    for (const locale of locales) {
      const page = await routeContext.newPage();
      const path = `/${locale}${locale ? "/" : ""}missing-portrait/`;
      const response = await page.goto(baseUrl + path, { waitUntil: "networkidle" });
      assert.equal(response.status(), 404);
      assert.equal(await page.locator("html").getAttribute("lang"), language[locale]);
      assert.equal(await page.locator("#main").getAttribute("tabindex"), "-1");
      assert.equal(new URL(await page.locator("#not-found-home").getAttribute("href"), baseUrl).pathname, `/${locale}${locale ? "/" : ""}`);
      const audit = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      assert.deepEqual(audit.violations.filter(({ impact }) => impact === "critical" || impact === "serious"), [], path);
      await page.close();
    }
  });

  await check("all published routes pass WCAG 2.2 AA automated checks", async () => {
    const violations = [];
    // Both color modes, with folded sections open: a scan of the light page alone missed unreadable dark-mode buttons.
    for (const [colorScheme, route] of ["light", "dark"].flatMap((scheme) => routes.map((route) => [scheme, route]))) {
      const page = await routeContext.newPage();
      await page.emulateMedia({ colorScheme });
      await page.goto(baseUrl + route, { waitUntil: "networkidle" });
      await page.evaluate(() => { for (const section of document.querySelectorAll("main details")) section.open = true; });
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      const blocking = result.violations.filter(({ impact }) => impact === "critical" || impact === "serious");
      if (blocking.length) {
        violations.push({
          route,
          colorScheme,
          rules: blocking.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) })),
        });
      }
      await page.close();
    }
    assert.deepEqual(violations, []);
  });

  await check("representative routes reflow without horizontal scrolling", async () => {
    for (const route of representative) {
      for (const viewport of viewports) {
        const page = await routeContext.newPage();
        await page.setViewportSize(viewport);
        await page.goto(baseUrl + route, { waitUntil: "networkidle" });
        const sizes = await page.evaluate(() => ({
          client: document.documentElement.clientWidth,
          scroll: document.documentElement.scrollWidth,
        }));
        assert.ok(sizes.scroll <= sizes.client, `${route} at ${viewport.width}x${viewport.height}: ${JSON.stringify(sizes)}`);
        await page.close();
      }
    }
  });

  await check("Atelier navigation footer stays in bounds and readable in both writing directions", async () => {
    const footerRoutes = ["/", "/ar/", "/dress-your-pet/", "/ar/dress-your-pet/", "/lyrics/", "/ar/lyrics/"];
    const footerWidths = [320, 375, 390, 430, 768, 1024, 1090, 1091, 1280, 1363, 1440, 1920];
    const groups = ["meet", "notes", "play", "learn"];
    for (const colorScheme of ["light", "dark"]) {
      const context = await newContext(browser, { viewport: { width: 1363, height: 900 }, colorScheme, reducedMotion: "reduce" });
      try {
        for (const route of footerRoutes) {
          const page = await context.newPage();
          await page.goto(baseUrl + route, { waitUntil: "networkidle" });
          const footer = page.locator("footer .cnd-subdomain-footer-directory");
          assert.equal(await footer.count(), 1, route);
          await footer.waitFor({ state: "visible" });
          for (const width of footerWidths) {
            await page.setViewportSize({ width, height: 900 });
            const verify = async (state) => {
              const data = await footer.evaluate((directory) => {
                const host = directory.parentElement;
                const bounds = directory.getBoundingClientRect(), frame = host.getBoundingClientRect();
                const luminance = (color) => {
                  const rgb = color.match(/[\d.]+/g).slice(0, 3).map(Number).map((channel) => channel / 255)
                    .map((channel) => channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4);
                  return .2126 * rgb[0] + .7152 * rgb[1] + .0722 * rgb[2];
                };
                const background = (element) => {
                  for (let node = element; node; node = node.parentElement) {
                    const color = getComputedStyle(node).backgroundColor;
                    if (color !== "rgba(0, 0, 0, 0)" && color !== "transparent") return color;
                  }
                  return "rgb(255, 255, 255)";
                };
                const contrast = [...directory.querySelectorAll(".cnd-footer-nav>a,.cnd-footer-nav>details>summary,.cnd-footer-nav>details[open]>div>a")]
                  .filter((element) => element.getClientRects().length).map((element) => {
                    const a = luminance(getComputedStyle(element).color), b = luminance(background(element));
                    return { label: element.textContent.trim(), ratio: (Math.max(a,b) + .05) / (Math.min(a,b) + .05) };
                  });
                const panels = [...directory.querySelectorAll("details[open]>div")].map((element) => {
                  const rect = element.getBoundingClientRect();
                  return { left: rect.left, right: rect.right };
                });
                return {
                  body: [document.body.scrollWidth, document.body.clientWidth],
                  root: [document.documentElement.scrollWidth, document.documentElement.clientWidth],
                  directory: [bounds.left, bounds.right], frame: [frame.left, frame.right],
                  panels, contrast, direction: document.documentElement.dir || "ltr"
                };
              });
              const label = `${route} ${colorScheme} ${width}px ${state}`;
              assert.equal(data.direction, route.startsWith("/ar/") ? "rtl" : "ltr", label);
              assert.ok(data.body[0] <= data.body[1] + 1, `${label}: body overflow ${data.body}`);
              assert.ok(data.root[0] <= data.root[1] + 1, `${label}: root overflow ${data.root}`);
              assert.ok(data.directory[0] >= data.frame[0] - 1 && data.directory[1] <= data.frame[1] + 1, `${label}: directory outside footer`);
              assert.ok(data.panels.every(({left,right}) => left >= -1 && right <= width + 1), `${label}: panel outside viewport`);
              assert.ok(data.contrast.length >= 7, `${label}: missing primary links`);
              assert.ok(data.contrast.every(({ratio}) => ratio >= 4.5), `${label}: insufficient footer contrast ${JSON.stringify(data.contrast.filter(({ratio}) => ratio < 4.5))}`);
            };
            await verify("closed");
            for (const name of groups) {
              const group = footer.locator(`[data-cnd-group="${name}"]`);
              const summary = group.locator("summary");
              await summary.press("Enter");
              assert.equal(await group.evaluate((element) => element.open), true, `${route} ${width}px ${name} open`);
              await verify(name);
              await group.locator("div>a").first().hover();
              await verify(name + " hover");
              await summary.press("Escape");
              assert.equal(await group.evaluate((element) => element.open), false, `${route} ${width}px ${name} closed`);
            }
          }
          await page.close();
        }
      } finally {
        await bounded(context.close(), "close footer regression context");
      }
    }
  });

  await check("desktop content reflows at a 200 percent equivalent viewport", async () => {
    for (const route of representative) {
      const page = await routeContext.newPage();
      await page.setViewportSize({ width: 640, height: 450 });
      await page.goto(baseUrl + route, { waitUntil: "networkidle" });
      const sizes = await page.evaluate(() => ({
        client: document.documentElement.clientWidth,
        scroll: document.documentElement.scrollWidth,
      }));
      assert.ok(sizes.scroll <= sizes.client, `${route}: ${JSON.stringify(sizes)}`);
      await page.close();
    }
  });

  await check("keyboard focus remains visible and unobscured", async () => {
    for (const route of representative) {
      const page = await routeContext.newPage();
      await page.goto(baseUrl + route, { waitUntil: "networkidle" });
      for (let index = 0; index < 90; index += 1) {
        await page.keyboard.press("Tab");
        const focus = await page.evaluate(() => {
          const element = document.activeElement;
          if (!(element instanceof HTMLElement) || element === document.body) return null;
          const rect = element.getBoundingClientRect();
          const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
          const outline = {
            left: rect.left - 6,
            right: rect.right + 6,
            top: rect.top - 6,
            bottom: rect.bottom + 6,
          };
          const companionOverlap = [...document.querySelectorAll("#paw-stage button")].filter((button) => {
            const style = getComputedStyle(button);
            return style.display !== "none" && style.visibility !== "hidden" && button.getClientRects().length > 0;
          }).some((button) => {
            if (document.querySelector("#paw-stage").contains(element)) return false;
            const control = button.getBoundingClientRect();
            return control.left < outline.right && control.right > outline.left
              && control.top < outline.bottom && control.bottom > outline.top;
          });
          return {
            id: element.id,
            visible: rect.width > 0 && rect.height > 0,
            unobscured: hit === element || element.contains(hit),
            companionOverlap,
            // This check has failed once without a trace. If it does again, the message says what was in the way.
            scene: JSON.stringify({
              tab: `${element.tagName}.${element.className} ${(element.textContent || "").trim().slice(0, 24)}`,
              at: [rect.left, rect.top, rect.width, rect.height].map(Math.round),
              under: hit && `${hit.tagName}#${hit.id}`,
              page: Math.round(document.body.scrollTop), window: Math.round(scrollY),
              invitation: document.querySelector("#paw-invite")?.hidden === false, ms: Math.round(performance.now()),
            }),
          };
        });
        if (focus) {
          assert.equal(focus.visible, true, `${route}: #${focus.id} ${focus.scene}`);
          assert.equal(focus.unobscured, true, `${route}: #${focus.id} ${focus.scene}`);
          assert.equal(focus.companionOverlap, false, `${route}: #${focus.id} ${focus.scene}`);
        }
      }
      await page.close();
    }
  });

  await check("the invitation gives way to a keyboard visitor on a narrow screen", async () => {
    // Where the invitation goes depends on where Daniel stands and how long its wording is.
    // Extra width stands in for a long wording, so it always has to float here.
    const context = await newContext(browser, { viewport: { width: 390, height: 700 } });
    try {
      for (const route of ["/lyrics/"]) {
        const page = await context.newPage();
        await page.goto(baseUrl + route, { waitUntil: "networkidle" });
        await page.evaluate(() => { document.querySelector("#paw-invite").style.minWidth = "300px"; });
        await page.locator("#paw-invite").waitFor({ state: "visible" });
        const floating = await page.evaluate(() => document.querySelector("#paw-invite").getBoundingClientRect().bottom <= document.querySelector("#paw-stage").getBoundingClientRect().top);
        assert.equal(floating, true, `${route}: the invitation should float above the strip at this width`);
        await page.keyboard.press("Tab");
        const after = await page.evaluate(() => ({ focused: document.activeElement !== document.body, hidden: document.querySelector("#paw-invite").hidden }));
        assert.deepEqual(after, { focused: true, hidden: true }, route);
        await page.close();
      }
    } finally {
      await bounded(context.close(), "close invitation context");
    }
  });

  await check("companion never blocks pointer controls at representative scroll positions", async () => {
    for (const viewport of [
      { width: 320, height: 640 },
      { width: 540, height: 800 },
      { width: 768, height: 800 },
      { width: 1024, height: 768 },
      { width: 1440, height: 900 },
    ]) {
      const page = await routeContext.newPage();
      await page.setViewportSize(viewport);
      await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
      const height = await page.evaluate(() => document.body.scrollHeight - document.body.clientHeight);
      for (const expanded of [false, true]) {
        if (expanded) await page.locator("#paw-menu").click();
        for (const progress of [0, 0.25, 0.5, 0.75, 1]) {
          await page.evaluate((y) => document.body.scrollTo(0, y), Math.max(0, height * progress));
          await page.waitForTimeout(120);
          const collisions = await page.evaluate(() => {
            const edge = document.body.getBoundingClientRect().bottom;
            const strip = document.getElementById("paw-stage").getBoundingClientRect();
            if (edge > strip.top + 1) return ["Companions overlap the scroll viewport"];
            const pageControls = [...document.querySelectorAll("button,input,select,summary,a")].filter((element) => {
              if (document.querySelector("#paw-stage").contains(element) || element.getClientRects().length === 0) return false;
              const rect = element.getBoundingClientRect();
              return rect.bottom > 0 && rect.top < innerHeight;
            });
            const pawControls = [...document.querySelectorAll("#paw-stage button,#paw-stage canvas")].filter((element) => {
              const style = getComputedStyle(element);
              return style.display !== "none" && style.visibility !== "hidden" && element.getClientRects().length > 0;
            });
            return pageControls.flatMap((pageControl) => {
              const a = pageControl.getBoundingClientRect();
              return pawControls.flatMap((pawControl) => {
                const b = pawControl.getBoundingClientRect();
                return a.left < b.right && a.right > b.left && a.top < b.bottom && Math.min(a.bottom, edge) > b.top
                  ? [{ page: pageControl.id || pageControl.textContent?.trim().slice(0, 20), paw: pawControl.id || pawControl.className }]
                  : [];
              });
            });
          });
          assert.deepEqual(collisions, [], `${viewport.width}x${viewport.height} at ${progress}, expanded=${expanded}`);
        }
      }
      await page.close();
    }
  });

  await check("companion controls provide at least 44 pixel targets", async () => {
    const page = await routeContext.newPage();
    await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
    await page.locator("#paw-menu").click();
    const smallTargets = await page.locator("#paw-stage button:visible").evaluateAll((buttons) =>
      buttons.flatMap((button) => {
        const rect = button.getBoundingClientRect();
        return rect.width < 44 || rect.height < 44
          ? [{ id: button.id, width: rect.width, height: rect.height }]
          : [];
      }));
    assert.deepEqual(smallTargets, []);
    await page.close();
  });

  await check("companion controls announce reactions and preserve origin-local preferences", async () => {
    const page = await routeContext.newPage();
    await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
    await page.evaluate(() => localStorage.clear());
    await page.reload({ waitUntil: "networkidle" });
    await page.locator("#paw-dan").click();
    await page.waitForFunction(() => {
      const status = document.querySelector("#paw-stage .talk");
      return status && !status.hidden && status.textContent.trim().length > 0;
    });
    assert.match(await page.locator("#paw-stage .paw-live").textContent(), /Hey, Dog\. Where’d you get that sail\?/);
    await page.locator("#paw-dog").click();
    await page.waitForFunction(() => document.querySelector("#paw-stage .paw-live")?.textContent.includes("Dog purrs"));
    assert.match(await page.locator("#paw-stage .paw-live").textContent(), /Dog purrs/);
    await page.locator("#paw-menu").click();
    assert.equal(await page.evaluate(() => document.activeElement?.id), "paw-pause");
    await page.keyboard.press("Tab");
    assert.equal(await page.evaluate(() => document.activeElement?.id), "paw-sound");
    await page.keyboard.press("Tab");
    assert.equal(await page.evaluate(() => document.activeElement?.id), "paw-hide");
    await page.locator("#paw-sound").click();
    await page.locator("#paw-pause").click();
    await page.locator("#paw-hide").click();
    await page.reload({ waitUntil: "networkidle" });
    assert.equal(await page.locator("#paw-dan").isHidden(), true);
    assert.equal(await page.locator("#paw-sound").getAttribute("aria-pressed"), "false");
    assert.match(await page.locator("#paw-pause").getAttribute("aria-label"), /Play/);
    await page.close();
  });

  await check("companion motion preference keeps user pause intent separate", async () => {
    const page = await routeContext.newPage();
    await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
    await page.evaluate(() => localStorage.clear());
    await page.reload({ waitUntil: "networkidle" });
    await page.locator("#paw-menu").click();
    await page.locator("#paw-pause").click();
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem("catnamed-dog:paw:v1")).stopped), true);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForFunction(() => document.querySelector("#paw-pause")?.getAttribute("aria-label") === "Play");
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.waitForFunction(() => document.querySelector("#paw-pause")?.getAttribute("aria-label") === "Play");
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem("catnamed-dog:paw:v1")).stopped), true);
    assert.match(await page.locator("#paw-pause").getAttribute("aria-label"), /Play/);
    await page.locator("#paw-pause").click();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForFunction(() => document.querySelector("#paw-pause")?.getAttribute("aria-label") === "Play");
    await page.locator("#paw-pause").click();
    assert.match(await page.locator("#paw-pause").getAttribute("aria-label"), /Pause/);
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem("catnamed-dog:paw:v1")).stopped), false);
    await page.reload({ waitUntil: "networkidle" });
    assert.match(await page.locator("#paw-pause").getAttribute("aria-label"), /Play/);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.close();
  });

  await check("repeated petting throttles duplicate live announcements", async () => {
    await withRecoveryFixture("petting", async (page) => {
      await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
      await page.locator(".paw-live").waitFor({ state: "attached" });
      await page.evaluate(() => localStorage.clear());
      await page.reload({ waitUntil: "networkidle" });
      await page.locator(".paw-live").waitFor({ state: "attached" });
      await page.evaluate(() => {
        window.purrUpdates = 0;
        new MutationObserver(() => { window.purrUpdates += 1; })
          .observe(document.querySelector(".paw-live"), { childList: true, characterData: true, subtree: true });
      });
      await page.locator("#paw-dog").click();
      await page.locator("#paw-dog").click();
      assert.ok((await page.evaluate(() => window.purrUpdates)) <= 2);
    });
  });

  await check("canvas description follows the selected look and names", async () => {
    for (const route of atelierRoutes) {
      const page = await routeContext.newPage();
      await page.goto(baseUrl + route, { waitUntil: "networkidle" });
      const selectedCape = await page.locator("#choice-cape option").nth(1).textContent();
      await page.locator("#choice-cape").selectOption("1");
      await page.waitForFunction((name) => document.querySelector("#art-summary")?.textContent.includes(name), selectedCape);
      assert.ok((await page.locator("#art-summary").textContent()).includes(selectedCape), route);
      await page.locator("#both").click();
      await page.locator("#includeGuest").check();
      await page.locator("#name").fill("Daniel");
      await page.locator("#petName").fill("Luna");
      await page.locator("#sampleSelf").click();
      await page.waitForFunction(() => document.querySelector("#art-summary")?.textContent.includes("Daniel"));
      const boothSummary = await page.locator("#art-summary").textContent();
      assert.match(boothSummary, /Daniel/);
      assert.match(boothSummary, /Luna/);
      assert.ok((await page.locator("#cameraView").getAttribute("aria-label"))?.trim(), route);
      await page.close();
    }
  });

  await check("valid booth composition creates a signed JPEG download", async () => {
    const page = await routeContext.newPage();
    await page.goto(baseUrl + "/dress-your-pet/", { waitUntil: "networkidle" });
    await page.locator("#both").click();
    await page.locator("#sampleSelf").click();
    await page.locator("#name").fill("Daniel");
    await page.waitForFunction(() => !document.querySelector("#download").disabled);
    const download = page.waitForEvent("download");
    await page.locator("#download").click();
    assert.equal((await download).suggestedFilename(), "midnight-majlis-signed-by-dog.jpg");
    await page.close();
  });

  await check("language navigation restores wardrobe, placement, names, and uploaded photos", async () => {
    const page = await routeContext.newPage();
    const fixture = JSON.parse(await readFile(new URL("./photo-fixtures.json", import.meta.url), "utf8"));
    await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
    await page.locator("#guest").click();
    await page.locator("#petfile").setInputFiles({
      name: "pet.png",
      mimeType: "image/png",
      buffer: Buffer.from(fixture.PNG, "base64"),
    });
    await page.waitForFunction(() => !document.querySelector("#eraseCut").disabled);
    await page.locator("#choice-cape").selectOption("3");
    await page.locator("#adjust").evaluate((details) => { details.open = true; });
    await page.locator("#x").fill("61");
    await page.locator("#both").click();
    await page.locator("#includeGuest").check();
    await page.locator("#name").fill("Daniel");
    await page.locator("#petName").fill("Luna");
    await page.locator("#sampleSelf").click();
    await page.locator(".cnd-language-picker:visible summary").first().click();
    await page.locator("a[hreflang=\"es-ES\"]:visible").first().click();
    await page.waitForURL("**/es/");
    await page.waitForFunction(() => document.querySelector("#name")?.value === "Daniel" && !document.querySelector("#download").disabled);
    assert.equal(await page.locator("#both").getAttribute("aria-pressed"), "true");
    assert.equal(await page.locator("#choice-cape").inputValue(), "3");
    assert.equal(await page.locator("#x").inputValue(), "61");
    assert.equal(await page.locator("#name").inputValue(), "Daniel");
    assert.equal(await page.locator("#petName").inputValue(), "Luna");
    assert.equal(await page.locator("#includeGuest").isChecked(), true);
    assert.equal(await page.evaluate(() => sessionStorage.getItem("catnamed-dog:atelier-navigation:v2")), null);
    for (const [hrefLang, pathname] of [
      ["fr-FR", "/fr/"],
      ["it-IT", "/it/"],
      ["cs-CZ", "/cs/"],
      ["hi-IN", "/hi/"],
      ["ur-PK", "/ur/"],
      ["ru-RU", "/ru/"],
      ["pt-BR", "/pt/"],
      ["ar-SA", "/ar/"],
      ["en", "/"],
    ]) {
      await page.locator(".cnd-language-picker:visible summary").first().click();
      const next = hrefLang === "en"
        ? page.locator("a[hreflang=\"en\"]:visible, a[hreflang=\"en-US\"]:visible").first()
        : page.locator(`a[hreflang=\"${hrefLang}\"]:visible`).first();
      await next.click();
      await page.waitForURL(`**${pathname}`);
      await page.waitForFunction(() => document.querySelector("#name")?.value === "Daniel");
      assert.equal(await page.locator("#choice-cape").inputValue(), "3", pathname);
      assert.equal(await page.locator("#x").inputValue(), "61", pathname);
      assert.equal(await page.locator("#petName").inputValue(), "Luna", pathname);
      assert.equal(await page.evaluate(() => sessionStorage.getItem("catnamed-dog:atelier-navigation:v2")), null);
    }
    await page.close();
  });

  await check("language navigation restores an active cutout editing session", async () => {
    const page = await routeContext.newPage();
    const fixture = JSON.parse(await readFile(new URL("./photo-fixtures.json", import.meta.url), "utf8"));
    await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
    await page.locator("#guest").click();
    await page.locator("#petfile").setInputFiles({
      name: "pet.png",
      mimeType: "image/png",
      buffer: Buffer.from(fixture.PNG, "base64"),
    });
    await page.waitForFunction(() => !document.querySelector("#eraseCut").disabled);
    await page.locator("#eraseCut").click();
    await page.locator("#art").focus();
    for (let index = 0; index < 5; index += 1) await page.keyboard.press("Enter");
    assert.equal(await page.locator("#undoCut").isEnabled(), true);
    const before = await page.locator("#art").evaluate(async (canvas) => {
      const pixels = canvas.getContext("2d").getImageData(0, 100, canvas.width, canvas.height - 100).data;
      return [...new Uint8Array(await crypto.subtle.digest("SHA-256", pixels))].join(",");
    });
    await page.locator(".cnd-language-picker:visible summary").first().click();
    await page.locator("a[hreflang=\"fr-FR\"]:visible").first().click();
    await page.waitForURL("**/fr/");
    await page.waitForFunction(() => document.querySelector("#art")?.getAttribute("tabindex") === "0");
    assert.equal(await page.locator("#eraseCut").getAttribute("aria-pressed"), "true");
    assert.equal(await page.locator("#art").getAttribute("role"), null);
    assert.equal(await page.locator("#undoCut").isEnabled(), true);
    const restored = await page.locator("#art").evaluate(async (canvas) => {
      const pixels = canvas.getContext("2d").getImageData(0, 100, canvas.width, canvas.height - 100).data;
      return [...new Uint8Array(await crypto.subtle.digest("SHA-256", pixels))].join(",");
    });
    assert.equal(restored, before);
    for (let index = 0; index < 5; index += 1) await page.locator("#undoCut").click();
    assert.equal(await page.locator("#undoCut").isDisabled(), true);
    assert.equal(await page.evaluate(() => sessionStorage.getItem("catnamed-dog:atelier-navigation:v2")), null);
    assert.equal(await snapshotCount(page), 0);
    await page.close();
  });

  await check("language navigation restores in-progress keyboard fitting marks and LTR counters", async () => {
    const page = await routeContext.newPage();
    const fixture = JSON.parse(await readFile(new URL("./photo-fixtures.json", import.meta.url), "utf8"));
    await page.goto(baseUrl + "/dress-your-pet/", { waitUntil: "networkidle" });
    await page.locator("#petfile").setInputFiles({
      name: "pet.png",
      mimeType: "image/png",
      buffer: Buffer.from(fixture.PNG, "base64"),
    });
    await page.waitForFunction(() => !document.querySelector("#eraseCut").disabled);
    await page.locator("#measure").click();
    assert.equal(await page.evaluate(() => document.activeElement?.id), "art");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Enter");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("Enter");
    const before = await page.evaluate(async () => {
      const state = await window.CoutureAtelierState.snapshot();
      return { marks: state.marks, fitCursor: state.fitCursor };
    });
    assert.deepEqual(before.marks, [[52, 50], [52, 52], [50, 52]]);
    assert.equal(await page.locator("#fit-prompt bdi").textContent(), "4/5");
    assert.equal(await page.locator("#fit-prompt bdi").getAttribute("dir"), "ltr");

    for (const [hrefLang, pathname, dir] of [
      ["ur-PK", "/ur/dress-your-pet/", "rtl"],
      ["ar-SA", "/ar/dress-your-pet/", "rtl"],
    ]) {
      await page.locator(".cnd-language-picker:visible summary").first().click();
      await page.locator(`a[hreflang="${hrefLang}"]:visible`).first().click();
      await page.waitForURL(`**${pathname}`);
      await page.waitForFunction(() => document.querySelector("#fit-prompt bdi")?.textContent === "4/5");
      assert.equal(await page.locator("html").getAttribute("dir"), dir, pathname);
      assert.equal(await page.locator("#fit-prompt bdi").getAttribute("dir"), "ltr", pathname);
      assert.equal(await page.locator("#art").getAttribute("tabindex"), "0", pathname);
      assert.equal(await page.locator("#art").getAttribute("role"), null, pathname);
      const restored = await page.evaluate(async () => {
        const state = await window.CoutureAtelierState.snapshot();
        return { marks: state.marks, fitCursor: state.fitCursor };
      });
      assert.deepEqual(restored, before, pathname);
    }
    await page.close();
  });

  await check("rapid locale clicks create no orphaned private snapshots", async () => {
    const page = await routeContext.newPage();
    await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
    await page.locator("#both").click();
    await page.locator("#name").fill("Daniel");
    await page.locator(".cnd-language-picker:visible summary").first().click();
    await page.evaluate(() => {
      const link = document.querySelector(".cnd-language-picker:not([hidden]) a[hreflang=\"es-ES\"]")
        || document.querySelector(".cnd-language-picker a[hreflang=\"es-ES\"]");
      link.click();
      link.click();
    });
    await page.waitForURL("**/es/");
    await page.waitForFunction(() => !sessionStorage.getItem("catnamed-dog:atelier-navigation:v2"));
    const records = await snapshotCount(page);
    assert.equal(records, 0);
    await page.close();
  });

  await check("failed locale-state restoration removes private temporary data", async () => {
    await withRecoveryFixture("missing snapshot", async (page) => {
      await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
      await requireAtelierReady(page);
      await page.evaluate(() => localStorage.setItem("catnamed-dog:paw:v1", JSON.stringify({ stopped: false, silent: false, hidden: true })));
      await page.reload({ waitUntil: "networkidle" });
      await requireAtelierReady(page);
      await page.evaluate(() => sessionStorage.setItem("catnamed-dog:atelier-navigation:v2", "missing-snapshot"));
      assert.equal(await page.evaluate(() => sessionStorage.getItem("catnamed-dog:atelier-navigation:v2")), "missing-snapshot");
      await page.reload({ waitUntil: "networkidle" });
      await requireFailedRestoration(page, "message");
    });
  });

  await check("failed locale-state recovery retries dropped initial focus without stealing new interaction", async () => {
    for (const simulateInteraction of [null, "pointerdown", "keydown", "pagehide", "focus-only"]) {
      await withRecoveryFixture("dropped focus (" + (simulateInteraction || "no interaction") + ")", async (page) => {
      await page.addInitScript((interact) => {
        const focus = HTMLElement.prototype.focus;
        let dropped = false;
        HTMLElement.prototype.focus = function (...args) {
          if (this.id === "message" && !dropped && this.textContent.includes("could not be restored")) {
            dropped = true;
            window.restoreFocusDropped = true;
            if (interact) {
              // Model an interaction occurring while the browser settles focus.
              document.getElementById("dog").focus();
              if (interact !== "focus-only") window.dispatchEvent(interact === "pointerdown" ? new PointerEvent(interact) : interact === "keydown" ? new KeyboardEvent(interact) : new PageTransitionEvent(interact));
            }
            return;
          }
          return focus.apply(this, args);
        };
      }, simulateInteraction);
      await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
      await requireAtelierReady(page);
      await page.evaluate(() => {
        localStorage.setItem("catnamed-dog:paw:v1", JSON.stringify({ stopped: false, silent: false, hidden: true }));
        sessionStorage.setItem("catnamed-dog:atelier-navigation:v2", "missing-snapshot");
      });
      assert.equal(await page.evaluate(() => sessionStorage.getItem("catnamed-dog:atelier-navigation:v2")), "missing-snapshot");
      await page.reload({ waitUntil: "networkidle" });
      await requireFailedRestoration(page, simulateInteraction ? "dog" : "message");
      await page.waitForFunction(() => window.restoreFocusDropped === true, null, { polling: 100 });
      });
    }
  });

  await check("Dog appears before her wardrobe, with a status line in the page's language", async () => {
    const LOADING = "Unpacking the wardrobe. Dog doesn’t travel light.";
    const readings = ["zh-Hans", "zh-Hant", "ja", "ko", "de", "tr", "fa", "eo", "la", "tok"];
    const seen = new Set();
    for (const path of [...atelierRoutes, ...atelierRoutes.map((route) => route + "dress-your-pet/"), ...readings.map((id) => `/?reading=${id}`)]) {
      const context = await newContext(browser, { viewport: { width: 390, height: 844 } });
      const page = await context.newPage();
      const release = [];
      let wardrobeOpen = false;
      await page.route(/\/majlis\/atelier-catalog\/[^/]+\.(webp|png)$/, async (route) => {
        if (!wardrobeOpen) await new Promise((resolve) => release.push(resolve));
        await route.continue();
      });
      await page.goto(baseUrl + path, { waitUntil: "domcontentloaded" });
      await page.waitForFunction(() => Boolean(assets.dog && assets.spaniel));
      const reading = new URL(path, baseUrl).searchParams.get("reading");
      if (reading) await page.waitForFunction((english) => document.querySelector("#message").textContent !== english, LOADING);
      const places = () => page.evaluate(() => ["message", "surprise", "angle", "download"].map((id) => Math.round(document.getElementById(id).getBoundingClientRect().top + scrollY)));
      // The header above can still settle while the site's fonts arrive. That isn't the wardrobe, so wait until
      // the page has held still for a second. From then on, only the wardrobe can move anything.
      let before = await places();
      for (let still = 0; still < 5;) {
        await page.waitForTimeout(200);
        const now = await places();
        still = String(now) === String(before) ? still + 1 : 0;
        before = now;
      }
      const early = await page.evaluate(() => {
        const canvas = document.querySelector("#art");
        const { data } = canvas.getContext("2d").getImageData(400, 300, 400, 600);
        const colors = new Set();
        for (let i = 0; i < data.length; i += 400) colors.add(`${data[i] >> 3},${data[i + 1] >> 3},${data[i + 2] >> 3}`);
        return { colors: colors.size, wardrobe: Boolean(assets.catalog), message: document.querySelector("#message").textContent, download: document.querySelector("#download").disabled };
      });
      assert.equal(early.wardrobe, false, path);
      assert.ok(early.colors > 100, `${path}: the portrait is blank (${early.colors} colors)`);
      assert.ok(early.message.trim(), path);
      if (path !== "/" && path !== "/dress-your-pet/") assert.notEqual(early.message, LOADING, path);
      assert.equal(early.download, true, path);
      seen.add(early.message);
      wardrobeOpen = true;
      release.forEach((go) => go());
      await page.waitForFunction((line) => assets.catalog && document.querySelector("#message").textContent !== line, early.message);
      await page.waitForFunction(() => !document.querySelector("#download").disabled);
      const after = await places();
      assert.ok(before.every((top, index) => Math.abs(top - after[index]) <= 2), `${path}: controls moved from ${before} to ${after}`);
      await context.close();
    }
    assert.equal(seen.size, 20, "one distinct line in each edition");
  });

  await check("the ten newer languages get their words before the wardrobe", async () => {
    const context = await newContext(browser, { viewport: { width: 390, height: 844 } });
    for (const reading of ["ja", "de", "tok"]) {
      const page = await context.newPage();
      const order = [];
      page.on("request", (request) => { if (request.url().includes("/majlis/atelier-catalog/") && request.resourceType() === "image") order.push("wardrobe"); });
      page.on("requestfinished", (request) => { if (request.url().includes("/locale/readings-v1.js")) order.push("words"); });
      await page.route("**/locale/readings-v1.js*", async (route) => { await new Promise((resolve) => setTimeout(resolve, 900)); await route.continue(); });
      await page.goto(`${baseUrl}/?reading=${reading}`, { waitUntil: "domcontentloaded" });
      await page.waitForFunction(() => Boolean(assets.catalog));
      assert.equal(order[0], "words", `${reading}: ${order.slice(0, 3)}`);
      await page.close();
    }
    // If the words never come, the wardrobe still does.
    const page = await context.newPage();
    await page.route("**/locale/readings-v1.js*", (route) => route.abort());
    await page.goto(`${baseUrl}/?reading=ja`, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => Boolean(assets.catalog));
    await context.close();
  });

  await check("a placement survives a language change on a slow connection", async () => {
    const context = await newContext(browser, { viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
    await requireAtelierReady(page);
    const placed = await page.evaluate(() => {
      const set = (id, value, type) => { const field = document.getElementById(id); field.value = value; field.dispatchEvent(new Event(type, { bubbles: true })); };
      set("pick", "pearls", "change"); set("x", "30", "input"); set("y", "70", "input");
      return JSON.stringify(fitDog.fit);
    });
    await page.route(/\/majlis\/atelier-catalog\/[^/]+\.webp$/, async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 1_500));
      await route.continue();
    });
    await page.evaluate(() => [...document.querySelectorAll(".cnd-language-picker a[href]")].find((link) => new URL(link.href).pathname === "/es/").click());
    await page.waitForURL(/\/es\/$/);
    await page.waitForFunction(() => Boolean(assets.catalog));
    assert.equal(await page.evaluate(() => JSON.stringify(fitDog.fit)), placed);
    await context.close();
  });

  await check("a photo chosen while the page is still starting is not lost", async () => {
    const fixture = JSON.parse(await readFile(new URL("./photo-fixtures.json", import.meta.url), "utf8"));
    const context = await newContext(browser, { viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    let start;
    const chosen = new Promise((resolve) => { start = resolve; });
    await page.route("**/majlis/fit.js", async (route) => { await chosen; await route.continue(); });
    await page.goto(baseUrl + "/dress-your-pet/", { waitUntil: "commit" });
    await page.locator("#petfile").setInputFiles({ name: "pet.png", mimeType: "image/png", buffer: Buffer.from(fixture.PNG, "base64") });
    start();
    await page.waitForFunction(() => document.querySelector("#eraseCut")?.disabled === false);
    assert.equal(await page.locator("#petfile").inputValue(), "");
    await context.close();
  });

  await check("the page keeps the reader's place when the companions arrive", async () => {
    // The companions' script is held back, so the visitor is already reading or tabbing when it starts.
    // A phone as well as a desktop: below 711 pixels the portrait's box is laid out differently.
    for (const [path, width, height] of ["/", "/dress-your-pet/", "/ur/dress-your-pet/"].flatMap((route) => [[route, 1280, 870], [route, 390, 700]])) {
      for (const task of ["reading", "tabbing"]) {
        const context = await newContext(browser, { viewport: { width, height } });
        const page = await context.newPage();
        let arrive;
        const held = new Promise((resolve) => { arrive = resolve; });
        await page.route("**/paw/play.js", async (route) => { await held; await route.continue(); });
        await page.goto(baseUrl + path, { waitUntil: "commit" });
        // The Atelier's own scripts are in, and fonts have had a moment. Only the companions are still to come.
        await page.waitForFunction(() => document.querySelector("#touch-drag") && document.querySelectorAll("#swatches select").length === 4 && document.documentElement.scrollHeight > innerHeight + 350);
        await page.waitForTimeout(500);
        const before = await page.evaluate((reading) => {
          if (reading) {
            scrollTo({ top: 300, behavior: "instant" });
            window.watched = document.querySelector("#art");
          } else {
            // A control in the strip the companions are about to take.
            window.watched = [...document.querySelectorAll("main button, main a, main select")].find((control) => {
              const box = control.getBoundingClientRect();
              return !control.disabled && box.height > 10 && box.bottom > innerHeight - 84 && box.bottom <= innerHeight;
            });
            window.watched?.focus({ preventScroll: true });
          }
          return window.watched ? window.watched.getBoundingClientRect().top : null;
        }, task === "reading");
        arrive();
        if (before === null) { await context.close(); continue; }
        await page.waitForFunction(() => document.querySelector("#paw-stage") && document.readyState === "complete");
        const after = await page.evaluate(() => {
          const box = window.watched.getBoundingClientRect();
          const hit = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
          // The page scrolls inside the companions' frame. If the window behind it is scrolled too, half the screen is blank.
          return { top: box.top, visible: hit === window.watched || window.watched.contains(hit), windowScroll: scrollY, sticksOut: document.documentElement.scrollHeight - innerHeight };
        });
        assert.equal(after.windowScroll, 0, `${path} at ${width}: the window behind the page is still scrolled`);
        assert.ok(after.sticksOut <= 1, `${path} at ${width}: something sticks out ${after.sticksOut} pixels below the page`);
        // The header above can change height by a line. Losing the place would move the text by 300.
        if (task === "reading") assert.ok(Math.abs(after.top - before) <= 60, `${path} at ${width}: the text moved from ${before} to ${after.top}`);
        else assert.equal(after.visible, true, `${path} at ${width}: the focused control is covered`);
        await context.close();
      }
    }
  });

  await check("invalid photos are rejected without opening external requests", async () => {
    for (const route of atelierRoutes) {
      const page = await routeContext.newPage();
      const external = [];
      page.on("request", (request) => {
        if (!request.url().startsWith(baseUrl) && !request.url().startsWith("blob:") && !request.url().startsWith("data:")) {
          external.push(request.url());
        }
      });
      await page.goto(baseUrl + route + "dress-your-pet/", { waitUntil: "networkidle" });
      await page.locator("#petfile").setInputFiles({
        name: "not-a-photo.jpg",
        mimeType: "image/jpeg",
        buffer: Buffer.from("not really an image"),
      });
      await page.waitForFunction(() => document.activeElement?.id === "message");
      assert.equal(await page.locator("#petfile").getAttribute("aria-invalid"), "true", route);
      assert.equal(await page.locator("#petfile").getAttribute("aria-describedby"), "message", route);
      assert.ok((await page.locator("#message").textContent()).trim(), route);
      assert.deepEqual(external, [], route);
      await page.close();
    }
  });

  await check("camera denial announces the error and focuses the recovery control", async () => {
    const context = await newContext(browser, { viewport: { width: 1280, height: 900 } });
    await context.addInitScript(() => {
      Object.defineProperty(navigator, "mediaDevices", {
        configurable: true,
        value: { getUserMedia: async () => { throw new DOMException("Denied", "NotAllowedError"); } },
      });
    });
    for (const route of atelierRoutes) {
      const page = await context.newPage();
      await page.goto(baseUrl + route + "dress-your-pet/", { waitUntil: "networkidle" });
      await page.locator("#both").click();
      await page.locator("#openCamera").click();
      await page.waitForFunction(() => document.activeElement?.id === "message");
      assert.ok((await page.locator("#message").textContent()).trim(), route);
      await page.close();
    }
    await context.close();
  });

  await check("cutout editing has an equivalent keyboard workflow", async () => {
    const fixture = JSON.parse(await readFile(new URL("./photo-fixtures.json", import.meta.url), "utf8"));
    for (const route of atelierRoutes) {
      const page = await routeContext.newPage();
      await page.setViewportSize({ width: 320, height: 800 });
      await page.goto(baseUrl + route + "dress-your-pet/", { waitUntil: "networkidle" });
      await page.locator("#petfile").setInputFiles({
        name: "pet.png",
        mimeType: "image/png",
        buffer: Buffer.from(fixture.PNG, "base64"),
      });
      await page.locator("#eraseCut").waitFor({ state: "visible" });
      await page.waitForFunction(() => !document.querySelector("#eraseCut").disabled);
      // monitorFile finalizes the input on the next animation frame after the editor is enabled.
      await page.waitForFunction(() => document.querySelector("#petfile").getAttribute("aria-invalid") !== "false");
      assert.equal(await page.locator("#petfile").getAttribute("aria-invalid"), null, route);
      await page.locator("#eraseCut").click();
      await page.waitForFunction(() => document.activeElement?.id === "art");
      assert.equal(await page.locator("#cutout-help").isVisible(), true, route);
      // The ring marks the spot being erased, so it has to sit on the portrait: it starts in the middle.
      const ringOffset = await page.evaluate(() => {
        const ring = document.querySelector(".cutout-cursor").getBoundingClientRect(), portrait = document.querySelector("#art").getBoundingClientRect();
        return Math.hypot(ring.left + ring.width / 2 - portrait.left - portrait.width / 2, ring.top + ring.height / 2 - portrait.top - portrait.height / 2);
      });
      assert.ok(ringOffset <= 4, `${route}: the ring is ${Math.round(ringOffset)} pixels away from the spot it marks`);
      await page.keyboard.press("ArrowDown");
      const xLabel = await page.locator("#x").locator("xpath=ancestor::label/span").first().textContent();
      const yLabel = await page.locator("#y").locator("xpath=ancestor::label/span").first().textContent();
      assert.ok((await page.locator(".cutout-live").textContent()).includes(xLabel.trim()), route);
      assert.ok((await page.locator(".cutout-live").textContent()).includes(yLabel.trim()), route);
      const before = await page.locator("#art").evaluate((canvas) => canvas.toDataURL());
      assert.equal(await page.locator("#art").getAttribute("role"), null, route);
      assert.equal(await page.locator("#art").getAttribute("tabindex"), "0", route);
      await page.keyboard.press("Shift+ArrowRight");
      const after = await page.locator("#art").evaluate((canvas) => canvas.toDataURL());
      assert.notEqual(after, before, route);
      await page.keyboard.press("Control+Z");
      assert.equal(await page.locator("#art").evaluate((canvas) => canvas.toDataURL()), before, route);
      await page.keyboard.press("Enter");
      assert.notEqual(await page.locator("#art").evaluate((canvas) => canvas.toDataURL()), before, route);
      await page.keyboard.press("Escape");
      assert.equal(await page.locator("#art").getAttribute("role"), "img", route);
      assert.equal(await page.evaluate(() => document.activeElement?.id), "eraseCut", route);
      await page.close();
    }
  });

  await check("canvas keyboard focus remains visible in forced colors", async () => {
    const context = await newContext(browser, {
      forcedColors: "active",
      viewport: { width: 320, height: 800 },
    });
    const page = await context.newPage();
    await page.goto(baseUrl + "/dress-your-pet/", { waitUntil: "networkidle" });
    const fixture = JSON.parse(await readFile(new URL("./photo-fixtures.json", import.meta.url), "utf8"));
    await page.locator("#petfile").setInputFiles({
      name: "pet.png",
      mimeType: "image/png",
      buffer: Buffer.from(fixture.PNG, "base64"),
    });
    await page.waitForFunction(() => !document.querySelector("#eraseCut").disabled);
    await page.locator("#eraseCut").click();
    await page.keyboard.press("Tab");
    await page.locator("#art").focus();
    const focusStyle = await page.locator("#art").evaluate((canvas) => ({
      outlineStyle: getComputedStyle(canvas).outlineStyle,
      outlineWidth: getComputedStyle(canvas).outlineWidth,
    }));
    assert.notEqual(focusStyle.outlineStyle, "none");
    assert.notEqual(focusStyle.outlineWidth, "0px");
    await context.close();
  });

  await check("available secondary engines pass representative smoke tests", async () => {
    for (const [name, engine] of [["Firefox", firefox], ["WebKit", webkit]]) {
      let secondary;
      try {
        secondary = await engine.launch({ headless: true, timeout: WAIT_MS });
      } catch (error) {
        if (process.env.CI) throw error;
        console.log(`SKIP ${name}: ${error.message.split("\n")[0]}`);
        continue;
      }
      for (const route of ["/", "/ar/dress-your-pet/", "/ur/lyrics/"]) {
        for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
          const context = await newContext(secondary, { viewport });
          const page = await context.newPage();
          const errors = [];
          page.on("pageerror", (error) => errors.push(error.message));
          const response = await page.goto(baseUrl + route, { waitUntil: "networkidle" });
          assert.equal(response.status(), 200, `${name} ${route}`);
          assert.deepEqual(errors, [], `${name} ${route}`);
          const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
          assert.equal(overflow, false, `${name} ${route} ${viewport.width}px`);
          await context.close();
        }
      }
      await secondary.close();
    }
  });
  activeCheck = "browser context cleanup";
  await bounded(routeContext.close(), "close route context");
} finally {
  activeCheck = "browser and HTTP server cleanup";
  try {
    await bounded(browser.close(), "close Chromium");
  } finally {
    try {
      await bounded(new Promise((resolveClose, rejectClose) => {
        server.close((error) => error ? rejectClose(error) : resolveClose());
      }), "close test HTTP server");
    } catch (error) {
      server.closeAllConnections();
      throw error;
    }
  }
}

if (failures) process.exitCode = 1;
