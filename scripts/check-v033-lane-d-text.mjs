// ViceWire v0.33 Lane D (step 8) text probe — 390px, DPR 2.
//
// Measures what the player actually READS: visible words only
// (text nodes inside sr-only / aria-hidden / zero-rect elements do
// not count) plus the longest single paragraph per surface.
//   node scripts/check-v033-lane-d-text.mjs --tag before
//   node scripts/check-v033-lane-d-text.mjs --tag after
// Screenshots land next to the JSON; LOOK at them.
//
// Serves dist/ on port 4347, fresh profile, no key, no seed.
// Output: hidden_files/v033-lane-d-text/ (text-<tag>.json +
// text-<tag>-<surface>.png).
/* global document, NodeFilter */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { probeOut } from './probe-out.mjs';

const OUT = probeOut('v033-lane-d-text');
mkdirSync(OUT, { recursive: true });
const DIST = new URL('../dist/', import.meta.url).pathname;
const PORT = 4347;
const MIME = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};
const BASE_PATH = '/gta6-leonida-atlas/';
const tag = process.argv.includes('--tag')
  ? process.argv[process.argv.indexOf('--tag') + 1]
  : 'run';

const server = http.createServer((req, res) => {
  const url = new URL(req.url ?? '/', `http://127.0.0.1:${PORT}`);
  let path = decodeURIComponent(url.pathname);
  if (!path.startsWith(BASE_PATH)) {
    res.writeHead(404);
    res.end();
    return;
  }
  path = path.slice(BASE_PATH.length) || 'index.html';
  const file = join(DIST, path);
  if (!existsSync(file) || !file.startsWith(DIST)) {
    res.writeHead(404);
    res.end();
    return;
  }
  res.writeHead(200, { 'Content-Type': MIME[extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(res);
});
await new Promise((resolve) => server.listen(PORT, resolve));
const base = `http://127.0.0.1:${PORT}${BASE_PATH}`;

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
});
const page = await context.newPage();
const consoleErrors = [];
page.on('pageerror', (err) => consoleErrors.push(String(err)));
page.on('console', (msg) => {
  if (msg.type() === 'error') consoleErrors.push(msg.text());
});

const results = {};
async function measure(name, selector) {
  const data = await page.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    // Visible text only: walk text nodes, skip sr-only /
    // aria-hidden / zero-rect subtrees (screen-reader copy and
    // off-screen labels are not what the eye reads).
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const chunks = [];
    let node;
    while ((node = walker.nextNode())) {
      const text = (node.nodeValue ?? '').trim();
      if (!text) continue;
      let parent = node.parentElement;
      let hidden = false;
      while (parent && parent !== el) {
        if (
          parent.classList.contains('sr-only') ||
          parent.classList.contains('map-sr-only') ||
          parent.classList.contains('visually-hidden') ||
          parent.getAttribute('aria-hidden') === 'true'
        ) {
          hidden = true;
          break;
        }
        parent = parent.parentElement;
      }
      if (hidden) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      if (range.getClientRects().length === 0) continue;
      chunks.push(text);
    }
    const text = chunks.join(' ');
    const lines = chunks;
    let longest = { words: 0, text: '' };
    for (const line of lines) {
      const w = line.split(/\s+/).filter(Boolean).length;
      if (w > longest.words) longest = { words: w, text: line.slice(0, 200) };
    }
    // Prose only: words inside <p> and <small> — intros, notes,
    // hints, footers. Row names, labels and buttons are not prose;
    // the journal/album totals are dominated by 614 card names.
    const proseEls = el.querySelectorAll('p, small');
    let prose = 0;
    for (const p of proseEls) {
      const t = (p.innerText ?? '').split(/\s+/).filter(Boolean).length;
      prose += t;
    }
    return {
      words: text.split(/\s+/).filter(Boolean).length,
      proseWords: prose,
      longest,
      chunks: lines.length,
    };
  }, selector);
  if (!data) {
    console.log(`SKIP ${name} — no ${selector}`);
    results[name] = { words: null, note: `missing ${selector}` };
    return;
  }
  results[name] = data;
  console.log(`${name}: ${data.words} words (${data.proseWords} prose), longest ${data.longest.words}w — "${data.longest.text}"`);
}
const shot = (name) => page.screenshot({ path: `${OUT}text-${tag}-${name}.png` });
const navTab = (label) => page.getByRole('button', { name: label, exact: true }).first().click();

