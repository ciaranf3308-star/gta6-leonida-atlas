// One-off: sweep zooms to match the user's locked gtatown reference
// framing (1000017696_7_8ttj.png). Serves dist/ on port 4350,
// 390px DPR 2, fresh profile, no key. Screenshots at centre
// (510,1147) — his verified centre — at zooms -1.25, -1.5, -1.75,
// plus street zoom 0.5 at the same centre (what the text layer
// adds one zoom step in).
/* global document, indexedDB, localStorage, window */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync } from 'node:fs';
import { extname, join } from 'node:path';

const OUT = '/home/hatch/workspace/goals/gta-6-leonida-map-spoiler-free-pwa/hidden_files/v0332-demos/';
const DIST = new URL('../dist/', import.meta.url).pathname;
const PORT = 4350;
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
const savedCamera = () => page.evaluate(() => {
  try { return JSON.parse(localStorage.getItem('leonida-map-camera-v1') ?? 'null'); } catch { return null; }
});
async function setZoom(target) {
  for (let i = 0; i < 20; i++) {
    const z = (await savedCamera())?.zoom;
    if (z === undefined || z === null) break;
    if (Math.abs(z - target) < 0.01) return z;
    const btn = z < target
      ? page.locator('.atlas-edge-zoom button[aria-label="Zoom in"]')
      : page.locator('.atlas-edge-zoom button[aria-label="Zoom out"]');
    await btn.click().catch(() => {});
    await page.waitForTimeout(600);
  }
  return (await savedCamera())?.zoom;
}
await page.goto(base, { waitUntil: 'networkidle' });
await page.waitForTimeout(2000);
// Seed the 14 AI houses (his phone's index job).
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
await page.goto(`${base}?place=L2626`, { waitUntil: 'networkidle' });
await page.waitForSelector('.place-sheet', { timeout: 15000 });
await page.waitForTimeout(1200);
await page.keyboard.press('Escape');
await page.waitForTimeout(600);
await page.locator('.map-chip', { hasText: 'All' }).first().click();
await page.waitForTimeout(2500);
for (const [zoom, name] of [[-1.25, 'ref-zoom-m125'], [-1.5, 'ref-zoom-m15'], [-1.75, 'ref-zoom-m175'], [0.5, 'ref-centre-street']]) {
  const z = await setZoom(zoom);
  await page.waitForTimeout(2000);
  const markers = await page.evaluate(() => document.querySelectorAll('.atlas-map-marker').length);
  const labels = await page.evaluate(() => window.__vicewireTextLabels);
  console.log(name, 'zoom=', z, 'markers=', markers, 'text=', JSON.stringify({ candidates: labels?.candidates, placed: labels?.placed, suppressed: labels?.suppressed, alpha: labels?.alpha }));
  await page.screenshot({ path: `${OUT}v0332-${name}.png` });
}
await browser.close();
server.close();
