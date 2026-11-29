// Probe: Vespucci/Rialto Islands at street zoom on the SHIPPED v0.33.0
// dist build — does the Manatees card pin (512,1155) render as a
// light-blue gem, and what do the house clusters / tan dots around it
// actually render as? Mirrors the user's 22:42 screenshot view.
/* global document, localStorage */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync, mkdirSync } from 'node:fs';
import { extname, join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const PORT = 4353;
const OUT = '/tmp/vespucci-probe';
mkdirSync(OUT, { recursive: true });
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
const markers = () => page.evaluate(() => [...document.querySelectorAll('.atlas-map-marker')].map((m) => {
  const face = m.querySelector('.atlas-pin-face, .atlas-cluster-face');
  return {
    label: m.getAttribute('aria-label'),
    cls: m.className,
    color: face?.style.getPropertyValue('--pin-color') || '',
    text: face?.textContent?.trim() || '',
  };
}));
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

await page.goto(`${base}?place=L2626`, { waitUntil: 'networkidle' });
await page.waitForSelector('.place-sheet', { timeout: 15000 });
await page.waitForTimeout(1500);
console.log('on open, camera:', JSON.stringify(await cam()));
await page.keyboard.press('Escape');
await page.waitForTimeout(800);
// Turn everything on, like the user's "All" chip.
await page.locator('.map-chip', { hasText: 'All' }).first().click();
await page.waitForTimeout(2500);
console.log('All on, markers:', (await markers()).length);
console.log('setZoom ->', await setZoom(0.5), 'camera:', JSON.stringify(await cam()));
await page.waitForTimeout(2000);
const ms = await markers();
console.log('at street zoom, markers:', ms.length);
for (const m of ms) console.log(JSON.stringify(m));
await page.screenshot({ path: `${OUT}/rialto-street-all.png` });
// Now the user's zoom — the whole island in view. Dump markers + shot.
console.log('setZoom ->', await setZoom(-2), 'camera:', JSON.stringify(await cam()));
await page.waitForTimeout(2000);
const ms2 = await markers();
console.log('at zoom -2, markers:', ms2.length);
for (const m of ms2) console.log(JSON.stringify(m));
await page.screenshot({ path: `${OUT}/rialto-zoom-out.png` });
await browser.close();
server.close();
