// One menu for catnamed.dog, Dog's Room and the Atelier.
//
// The menu is defined once, in site-chrome/menu.json: the header and footer entries for each of the twenty
// languages. This same file runs in all three repositories and checks that every menu a visitor can meet
// (in a page, in the menu script, in a ready-made header) says exactly what the definition says.
// To change the menu, change menu.json in all three repositories in one round, then the fingerprint below.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

// SHA-256 of the approved site-chrome/menu.json; the same value in all three repositories.
const definitionFingerprint = '8a269a2d67acec452f4884547afd6ca097dcaa25c44c2da8e57110661c90ff65';
const site = 'https://catnamed.dog';
// The menu's languages, in the order the menu scripts hold them.
const languages = ['en', 'ar', 'es', 'fr', 'it', 'pt', 'cs', 'hi', 'ur', 'ru', 'tr', 'de', 'fa', 'ko', 'ja', 'zh-hans', 'zh-hant', 'eo', 'la', 'tok'];
const regional = { 'en-us': 'en', 'ar-sa': 'ar', 'es-es': 'es', 'fr-fr': 'fr', 'it-it': 'it', 'pt-br': 'pt', 'cs-cz': 'cs', 'hi-in': 'hi', 'ur-pk': 'ur', 'ru-ru': 'ru' };
const minimumMenus = languages.length; // fewer than one menu per language means the search itself broke
const selfMarkedPages = 2 * languages.length; // the notebook and Anatomy, one page each per language, on the main site only
const skippedFolders = new Set(['.git', 'node_modules', 'test-results', 'playwright-report']);

// The repository root is the nearest folder above this file that holds the definition.
function findRoot() {
  let folder = path.dirname(fileURLToPath(import.meta.url));
  while (!existsSync(path.join(folder, 'site-chrome', 'menu.json'))) {
    const parent = path.dirname(folder);
    assert.notEqual(parent, folder, 'site-chrome/menu.json was not found above this test');
    folder = parent;
  }
  return folder;
}

const root = findRoot();
const read = relative => readFile(path.join(root, relative), 'utf8');
const definition = JSON.parse(await read('site-chrome/menu.json'));

function decode(text) {
  const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' };
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, name) => {
    if (name[0] !== '#') return named[name.toLowerCase()] ?? whole;
    return String.fromCodePoint(name[1].toLowerCase() === 'x' ? parseInt(name.slice(2), 16) : Number(name.slice(1)));
  });
}

const plain = markup => decode(markup.replace(/<[^>]+>/g, '')).trim();
const attribute = (attributes, name) => {
  const found = attributes.match(new RegExp(`\\b${name}="([^"]*)"`));
  return found ? decode(found[1]) : null;
};
const menuLanguage = code => (code ? regional[code.toLowerCase()] ?? (languages.includes(code.toLowerCase()) ? code.toLowerCase() : null) : null);

// A menu's entries: links, and groups that hold links.
function outline(nav) {
  const entries = [];
  let group = null;
  for (const token of nav.matchAll(/<details\b([^>]*)>\s*<summary[^>]*>([\s\S]*?)<\/summary>|<\/details>|<a\b([^>]*)>([\s\S]*?)<\/a>/g)) {
    if (token[0].startsWith('<details')) {
      assert.equal(group, null, 'a group inside a group');
      group = { group: attribute(token[1], 'data-cnd-group') ?? 'notes', label: plain(token[2]), links: [] };
      entries.push(group);
    } else if (token[0] === '</details>') {
      group = null;
    } else {
      (group ? group.links : entries).push({ label: plain(token[4]), href: attribute(token[3], 'href') });
    }
  }
  return entries;
}

// Every header menu and footer menu in a piece of markup, each with the language it is written in.
function menusIn(markup, pageLanguage) {
  const found = [];
  for (const [kind, pattern] of [['header', /<nav\b[^>]*\bclass="[^"]*\bcnd-nav\b[^"]*"[^>]*>[\s\S]*?<\/nav>/g], ['footer', /<nav\b[^>]*\bclass="[^"]*\bcnd-footer-nav\b[^"]*"[^>]*>[\s\S]*?<\/nav>/g]]) {
    for (const match of markup.matchAll(pattern)) {
      const own = attribute(match[0].slice(0, match[0].indexOf('>') + 1), 'data-cnd-nav-localized');
      found.push({ kind, markup: match[0], language: own ? menuLanguage(own) : pageLanguage });
    }
  }
  return found;
}

// A footer may add the Language Lab link; its address follows the page, so it is left out of the comparison.
const comparable = entries => entries.filter(entry => entry.group || !entry.href.includes('/language-lab/'));

