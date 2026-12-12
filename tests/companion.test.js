import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import test from "node:test";

const script = await readFile(new URL("../paw/play.js", import.meta.url), "utf8");
const styles = await readFile(new URL("../paw/play.css", import.meta.url), "utf8");

test("companion animation scheduling stops while inactive and hidden", () => {
  assert.match(script, /requestAnimationFrame\(runFrame\)/);
  assert.match(script, /document\.hidden\|\|hidden\|\|stopped\|\|dialog\.open/);
  assert.match(script, /document\.addEventListener\('visibilitychange',updateLoop\)/);
  assert.doesNotMatch(script, /setInterval/);
});

test("companion preferences stay in versioned origin-local storage", () => {
  assert.match(script, /catnamed-dog:paw:v1/);
  assert.match(script, /JSON\.stringify\(\{stopped:userPaused,silent,hidden\}\)/);
  assert.match(script, /sessionMotionOverride=false/);
  assert.match(script, /localStorage\.setItem/);
  assert.doesNotMatch(script, /fetch\(|XMLHttpRequest|sendBeacon/);
});

test("companion has accessible announcements and 44 pixel controls", () => {
  assert.match(script, /class="paw-live" role="status" aria-live="polite" aria-atomic="true"/);
  assert.match(script, /announce\(w\[11\]\)/);
  assert.match(script, /label\(toggle,w\[12\]\)/);
  assert.match(script, /now-lastPurrAnnouncement>2500/);
  assert.match(styles, /#paw-stage \.gear button\{width:44px;height:44px/);
  assert.match(styles, /\.paw-focus-safe .*visibility:hidden/);
  assert.match(styles, /\.paw-compact .*visibility:hidden/);
});

test("shared companion bytes match the canonical SHA manifest", async () => {
  const manifest = (await readFile(new URL("./shared-files.sha256", import.meta.url), "utf8")).trim().split("\n");
  for (const line of manifest) {
    const [expected, relative] = line.split(/\s{2,}/);
    const bytes = await readFile(new URL(`../${relative}`, import.meta.url));
    assert.equal(createHash("sha256").update(bytes).digest("hex"), expected, relative);
  }
});
