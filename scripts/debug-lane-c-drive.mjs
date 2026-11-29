// Debug: what renders in the Delights drive, and what happens on Mark found.
/* global document, localStorage, window */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync } from 'node:fs';
import { extname, join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const PORT = 4347;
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
page.on('pageerror', (err) => console.log('PAGEERROR:', String(err)));

const labels = () => page.evaluate(() => {
  const markers = [...document.querySelectorAll('.atlas-map-marker')];
  return markers.map((m) => ({
    label: m.getAttribute('aria-label'),
    cls: m.className,
    color: m.querySelector('.atlas-pin-face, .atlas-cluster-face')?.style.getPropertyValue('--pin-color') ?? '',
  }));
});
const zoom = () => page.evaluate(() => {
  try { return JSON.parse(localStorage.getItem('leonida-map-camera-v1') ?? 'null')?.zoom ?? null; } catch { return null; }
});
const chips = () => page.evaluate(() => [...document.querySelectorAll('.map-chip')].map((c) => `${c.textContent?.trim()} [${c.className}]`));
const geometry = () => page.evaluate(() => (window).__vicewireChromeGeometry ?? null);
const pinRects = () => page.evaluate(() => [...document.querySelectorAll('.atlas-map-marker')].map((m) => {
  const r = m.getBoundingClientRect();
  return `${m.getAttribute('aria-label')} @ (${Math.round(r.x)},${Math.round(r.y)}) ${Math.round(r.width)}x${Math.round(r.height)}`;
}));
const savedZoom = () => page.evaluate(() => {
  try { return JSON.parse(localStorage.getItem('leonida-map-camera-v1') ?? 'null')?.zoom ?? null; } catch { return null; }
});
async function setZoom(target) {
  for (let i = 0; i < 16; i++) {
    const z = await savedZoom();
    if (z !== null && Math.abs(z - target) < 0.01) return z;
    const btn = z === null || z < target
      ? page.locator('.atlas-edge-zoom button[aria-label="Zoom in"]')
      : page.locator('.atlas-edge-zoom button[aria-label="Zoom out"]');
    await btn.click().catch(() => {});
    await page.waitForTimeout(450);
  }
  return savedZoom();
}

await page.goto(base, { waitUntil: 'networkidle' });
await page.waitForSelector('.atlas-map-canvas', { timeout: 15000 });
await page.waitForTimeout(2000);
console.log('chips at clean launch:', JSON.stringify(await chips()));
await page.locator('.map-chip').first().click();
await page.waitForTimeout(2500);
console.log('All on island zoom:', await zoom(), 'markers:', (await labels()).length);
console.log('  labels:', JSON.stringify((await labels()).map((l) => l.label)));

await page.getByRole('button', { name: 'Collections', exact: true }).click();
await page.waitForTimeout(1000);
await page.locator('.journal-set summary', { hasText: 'Delights Dancers' }).click();
await page.waitForTimeout(600);
await page.getByRole('button', { name: 'Show only the Delights Dancers cards on the map' }).click();
await page.waitForTimeout(3000);
console.log('DRIVE zoom:', await zoom(), 'chips:', JSON.stringify(await chips()));
console.log('GEOMETRY:', JSON.stringify(await geometry()));
console.log('PIN RECTS:', JSON.stringify(await pinRects()));
const driveLabels = await labels();
console.log('DRIVE markers:', driveLabels.length, JSON.stringify(driveLabels, null, 1));

// Street zoom in the drive: do the Kelly trio appear there?
await setZoom(0.5);
await page.waitForTimeout(2000);
console.log('DRIVE street zoom:', await zoom(), 'markers:', (await labels()).length);
console.log('  street labels:', JSON.stringify((await labels()).map((l) => l.label)));
console.log('  street pin rects:', JSON.stringify(await pinRects()));
await setZoom(-5);
await page.waitForTimeout(2000);
console.log('back to island, markers:', (await labels()).length);

// Click Kandi's pin if present, else list what to click
const kandi = page.locator('.atlas-map-marker[aria-label^="Kandi"]').first();
if ((await kandi.count()) > 0) {
  await kandi.click();
  await page.waitForTimeout(2500);
  console.log('after Kandi pin click, sheet present:', await page.locator('.place-sheet').count(), 'title:', await page.evaluate(() => document.querySelector('#place-details-title')?.textContent ?? '(none)'));
  const markBtn = page.getByRole('button', { name: 'Mark Kandi as found' });
  console.log('Mark button present:', await markBtn.count());
  if ((await markBtn.count()) > 0) {
    await markBtn.click();
    await page.waitForTimeout(2000);
    console.log('after Mark found, stamp:', await page.locator('.mark-found-stamp').count(), 'zoom:', await zoom(), 'geometry:', JSON.stringify(await geometry()));
    await page.keyboard.press('Escape');
    await page.waitForTimeout(2000);
    const after = await labels();
    console.log('AFTER MARK markers:', after.length, JSON.stringify(after, null, 1));
    console.log('AFTER MARK zoom:', await zoom(), 'sheet present:', await page.locator('.place-sheet').count());
    await page.waitForTimeout(3000);
    const afterLong = await labels();
    console.log('AFTER MARK +5s markers:', afterLong.length, JSON.stringify(afterLong.map((l) => l.label)));
    // Nudge the zoom: forces renderMarkers via moveend/zoomend.
    await setZoom(-4.5);
    await page.waitForTimeout(1500);
    console.log('after zoom nudge markers:', (await labels()).length, JSON.stringify((await labels()).map((l) => l.label)));
  }
} else {
  console.log('Kandi pin NOT on the map in the drive');
}

// ---- TRAP trace: kill-switch -> Collectibles on -> deep-link reload ----
console.log('=== TRAP TRACE ===');
await page.getByRole('button', { name: 'Map', exact: true }).click().catch(() => {});
await page.waitForTimeout(800);
// Exit the drive first if still active (the debug may still be in it).
if ((await page.locator('.set-drive-exit').count()) > 0) {
  await page.locator('.set-drive-exit').click();
  await page.waitForTimeout(2000);
}
await page.getByRole('button', { name: 'Open map filters' }).click();
await page.waitForTimeout(1000);
await page.getByRole('button', { name: 'Turn everything off' }).click();
await page.waitForTimeout(2000);
console.log('after kill-switch markers:', (await labels()).length);
await page.getByRole('button', { name: 'Close map filters' }).click();
await page.waitForTimeout(1000);
await page.locator('.map-chip', { hasText: 'Collectibles' }).click();
await page.waitForTimeout(2500);
console.log('after Collectibles chip markers:', (await labels()).length, JSON.stringify((await labels()).map((l) => l.label).slice(0, 8)));
console.log('chips now:', JSON.stringify(await chips()));
await page.goto(`${base}?place=L629`, { waitUntil: 'networkidle' });
await page.waitForSelector('.place-sheet', { timeout: 15000 });
await page.waitForTimeout(1500);
console.log('after reload (L629 sheet open) markers:', (await labels()).length, JSON.stringify((await labels()).map((l) => l.label)));
console.log('chips after reload:', JSON.stringify(await chips()));
console.log('zoom after reload:', await zoom());
const markJason = page.getByLabel('Mark Jason as collected');
console.log('Mark Jason checkbox present:', await markJason.count());
if ((await markJason.count()) > 0) {
  await markJason.click();
  await page.waitForTimeout(2000);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(2500);
  console.log('after mark+Escape markers:', (await labels()).length, JSON.stringify((await labels()).map((l) => l.label)));
  await setZoom(-5);
  await page.waitForTimeout(2000);
  console.log('after setZoom(-5) markers:', (await labels()).length, JSON.stringify((await labels()).map((l) => l.label)));
  console.log('zoom now:', await zoom());
}
await browser.close();
server.close();