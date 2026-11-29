// Debug: where are Kandi's h2 title and FOUND stamp in the render?
/* global document, getComputedStyle */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync } from 'node:fs';
import { extname, join } from 'node:path';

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
await page.goto(`${base}?place=card:kandi`, { waitUntil: 'networkidle' });
await page.waitForSelector('.place-sheet', { timeout: 15000 });
await page.waitForTimeout(2000);
const st = () => page.evaluate(() => document.querySelector('.detail-scroll')?.scrollTop ?? -1);
console.log('scrollTop on open:', await st());
await page.getByRole('button', { name: 'Mark Kandi as found' }).click();
await page.waitForTimeout(500);
console.log('scrollTop +0.5s after mark:', await st());
await page.waitForTimeout(1500);
console.log('scrollTop +2s after mark:', await st());
await page.evaluate(() => { document.querySelector('.detail-scroll')?.scrollTo({ top: 0 }); });
await page.waitForTimeout(500);
console.log('scrollTop after scroll-to-top:', await st());
const info = await page.evaluate(() => {
  const pick = (sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return {
      text: (el.textContent ?? '').slice(0, 60),
      rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) },
      display: cs.display, visibility: cs.visibility, opacity: cs.opacity,
      color: cs.color, fontSize: cs.fontSize, position: cs.position,
    };
  };
  const sheet = document.querySelector('.place-sheet')?.getBoundingClientRect();
  const scroll = document.querySelector('.detail-scroll');
  return {
    sheet: sheet ? { y: Math.round(sheet.y), h: Math.round(sheet.height) } : null,
    scrollTop: scroll?.scrollTop ?? null,
    scrollH: scroll?.scrollHeight ?? null,
    clientH: scroll?.clientHeight ?? null,
    h2: pick('.place-sheet h2'),
    stamp: pick('.mark-found-stamp'),
    head: pick('.place-card-head'),
    photo: pick('.place-card-photo'),
    text: pick('.place-card-text'),
  };
});
console.log(JSON.stringify({ stamp: info.stamp, head: info.head, photo: info.photo }, null, 1));
const badge = await page.evaluate(() => {
  const el = document.querySelector('.place-card-photo-badge');
  if (!el) return null;
  const r = el.getBoundingClientRect();
  const cx = r.x + r.width / 2, cy = r.y + r.height / 2;
  const at = document.elementFromPoint(cx, cy);
  const cs = getComputedStyle(el);
  return { rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }, at: at ? `${at.tagName}.${String(at.className).slice(0, 60)}` : null, display: cs.display, zIndex: cs.zIndex, bg: cs.backgroundColor };
});
console.log('BADGE:', JSON.stringify(badge));
const top = await page.evaluate(() => {
  const el = document.querySelector('.mark-found-stamp');
  if (!el) return null;
  const r = el.getBoundingClientRect();
  const cx = r.x + r.width / 2, cy = r.y + r.height / 2;
  const at = document.elementFromPoint(cx, cy);
  return { centre: [Math.round(cx), Math.round(cy)], elementAtPoint: at ? `${at.tagName}.${at.className}` : null, stampRect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) } };
});
console.log('TOP:', JSON.stringify(top));
await page.screenshot({ path: '/tmp/debug-kandi-sheet.png' });
await browser.close();
server.close();
