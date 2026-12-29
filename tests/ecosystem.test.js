import assert from "node:assert/strict";
import { access, readFile, stat } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { runInNewContext } from "node:vm";

const root = new URL("../", import.meta.url);
const rootPath = fileURLToPath(root);
const locales = ["", "ar", "cs", "es", "fr", "hi", "it", "pt", "ru", "ur"];
const pages = ["", "dress-your-pet", "lyrics"];
const localeLanguage = {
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

function route(locale, page) {
  return [locale, page].filter(Boolean).join("/");
}

test("all 30 published routes preserve their language and navigation contract", async () => {
  for (const locale of locales) {
    for (const page of pages) {
      const path = route(locale, page);
      const url = `https://studio.catnamed.dog/${path}${path ? "/" : ""}`;
      const html = await readFile(new URL(`${path}${path ? "/" : ""}index.html`, root), "utf8");
      const language = localeLanguage[locale];

      assert.match(html, new RegExp(`<html lang="${language}"`));
      assert.match(html, new RegExp(`<link rel="canonical" href="${url.replaceAll(".", "\\.")}">`));
      assert.equal((html.match(/<link rel="alternate" hreflang=/g) || []).length, 11, `${path || "root"} alternates`);
      assert.match(html, /<main(?:\s|>)/);
      assert.match(html, /name="viewport" content="width=device-width,initial-scale=1"/);
      assert.match(html, /<meta name="referrer" content="no-referrer"/);
      assert.match(html, /connect-src 'none'/);
    }
  }
});

test("all published routes have a localized meta description", async () => {
  for (const locale of locales) {
    for (const page of pages) {
      const path = route(locale, page);
      const html = await readFile(new URL(`${path}${path ? "/" : ""}index.html`, root), "utf8");
      assert.match(html, /<meta name="description" content="[^"]{50,180}">/, path || "root");
    }
  }
});

test("all published routes have matching localized Open Graph metadata", async () => {
  for (const locale of locales) {
    for (const page of pages) {
      const path = route(locale, page);
      const html = await readFile(new URL(`${path}${path ? "/" : ""}index.html`, root), "utf8");
      const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
      const description = html.match(/<meta name="description" content="([^"]+)">/)?.[1];
      const canonical = html.match(/<link rel="canonical" href="([^"]+)">/)?.[1];
      assert.match(html, new RegExp(`<meta property="og:title" content="${title?.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}">`));
      assert.ok(html.includes(`<meta property="og:description" content="${description}">`));
      assert.ok(html.includes(`<meta property="og:url" content="${canonical}">`));
      assert.match(html, /<meta property="og:image" content="https:\/\/studio\.catnamed\.dog\/majlis\/dog\.webp">/);
      assert.doesNotMatch(html, /hreflang="en"/);
      if (!locale) assert.match(html, /<html lang="en-US"/);
    }
  }
});

test("Dress Your Pet has a unique localized title and description", async () => {
  for (const locale of locales) {
    const rootPage = await readFile(new URL(`${locale}${locale ? "/" : ""}index.html`, root), "utf8");
    const dressPage = await readFile(new URL(`${locale}${locale ? "/" : ""}dress-your-pet/index.html`, root), "utf8");
    assert.notEqual(rootPage.match(/<title>([^<]+)<\/title>/)?.[1], dressPage.match(/<title>([^<]+)<\/title>/)?.[1], locale || "English");
    assert.notEqual(rootPage.match(/<meta name="description" content="([^"]+)">/)?.[1], dressPage.match(/<meta name="description" content="([^"]+)">/)?.[1], locale || "English");
  }
});

test("the root crawler policy keeps every published route indexable", async () => {
  const robots = await readFile(new URL("robots.txt", root), "utf8");
  assert.equal(robots, "User-agent: *\nAllow: /\n");
});

test("the shared 404 route keeps every published locale", async () => {
  const html = await readFile(new URL("404.html", root), "utf8");
  const script = await readFile(new URL("404.js", root), "utf8");
  assert.match(html, /<main id="main"[^>]*tabindex="-1"/);
  assert.match(html, /class="cnd-skip"/);
  assert.match(html, /name="robots" content="noindex"/);
  for (const locale of locales) assert.match(script, new RegExp(`${locale || "en"}:\\{`));
});

