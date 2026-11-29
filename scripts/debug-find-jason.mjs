// Debug: what does Find return for "Jason" with Collectibles on?
/* global document */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync } from 'node:fs';
import { extname, join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const PORT = 4348;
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
await page.waitForSelector('.atlas-map-canvas', { timeout: 15000 });
await page.waitForTimeout(2000);
await page.locator('.map-chip', { hasText: 'Collectibles' }).click();
await page.waitForTimeout(2500);
await page.locator('.map-search-pill').click();
await page.waitForTimeout(1500);
console.log('search input present:', await page.locator('#atlas-search').count());
await page.locator('#atlas-search').fill('Jason');
await page.waitForTimeout(2000);
const results = await page.evaluate(() => [...document.querySelectorAll('.place-result strong')].map((s) => s.textContent));
console.log('results for "Jason":', JSON.stringify(results));
await page.waitForTimeout(3000);
const results2 = await page.evaluate(() => [...document.querySelectorAll('.place-result strong')].map((s) => s.textContent));
console.log('results after +3s:', JSON.stringify(results2));
await browser.close();
server.close();
