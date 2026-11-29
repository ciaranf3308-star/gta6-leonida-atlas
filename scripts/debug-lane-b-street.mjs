// Debug: reproduce Lane B (e) camera sequence — deep link L3078, mark
// Kandi, Escape, Ask->Map clear-highlights, Collectibles, zoom 0.5.
// Dumps camera + markers at each step.
/* global document, localStorage */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync } from 'node:fs';
import { extname, join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const PORT = 4352;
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
const labels = () => page.evaluate(() => [...document.querySelectorAll('.atlas-map-marker')].map((m) => m.getAttribute('aria-label')));
const cam = () => page.evaluate(() => {
  try { return JSON.parse(localStorage.getItem('leonida-map-camera-v1') ?? 'null'); } catch { return null; }
});
const setZoom = async (target) => {
  for (let i = 0; i < 16; i++) {
    const z = (await cam())?.zoom;
    if (z === undefined || z === null) break;
    if (Math.abs(z - target) < 0.01) return z;
    const btn = page.locator('.atlas-edge-zoom button').nth(z < target ? 0 : 1);
    await btn.click({ timeout: 3000 });
    await page.waitForTimeout(900);
  }
  return (await cam())?.zoom;
};

await page.goto(`${base}?place=L3078`, { waitUntil: 'networkidle' });
await page.waitForSelector('.place-sheet', { timeout: 15000 });
await page.waitForTimeout(1500);
console.log('on open, camera:', JSON.stringify(await cam()), 'markers:', JSON.stringify(await labels()));
await page.getByLabel('Mark Kandi as collected').click();
await page.waitForTimeout(2000);
console.log('after mark, camera:', JSON.stringify(await cam()));
await page.keyboard.press('Escape');
await page.waitForTimeout(800);
console.log('after Escape, camera:', JSON.stringify(await cam()));
// clearHighlights (Lane B): Ask -> Clear highlights if present -> Map.
await page.getByRole('button', { name: 'Ask', exact: true }).click();
await page.waitForTimeout(1200);
const clearBtn = page.getByRole('button', { name: /Clear highlights/ });
console.log('Clear-highlights button present:', await clearBtn.count());
if ((await clearBtn.count()) > 0) {
  await clearBtn.first().click();
  await page.waitForTimeout(800);
}
await page.getByRole('button', { name: 'Map', exact: true }).click();
await page.waitForTimeout(1200);
console.log('after Ask->Map, camera:', JSON.stringify(await cam()));
await page.locator('.map-chip', { hasText: 'Collectibles' }).click();
await page.waitForTimeout(2500);
console.log('Collectibles on, markers:', (await labels()).length, JSON.stringify(await labels()));
console.log('setZoom ->', await setZoom(0.5), 'camera:', JSON.stringify(await cam()));
await page.waitForTimeout(2000);
console.log('at street, markers:', (await labels()).length, JSON.stringify(await labels()));
await browser.close();
server.close();
