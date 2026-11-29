// One-off: label counts + suppression rate at the user's view,
// at street zoom (0.5) — the number the v0332 report needs.
// Serves dist/ on port 4349, 390px DPR 2, fresh profile, no key.
/* global document, indexedDB, localStorage, window */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync } from 'node:fs';
import { extname, join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const PORT = 4349;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff' };
const BASE_PATH = '/gta6-leonida-atlas/';
const server = http.createServer((req, res) => {
  const url = new URL(req.url ?? '/', `http://127.0.0.1:${PORT}`);
  let path = decodeURIComponent(url.pathname);
  if (!path.startsWith(BASE_PATH)) { res.writeHead(404); res.end(); return; }
  path = path.slice(BASE_PATH.length) || 'index.html';
  const file = join(DIST, path);
  if (!existsSync(file) || !file.startsWith(DIST)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': MIME[extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(res);
});
await new Promise((resolve) => server.listen(PORT, resolve));
const base = `http://127.0.0.1:${PORT}${BASE_PATH}`;
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true });
const page = await context.newPage();
await page.goto(base, { waitUntil: 'networkidle' });
await page.waitForTimeout(2000);
// Seed the same 14 AI houses as the probes (his phone's index job).
await page.evaluate(async (ids) => {
  const db = await new Promise((resolve, reject) => {
    const req = indexedDB.open('leonida-atlas-ai');
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  await new Promise((resolve, reject) => {
    const tx = db.transaction('aiCategories', 'readwrite');
    const store = tx.objectStore('aiCategories');
    const now = new Date().toISOString();
    for (const placeId of ids) {
      store.put({ placeId, aiCategory: 'house', confidence: 0.9, reason: 'seed', model: 'gpt-4o-mini', indexedAt: now, status: 'suggested', source: 'ai' });
    }
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}, ['L791', 'L792', 'L640', 'L641', 'L1206', 'L137', 'L139', 'L712', 'L153', 'L152', 'L1214', 'L135', 'L2626', 'L150']);
await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(2000);
// The user's camera, at street zoom instead of -0.5.
await page.goto(`${base}?place=L2626`, { waitUntil: 'networkidle' });
await page.waitForSelector('.place-sheet', { timeout: 15000 });
await page.waitForTimeout(1200);
await page.keyboard.press('Escape');
await page.waitForTimeout(600);
await page.locator('.map-chip', { hasText: 'All' }).first().click();
await page.waitForTimeout(2500);
// Zoom to 0.5 via the zoom-in button until the saved camera says so.
for (let i = 0; i < 16; i++) {
  const z = (await page.evaluate(() => JSON.parse(localStorage.getItem('leonida-map-camera-v1') ?? 'null')))?.zoom;
  if (z !== undefined && Math.abs(z - 0.5) < 0.01) break;
  await page.locator('.atlas-edge-zoom button[aria-label="Zoom in"]').click().catch(() => {});
  await page.waitForTimeout(600);
}
await page.waitForTimeout(2000);
const diag = await page.evaluate(() => window.__vicewireTextLabels);
const markers = await page.evaluate(() => document.querySelectorAll('.atlas-map-marker').length);
const cam = await page.evaluate(() => JSON.parse(localStorage.getItem('leonida-map-camera-v1') ?? 'null'));
console.log(JSON.stringify({ camera: cam, markers, diagnostics: diag }, null, 2));
await page.screenshot({ path: '/home/hatch/workspace/goals/gta-6-leonida-map-spoiler-free-pwa/hidden_files/v0332-demos/v0332-user-view-street-zoom.png' });
await browser.close();
server.close();