test("all same-origin references resolve to published files", async () => {
  for (const locale of locales) {
    for (const page of pages) {
      const path = route(locale, page);
      const relative = `${path}${path ? "/" : ""}index.html`;
      const html = await readFile(new URL(relative, root), "utf8");
      const references = html.matchAll(/(?:href|src)="(\/[^"#?]*)/g);
      for (const match of references) {
        const pathPart = decodeURIComponent(match[1]);
        let target = resolve(rootPath, pathPart.replace(/^\/+/, ""));
        if ((await stat(target).catch(() => null))?.isDirectory()) target = resolve(target, "index.html");
        await assert.doesNotReject(() => access(target), `${relative} -> ${match[1]}`);
      }
    }
  }
});

test("all localized cutout contexts enable frequent pixel readback", async () => {
  for (const locale of locales.filter((value) => value !== "ar")) {
    const path = locale ? `${locale}/majlis/unified.js` : "majlis/unified.js";
    const source = await readFile(new URL(path, root), "utf8");
    const contexts = [...source.matchAll(/pet\.getContext\('2d'(?:,\{willReadFrequently:true\})?\)/g)];
    assert.equal(contexts.length, 4, path);
    assert.ok(contexts.every(([match]) => match.includes("willReadFrequently:true")), path);
  }
});

test("locale navigation keeps photo state tab-local and deletes its snapshot", async () => {
  const shared = await readFile(new URL("majlis/accessibility.js", root), "utf8");
  assert.match(shared, /catnamed-dog:atelier-navigation:v2/);
  assert.match(shared, /sessionStorage\.setItem/);
  assert.match(shared, /sessionStorage\.removeItem/);
  assert.match(shared, /indexedDB\.open/);
  assert.match(shared, /store\.delete\(token\)/);
  assert.doesNotMatch(shared, /fetch\(|XMLHttpRequest|sendBeacon/);
  for (const locale of locales.filter((value) => value !== "ar")) {
    const path = locale ? `${locale}/majlis/unified.js` : "majlis/unified.js";
    const source = await readFile(new URL(path, root), "utf8");
    assert.match(source, /window\.CoutureAtelierState=\{snapshot:snapshotAtelier,restore:restoreAtelier\}/, path);
  }
});

test("guided fitting snapshots preserve marks, keyboard access, and isolated counters in every edition", async () => {
  for (const locale of locales.filter((value) => value !== "ar")) {
    const path = locale ? `${locale}/majlis/unified.js` : "majlis/unified.js";
    const source = await readFile(new URL(path, root), "utf8");
    assert.match(source, /marks:marks\?structuredClone\(marks\):null,fitCursor:structuredClone\(fitCursor\)/, path);
    assert.match(source, /showMode\(state\.mode\|\|'dog'\);setCut\(state\.crop\|\|null\);marks=state\.marks\?structuredClone\(state\.marks\):null/, path);
    assert.match(source, /const count=document\.createElement\('bdi'\);count\.dir='ltr'/, path);
    assert.match(source, /aria-keyshortcuts','ArrowUp ArrowDown ArrowLeft ArrowRight Enter Space Escape/, path);
    assert.match(source, /placeFitMark\(\.\.\.fitCursor\)/, path);
  }
});

test("all 100 new wardrobe labels remain localized and reviewed labels are clarified", async () => {
  const catalogueSource = await readFile(new URL("majlis/atelier-catalog/catalog.js", root), "utf8");
  const catalogue = runInNewContext(`${catalogueSource}\n;catalog`, {});
  const allPieces = Object.values(catalogue).flat();
  const newPieces = [
    ...catalogue.cape.slice(10),
    ...catalogue.pearls.slice(10),
    ...catalogue.tiara.slice(10),
    ...catalogue.kohl.slice(10),
  ];
  assert.equal(allPieces.length, 140);
  assert.equal(newPieces.length, 100);
  assert.ok(allPieces.every((piece) => typeof piece[1] === "string" && piece[1].trim()), "Arabic labels");

  const localeFiles = {
    cs: "cs/majlis/strings.js",
    es: "es/majlis/es.js",
    fr: "fr/majlis/strings.js",
    hi: "hi/majlis/strings.js",
    it: "it/majlis/strings.js",
    pt: "pt/majlis/strings.js",
    ru: "ru/majlis/strings.js",
    ur: "ur/majlis/strings.js",
  };
  for (const [locale, path] of Object.entries(localeFiles)) {
    const source = await readFile(new URL(path, root), "utf8");
    const name = locale === "es" ? "spanishStrings" : "localeStrings";
    const strings = runInNewContext(`${source}\n;${name}`, {});
    for (const [english] of newPieces) {
      assert.ok(Object.hasOwn(strings, english), `${locale}: missing ${english}`);
      assert.notEqual(strings[english], english, `${locale}: untranslated ${english}`);
    }
    assert.ok(strings["Plum silk bow tie"], `${locale}: missing translated bow tie`);
  }

  const expected = {
    ur: { "Ruby ermine": "سرخ یاقوتی قاقمی لبادہ", "Lilac garden": "باغِ یاسمین", "Tahitian pearl drops": "تاہیتی موتیوں کے لٹکن", Jewelry: "زیورات", Makeup: "سنگھار" },
    hi: { "Highland scarf": "स्कॉटलैंड का मफ़लर", "Moon suit": "चाँद-अभियान वाला अंतरिक्ष सूट", "Pear-cut emerald": "नाशपाती कट वाला पन्ना", "Silver crescent": "चाँदी का अर्धचंद्र", Makeup: "साज-सज्जा" },
    ar: { "Ruby ermine": "رداء ياقوتي بحاشية القاقم", "Saffron knit": "كنزة زعفرانية", Jewelry: "الحليّ والمجوهرات", Makeup: "أدوات التجميل" },
  };
  const dictionaries = { ar: null };
  for (const [locale, values] of Object.entries(expected)) {
    const source = locale === "ar"
      ? catalogueSource
      : await readFile(new URL(localeFiles[locale], root), "utf8");
    if (locale !== "ar") {
      const name = locale === "es" ? "spanishStrings" : "localeStrings";
      dictionaries[locale] = runInNewContext(`${source}\n;${name}`, {});
    }
    for (const [key, value] of Object.entries(values)) {
      const actual = locale === "ar"
        ? key === "Jewelry" || key === "Makeup"
          ? await readFile(new URL("majlis/fit.js", root), "utf8")
          : catalogueSource
        : dictionaries[locale][key];
      if (locale === "ar" && typeof actual === "string") assert.ok(actual.includes(value), `ar: ${key}`);
      else assert.equal(actual, value, `${locale}: ${key}`);
    }
  }
});

test("every lyrics route has a localized skip link", async () => {
  for (const locale of locales) {
    const prefix = locale ? `${locale}/` : "";
    const html = await readFile(new URL(`${prefix}lyrics/index.html`, root), "utf8");
    assert.match(html, /<a class="cnd-skip" href="#main">[^<]+<\/a>/, `${prefix || "English"} lyrics`);
    assert.match(html, /<main[^>]*id="main"[^>]*>/, `${prefix || "English"} lyrics main`);
  }
});

test("atelier routes expose a current, localized canvas description", async () => {
  for (const locale of locales) {
    for (const page of ["", "dress-your-pet"]) {
      const path = route(locale, page);
      const html = await readFile(new URL(`${path}${path ? "/" : ""}index.html`, root), "utf8");
      assert.match(html, /<canvas id="art"[^>]*role="img"[^>]*aria-labelledby="stageTitle"[^>]*aria-describedby="art-summary"[^>]*><\/canvas>/);
      assert.match(html, /id="art-summary" hidden/);
    }
  }
});

test("localized Atelier routes avoid English first paint and expose fiction text", async () => {
  for (const locale of locales) {
    for (const page of ["", "dress-your-pet"]) {
      const path = route(locale, page);
      const html = await readFile(new URL(`${path}${path ? "/" : ""}index.html`, root), "utf8");
      const dog = html.match(/<button id="dog"[^>]*>([^<]+)<\/button>/)?.[1];
      const stage = html.match(/<h2 class="sectionhead" id="stageTitle">([^<]+)<\/h2>/)?.[1];
      assert.equal(stage, dog, `${path || "root"} stage title`);
      assert.match(html, /<p class="muted" id="fiction">[^<]{50,}/, `${path || "root"} fiction`);
      if (locale) assert.doesNotMatch(html, /aria-label="Fitting preview"/, path);
    }
  }
  for (const htmlPath of ["ar/index.html", "ar/dress-your-pet/index.html"]) {
    const html = await readFile(new URL(htmlPath, root), "utf8");
    assert.doesNotMatch(html, /The checkboxes show|Place on portrait|Pick a piece/);
  }
});

test("Italian, Arabic, Hindi and Urdu copy corrections remain present", async () => {
  for (const path of ["it/index.html", "it/dress-your-pet/index.html", "it/lyrics/index.html"]) {
    assert.match(await readFile(new URL(path, root), "utf8"), />Inizio<\/a>/);
  }
  assert.match(await readFile(new URL("ar/lyrics/index.html", root), "utf8"), />الكلمات الإنجليزية<\/a>/);
  assert.match(await readFile(new URL("ar/index.html", root), "utf8"), /جرّب سبانييل/);
  assert.match(await readFile(new URL("hi/lyrics/index.html", root), "utf8"), /class="translation-note"/);
  assert.match(await readFile(new URL("ur/lyrics/index.html", root), "utf8"), /class="translation-note"/);
  assert.doesNotMatch(await readFile(new URL("es/lyrics/index.html", root), "utf8"), /Pequeñica/);
  assert.doesNotMatch(await readFile(new URL("it/lyrics/index.html", root), "utf8"), /brillio/);
  assert.match(await readFile(new URL("pt/index.html", root), "utf8"), /recorte seguro/);
});

test("Arabic visible wordmark text is included in its accessible name", async () => {
  for (const page of ["", "dress-your-pet", "lyrics"]) {
    const path = route("ar", page);
    const html = await readFile(new URL(`${path}/index.html`, root), "utf8");
    assert.doesNotMatch(html, /aria-label="رئيسية كات نيمد دوغ"/);
  }
});

test("every status message is worded in all twenty editions", async () => {
  const messages = new Set();
  for (const path of ["majlis/fit.js", "majlis/unified.js"]) {
    const source = await readFile(new URL(path, root), "utf8");
    for (const [, , english, arabic] of source.matchAll(/(tell\(|\$\('message'\)\.textContent=t\(|createTextNode\(t\()'([^']+)','([^']+)'/g)) {
      assert.match(arabic, /[\u0600-\u06ff]/, `${path}: Arabic for ${english}`);
      messages.add(english);
    }
  }
  assert.ok(messages.size >= 13, `found only ${messages.size} messages`);
  const missing = [];
  for (const locale of ["es", "cs", "fr", "hi", "it", "pt", "ru", "ur"]) {
    const [path, name] = locale === "es" ? ["es/majlis/es.js", "spanishStrings"] : [`${locale}/majlis/strings.js`, "localeStrings"];
    const table = runInNewContext(`${await readFile(new URL(path, root), "utf8")}\n;${name}`, {});
    for (const english of messages) if (!table[english]?.trim() || table[english] === english) missing.push(`${locale}: ${english}`);
  }
  const page = { window: {} };
  runInNewContext(await readFile(new URL("locale/readings-v1.js", root), "utf8"), page);
  const { src, dict } = page.window.cndReadingData;
  assert.equal(Object.keys(dict).length, 10);
  const editions = await readFile(new URL("locale/editions.js", root), "utf8");
  for (const [reading, words] of Object.entries(dict)) {
    assert.equal(words.length, src.length, reading);
    for (const english of messages) {
      const index = src.indexOf(english);
      if (index < 0 ? !editions.includes(JSON.stringify(english)) : !words[index].trim() || words[index] === english) missing.push(`${reading}: ${english}`);
    }
  }
  assert.deepEqual(missing, []);
});

test("Dog's portrait loads before the wardrobe, from the lighter pictures", async () => {
  for (const locale of locales.filter((value) => value !== "ar")) {
    const path = locale ? `${locale}/majlis/fit.js` : "majlis/fit.js";
    const source = await readFile(new URL(path, root), "utf8");
    assert.match(source, /portrait\('dog','dog-portrait\.webp'\)/, path);
    assert.match(source, /const wardrobeTurn=Promise\.all\(\[portraits,wordsReady\]\)/, path);
    assert.match(source, /const basicLoad=wardrobeTurn\.then\(/, path);
    assert.match(source, /const artLoad=wardrobeTurn\.then\(/, path);
    assert.doesNotMatch(source, /load\('dog\.webp'\)|\.png'\)/, path);
  }
  const { size: portrait } = await stat(new URL("majlis/dog-portrait.webp", root));
  assert.ok(portrait < 400_000, `Dog's portrait is ${portrait} bytes`);
  for (const sheet of ["couture", "pendants", "profile25", "salon"]) {
    const light = await stat(new URL(`majlis/atelier-catalog/${sheet}.webp`, root));
    const master = await stat(new URL(`majlis/atelier-catalog/${sheet}.png`, root));
    assert.ok(light.size < master.size / 2, sheet);
  }
});
