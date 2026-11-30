// ViceWire v0.33.1 — kill-switch probe, 390px DPR 2.
//
// The one-tap promise: "Turn everything off" means zero markers.
// 3 checks: clean launch is 0 markers, All on shows markers, one
// tap on Turn everything off returns to 0 — including protected
// singleton pins (a kinded pin must never survive the kill switch
// by being "too important to hide").
//
//   node scripts/check-v0331-killswitch.mjs
/* global document */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';

const OUT = '/home/hatch/workspace/goals/gta-6-leonida-map-spoiler-free-pwa/hidden_files/v0331-demos/';
mkdirSync(OUT, { recursive: true });
const DIST = new URL('../dist/', import.meta.url).pathname;
const PORT = 4349;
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

const results = [];
function check(name, pass, evidence) {
  results.push({ name, pass, evidence: String(evidence ?? '') });
  console.log(`${pass ? 'PASS' : 'FAIL'} ${name} — ${evidence ?? ''}`);
}

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
});
const page = await context.newPage();
const countMarkers = () => page.evaluate(() => document.querySelectorAll('.atlas-map-marker').length);

await page.goto(base, { waitUntil: 'networkidle' });
await page.waitForTimeout(2000);
const clean = await countMarkers();
check('kill-switch (1/3): clean launch is 0 markers', clean === 0, `markers=${clean}`);

async function turnAllOn() {
  // v0.33.9: the filter pills are gone — "All on" lives in the left
  // slide-out drawer (Filters button); the drawer closes again so the
  // map underneath is what the probe measures.
  await page.locator('.map-filters-button').click();
  await page.waitForTimeout(500);
  await page.locator('.filter-drawer-actions button', { hasText: 'All on' }).click();
  await page.waitForTimeout(400);
  await page.locator('.map-filter-drawer [aria-label="Close map filters"]').click();
  await page.waitForTimeout(400);
  // Markers settle after the layer change, like the old 2500ms wait.
  await page.waitForTimeout(1500);
}

await turnAllOn();
await page.waitForTimeout(2500);
const on = await countMarkers();
check('kill-switch (2/3): All on shows markers', on > 0, `markers=${on}`);

await page.getByRole('button', { name: 'Open map filters' }).first().click();
await page.waitForTimeout(1000);
const turnOff = page.locator('.map-filter-drawer button', { hasText: /Turn everything off/i }).first();
await turnOff.click();
await page.waitForTimeout(1500);
await page.getByRole('button', { name: 'Close map filters' }).first().click();
await page.waitForTimeout(1500);
const off = await countMarkers();
check('kill-switch (3/3): one tap returns to 0 markers', off === 0, `markers=${off}`);
await page.screenshot({ path: `${OUT}v0331-killswitch.png` });

writeFileSync(`${OUT}v0331-killswitch-checks.json`, JSON.stringify({ results, at: new Date().toISOString() }, null, 2));
const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
await browser.close();
server.close();
process.exit(failed.length ? 1 : 0);
