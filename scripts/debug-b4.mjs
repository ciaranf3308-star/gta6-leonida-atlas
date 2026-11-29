// Debug (b4): after a Jason-style deep link + unmark flow, does fitIsland bring Kandi back?
/* global document, localStorage */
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
const labels = () => page.evaluate(() => [...document.querySelectorAll('.atlas-map-marker')].map((m) => m.getAttribute('aria-label')));
const zoom = () => page.evaluate(() => {
  try { return JSON.parse(localStorage.getItem('leonida-map-camera-v1') ?? 'null'); } catch { return null; }
});
const chips = () => page.evaluate(() => [...document.querySelectorAll('.map-chip')].map((c) => `${c.textContent?.trim()} [${c.className.includes('is-active') ? 'active' : ''}]`));

await page.goto(base, { waitUntil: 'networkidle' });
await page.waitForSelector('.atlas-map-canvas', { timeout: 15000 });
await page.waitForTimeout(2000);
// Mimic the Jason-unmark end state: deep link (reload, layers off),
// Collectibles on, zoom -5.
await page.goto(`${base}?place=card:jason`, { waitUntil: 'networkidle' });
await page.waitForSelector('.place-sheet', { timeout: 15000 });
await page.waitForTimeout(1200);
await page.keyboard.press('Escape');
await page.waitForTimeout(1500);
console.log('after deep link + Escape, markers:', JSON.stringify(await labels()));
await page.locator('.map-chip', { hasText: 'Collectibles' }).click();
await page.waitForTimeout(2500);
console.log('Collectibles on, markers:', (await labels()).length, 'camera:', JSON.stringify(await zoom()));
console.log('chips:', JSON.stringify(await chips()));
// Now the (b4) fitIsland step.
await page.getByRole('button', { name: 'Show all of Leonida' }).click();
await page.waitForTimeout(2000);
console.log('after fitIsland, markers:', (await labels()).length, JSON.stringify(await labels()));
console.log('camera after fit:', JSON.stringify(await zoom()));
console.log('Kandi present:', (await labels()).some((l) => l.startsWith('Kandi')));
await browser.close();
server.close();
