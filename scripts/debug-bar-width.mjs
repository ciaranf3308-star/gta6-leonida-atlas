// Debug: measure the drive-bar title/pill widths (why does the title still truncate?)
/* global document, getComputedStyle */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync } from 'node:fs';
import { extname, join } from 'node:path';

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
await page.goto(base, { waitUntil: 'networkidle' });
await page.waitForSelector('.atlas-map-canvas', { timeout: 15000 });
await page.waitForTimeout(2000);
await page.getByRole('button', { name: 'Collections', exact: true }).click();
await page.waitForTimeout(1200);
await page.locator('.journal-set summary', { hasText: 'Delights Dancers' }).click();
await page.waitForTimeout(800);
await page.getByRole('button', { name: 'Show only the Delights Dancers cards on the map' }).click();
await page.waitForTimeout(3000);
const m = await page.evaluate(() => {
  const q = (s) => document.querySelector(s);
  const bar = q('.set-drive-bar');
  const top = q('.set-drive-top');
  const title = q('.set-drive-title');
  const pill = q('.set-drive-pill');
  return {
    barW: bar?.offsetWidth,
    topW: top?.offsetWidth,
    titleClient: title?.clientWidth,
    titleScroll: title?.scrollWidth,
    titleText: title?.textContent,
    pillW: pill?.offsetWidth,
    pillText: pill?.textContent,
    pillPadding: getComputedStyle(pill).padding,
    pillFont: getComputedStyle(pill).fontSize,
    titleFont: getComputedStyle(title).fontSize,
  };
});
console.log(JSON.stringify(m, null, 1));
await browser.close();
server.close();