function assertMenu(menu, where) {
  const wanted = definition.languages[menu.language]?.[menu.kind];
  assert.ok(wanted, `${where}: a ${menu.kind} menu in a language the definition does not have (${menu.language})`);
  assert.deepEqual(comparable(outline(menu.markup)), comparable(wanted), `${where}: ${menu.kind} menu differs from the ${menu.language} definition`);
}

function pageLanguage(source) {
  if (!source.includes('<html')) return 'en'; // a pasted-in sample, not a page
  return menuLanguage(source.match(/<html\b[^>]*\blang="([^"]+)"/)?.[1]);
}

async function pages(folder = root, prefix = '') {
  const found = [];
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    if (skippedFolders.has(entry.name)) continue;
    const relative = path.posix.join(prefix, entry.name);
    if (entry.isDirectory()) found.push(...await pages(path.join(folder, entry.name), relative));
    else if (entry.name.endsWith('.html')) found.push(relative);
  }
  return found.sort();
}

// The data that follows a marker in a script, such as `const menus=`.
function literal(source, marker) {
  const start = source.indexOf(marker) + marker.length;
  assert.ok(start >= marker.length, `no "${marker}" in the script`);
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let position = start; position < source.length; position++) {
    const character = source[position];
    if (inString) {
      if (escaped) escaped = false;
      else if (character === '\\') escaped = true;
      else if (character === '"') inString = false;
    } else if (character === '"') inString = true;
    else if (character === '{') depth++;
    else if (character === '}' && --depth === 0) return JSON.parse(source.slice(start, position + 1));
  }
  assert.fail(`the data after "${marker}" does not end`);
}

const everyLink = entries => entries.flatMap(entry => (entry.group ? entry.links : [entry]));
const notebookOf = language => everyLink(definition.languages[language].header).find(link => link.href.endsWith('/dog/vitruvian/measure/'));
const anatomyOf = language => meetOf(language).links.find(link => link.href.includes('/dog/anatomy/'));
const meetOf = language => definition.languages[language].header.find(entry => entry.group === 'meet');
const editionAddress = (language, page) => `${site}/${language === 'en' ? '' : `${language}/`}${page}`;