await page.goto(base, { waitUntil: 'networkidle' });
await page.waitForSelector('.atlas-map-canvas', { timeout: 15000 });
await page.waitForTimeout(2500);
for (const label of ['Accept', 'Got it', 'Continue']) {
  const btn = page.locator(`button:has-text("${label}")`).first();
  if (await btn.isVisible().catch(() => false)) {
    await btn.click().catch(() => {});
    await page.waitForTimeout(500);
  }
}

// 1. Map (clean first launch — everything off). The bottom nav +
// filter chips are the visible chrome.
await measure('map-clean', 'main');
await shot('map-clean');

// 2. Pin sheet — via a card row's "Show on map" (the row opens the
// card detail, which carries Show on map; the location reads on the
// row itself in plain text — no "Show where to look" tap any more).
await navTab('Collections');
await page.waitForTimeout(1500);
await page.locator('.collections-set summary', { hasText: 'Vice City Club De Fútbol' }).click();
await page.waitForTimeout(800);
const emmaRow = page.locator('.collections-row', {
  has: page.locator('input[aria-label="Mark Emma Croydon (silver) as collected"]'),
}).first();
await emmaRow.locator('.collections-row-main').click();
await page.waitForTimeout(800);
await page.getByRole('button', { name: 'Show on map', exact: true }).first().click();
await page.waitForSelector('.place-sheet', { timeout: 10000 });
await page.waitForTimeout(800);
await measure('pin-sheet', '.place-sheet');
await shot('pin-sheet');
await page.keyboard.press('Escape').catch(() => {});
await page.waitForTimeout(800);

// 3. Collections — the list, then a card detail.
await navTab('Collections');
await page.waitForTimeout(1500);
await measure('collections-list', '.collections');
await shot('collections-list');
await page.locator('.collections-set summary', { hasText: 'Vice City Club De Fútbol' }).click();
await page.waitForTimeout(800);
await page.locator('.collections-row', {
  has: page.locator('input[aria-label="Mark Emma Croydon (silver) as collected"]'),
}).first().locator('.collections-row-main').click();
await page.waitForTimeout(800);
await measure('collections-detail', '.collections-detail');
await shot('collections-detail');

// 4. Ask.
await navTab('Ask');
await page.waitForTimeout(1200);
await measure('ask-panel', '.ask-panel');
await shot('ask-panel');

// 6. Settings — the sidebar footer link (sidebar is up on the
// Collections/Progress tabs).
await navTab('Collections');
await page.waitForTimeout(1000);
await page.locator('.sidebar-settings-link').click();
await page.waitForTimeout(1000);
await measure('settings', '.atlas-dialog');
await shot('settings');
await page.keyboard.press('Escape').catch(() => {});
await page.waitForTimeout(600);

// 7. Area page — Port Gellhorn grab list, via the area search
// (deterministic: the geo label depends on zoom + viewport).
// v0.34.7: the area bar is gone — the top chrome is one Filters
// button, and area search lives as the Areas row at the drawer
// bottom (same AreaSearch, same results).
await navTab('Map');
await page.waitForTimeout(800);
await page.getByRole('button', { name: /Open map filters/ }).click();
await page.waitForTimeout(500);
await page.getByRole('dialog', { name: 'Map filters' }).waitFor({ state: 'visible', timeout: 10000 });
await page.locator('.drawer-areas-row').click();
await page.waitForTimeout(600);
await page.getByLabel('Search areas', { exact: true }).fill('Port Gellhorn');
await page.waitForTimeout(800);
await page.locator('.area-search-results button', { hasText: 'Port Gellhorn' }).first().click();
await page.waitForTimeout(1200);
await measure('area-page', '.area-page');
await shot('area-page');

results._meta = { tag, consoleErrors: consoleErrors.slice(0, 10) };
writeFileSync(`${OUT}text-${tag}.json`, JSON.stringify(results, null, 2));
console.log(`\nWrote ${OUT}text-${tag}.json`);
await browser.close();
server.close();
