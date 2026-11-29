// One-off: the matched reference framing. Serves dist/ on port
// 4351, 390px DPR 2, fresh profile, no key. Starts from the
// verified (a) framing (zoom -0.5, centre (510,1147)), drags the
// map content down 140px (camera north ~200 units — the island
// sits lower in the frame, as in his gtatown shot), then steps to
// zoom -0.25. Screenshots + diagnostics at both zooms.
/* global document, indexedDB, localStorage, window */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync } from 'node:fs';
import { extname, join } from 'node:path';

const OUT = '/home/hatch/workspace/goals/gta-6-leonida-map-spoiler-free-pwa/hidden_files/v0332-demos/';
const DIST = new URL('../dist/', import.meta.url).pathname;
const PORT = 4351;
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
    await page.waitForTimeout(900);
  }
  return (await savedCamera())?.zoom;
}
await page.goto(base, { waitUntil: 'networkidle' });
await page.waitForTimeout(2000);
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
await page.waitForTimeout(2500);
await page.goto(`${base}?place=L2626`, { waitUntil: 'networkidle' });
await page.waitForSelector('.place-sheet', { timeout: 15000 });
await page.waitForTimeout(1500);
await page.keyboard.press('Escape');
await page.waitForTimeout(800);
await page.locator('.map-chip', { hasText: 'All' }).first().click();
await page.waitForTimeout(2500);
await page.waitForTimeout(2000); // let the deep-link focus animation settle
const z0 = await setZoom(-0.5);
console.log('base framing zoom=', z0, 'camera=', JSON.stringify(await savedCamera()));
// Drag the map content down 140px: the camera moves north, the
// island sits lower in the frame, as in his gtatown shot.
await page.mouse.move(195, 450);
await page.mouse.down();
await page.mouse.move(195, 590, { steps: 12 });
await page.mouse.up();
await page.waitForTimeout(2500);
const camDrag = await savedCamera();
const markersDrag = await page.evaluate(() => document.querySelectorAll('.atlas-map-marker').length);
const labelsDrag = await page.evaluate(() => window.__vicewireTextLabels);
console.log('after drag camera=', JSON.stringify(camDrag), 'markers=', markersDrag, 'text=', JSON.stringify(labelsDrag));
await page.screenshot({ path: `${OUT}v0332-ref-match-m05.png` });
const z1 = await setZoom(-0.25);
await page.waitForTimeout(2000);
const camZ = await savedCamera();
const markersZ = await page.evaluate(() => document.querySelectorAll('.atlas-map-marker').length);
const labelsZ = await page.evaluate(() => window.__vicewireTextLabels);
console.log('matched framing zoom=', z1, 'camera=', JSON.stringify(camZ), 'markers=', markersZ, 'text=', JSON.stringify(labelsZ));
await page.screenshot({ path: `${OUT}v0332-ref-match-m025.png` });
await browser.close();
server.close();