test('the menu definition is the approved one, complete in twenty languages', async () => {
  assert.equal(createHash('sha256').update(await readFile(path.join(root, 'site-chrome/menu.json'))).digest('hex'), definitionFingerprint,
    'site-chrome/menu.json changed: change it in all three repositories, then update this fingerprint in all three');
  assert.deepEqual(Object.keys(definition.languages), languages);
  for (const language of languages) {
    const { header, footer } = definition.languages[language];
    assert.deepEqual(comparable(footer), comparable(header), `${language}: header and footer hold the same entries`);
    // Daniel's two decisions of 28 December 2026: Anatomy stands under Meet Dog, and the notebook took the old page's place.
    const meet = meetOf(language);
    assert.ok(meet, `${language}: Meet Dog group`);
    assert.match(meet.links[0].href, /\/dog\/(?:\?reading=[\w-]+)?$/, `${language}: Meet Dog`);
    assert.ok(meet.links.some(link => /\/dog\/(?:\?reading=[\w-]+)?#family$/.test(link.href)), `${language}: Family Tree`);
    assert.equal(anatomyOf(language)?.href, editionAddress(language, 'dog/anatomy/'), `${language}: Anatomy has its own page in this language`);
    assert.equal(notebookOf(language)?.href, editionAddress(language, 'dog/vitruvian/measure/'), `${language}: the notebook has its own page in this language`);
    const links = everyLink(header);
    for (const link of links) {
      assert.ok(link.label && link.label === link.label.trim(), `${language}: a label is missing or padded`);
      assert.doesNotMatch(link.href, /\/dog\/vitruvian\/(?!measure\/)/, `${language}: ${link.label} still opens the old Vitruvian page`);
    }
    assert.equal(new Set(links.map(link => link.href)).size, links.length, `${language}: two entries open the same address`);
  }
});

test('every page shows the one menu', async () => {
  let checked = 0;
  for (const file of await pages()) {
    const source = await read(file);
    for (const menu of menusIn(source, pageLanguage(source))) {
      assertMenu(menu, file);
      checked++;
    }
  }
  assert.ok(checked >= minimumMenus, `only ${checked} menus were found`);
});

test('the menu script and the ready-made headers hold the same menu', async () => {
  const script = await read('site-chrome/navigation-groups.js');
  if (script.includes('const menus=')) {
    // Dog's Room and the Atelier keep a whole header menu and footer menu for each language and swap them in.
    const stored = literal(script, 'const menus=');
    assert.deepEqual(Object.keys(stored), languages);
    for (const language of languages) {
      for (const [field, kind] of [['nav', 'header'], ['footer', 'footer']]) {
        const found = menusIn(stored[language][field], language);
        assert.equal(found.length, 1, `${language} ${field}: one menu`);
        assert.equal(found[0].kind, kind, `${language} ${field}: kind`);
        assertMenu(found[0], `navigation-groups.js ${language} ${field}`);
      }
    }
  } else {
    // The main site relabels the groups, and the notebook entry, of the menu already in the page.
    const groups = literal(script, 'const localized=');
    const notebooks = literal(script, 'const notebook=');
    assert.deepEqual(Object.keys(groups), languages);
    for (const language of languages) {
      const wanted = Object.fromEntries(definition.languages[language].header.filter(entry => ['meet', 'play', 'learn'].includes(entry.group))
        .map(entry => [entry.group, { label: entry.label, links: entry.links }]));
      assert.deepEqual(groups[language], wanted, `navigation-groups.js ${language} groups`);
      assert.deepEqual(notebooks[language], notebookOf(language), `navigation-groups.js ${language} notebook entry`);
    }
    assert.match(script, /const nb=notebook\[lang\];if\(nb\)for\(const a of nav\.querySelectorAll\('a\[href\*="\/dog\/vitruvian\/measure\/"\]'\)\)/, 'the notebook entry is labelled in the reader\u2019s language');
  }
  if (existsSync(path.join(root, 'locale/lab-header.js'))) {
    const headers = literal(await read('locale/lab-header.js'), 'window.dogHeaders=');
    for (const [language, markup] of Object.entries(headers)) {
      const found = menusIn(markup, menuLanguage(language));
      assert.equal(found.length, 1, `lab-header.js ${language}: one menu`);
      assertMenu(found[0], `lab-header.js ${language}`);
    }
  }
});

test('The Measure of Dog and The Anatomy of One Dog mark themselves in the menu', async () => {
  let marked = 0;
  for (const file of await pages()) {
    const source = await read(file);
    const language = pageLanguage(source);
    const canonical = source.match(/<link rel="canonical" href="([^"]+)">/)?.[1];
    if (!language || !canonical || !definition.languages[language]) continue;
    if (canonical !== notebookOf(language).href && canonical !== anatomyOf(language).href) continue;
    const header = menusIn(source, language).find(menu => menu.kind === 'header');
    if (!header) continue;
    const marks = header.markup.match(/<a\b[^>]*aria-current="page"[^>]*>/g) ?? [];
    assert.equal(marks.length, 1, `${file}: one entry is marked as the current page`);
    assert.equal(attribute(marks[0], 'href'), canonical, `${file}: the marked entry is this page`);
    marked++;
  }
  assert.ok(marked === 0 || marked === selfMarkedPages, `${marked} notebook and Anatomy pages mark themselves`);
});

test('the comparison itself notices a menu that is wrong, empty or in an unknown language', () => {
  const link = entry => `<a href="${entry.href}">${entry.label.replace('&', '&amp;')}</a>`;
  const markup = entries => `<nav class="cnd-nav">${entries.map(entry => (entry.group
    ? `<details data-cnd-group="${entry.group}"><summary>${entry.label}</summary><div>${entry.links.map(link).join('')}</div></details>`
    : link(entry))).join('')}</nav>`;
  const good = definition.languages.en.header;
  const check = (html, language = 'en') => menusIn(html, language).forEach(menu => assertMenu(menu, 'sample'));
  check(markup(good));
  assert.throws(() => check(markup(good.slice(1))), /differs/, 'a missing entry');
  assert.throws(() => check(markup([...good].reverse())), /differs/, 'another order');
  assert.throws(() => check(markup(good).replace('/dog/anatomy/', '/dog/vitruvian/')), /differs/, 'an old address');
  assert.throws(() => check('<nav class="cnd-nav"></nav>'), /differs/, 'an empty menu');
  assert.throws(() => check(markup(good), null), /language the definition does not have/, 'no language');
  assert.throws(() => check(markup(good), 'xx'), /language the definition does not have/, 'an unknown language');
  assert.deepEqual(menusIn('', 'en'), [], 'no markup holds no menu');
  assert.throws(() => literal('const menus={"en":', 'const menus='), /does not end/, 'a script cut short');
  assert.throws(() => literal('', 'const menus='), /no "const menus="/, 'an empty script');
});
