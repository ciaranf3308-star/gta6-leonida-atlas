// Debug: reproduce the Lane C Hide-found failure — drive, mark Kandi,
// Escape, then Hide found ON. Log marker classes + counts at each step.
// Serves dist/ on port 4353 under /gta6-leonida-atlas/.
/* global document, localStorage */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync } from 'node:fs';
import { extname, join } from 'node:path';

const PORT = 4353;
const DIST = new URL('../dist/', import.meta.url).pathname;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml' };

function serve() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const url = decodeURIComponent(req.url.split('?')[0]);
      const rel = url.replace(/^\/gta6-leonida-atlas\//, '') || 'index.html';
      const file = join(DIST, rel);
      if (!existsSync(file)) { res.writeHead(404); res.end('not found'); return; }
      res.writeHead(200, { 'content-type': MIME[extname(file)] ?? 'application/octet-stream' });
      createReadStream(file).pipe(res);
    });
    server.listen(PORT, () => resolve(server));
  });
}

const server = await serve();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await page.goto(`http://localhost:${PORT}/gta6-leonida-atlas/`, { waitUntil: 'networkidle' });
await page.waitForTimeout(2500);

async function markers() {
  return page.evaluate(() => {
    const els = [...document.querySelectorAll('.atlas-map-marker')];
    return els.map((el) => ({
      label: el.getAttribute('aria-label') || el.textContent?.trim().slice(0, 40),
      cls: el.className,
      found: el.classList.contains('is-found'),
      cluster: el.classList.contains('is-cluster'),
    }));
  });
}
async function log(step) {
  const m = await markers();
  console.log(step, 'total=', m.length, JSON.stringify(m, null, 0));
}

// Enter the drive: Collections -> Delights -> Show on map (probe's enterDrive)
await page.getByRole('button', { name: 'Collections', exact: true }).click();
await page.waitForTimeout(1200);
const showBtn = page.getByRole('button', {
  name: 'Show only the Delights Dancers cards on the map',
});
if (!(await showBtn.isVisible())) {
  await page.locator('.journal-set summary', { hasText: 'Delights Dancers' }).click();
  await page.waitForTimeout(800);
}
await showBtn.click();
await page.waitForTimeout(3000);
await log('after drive entry');

// Open Kandi's pin dialog via the map pin
await page.locator('.atlas-map-marker[aria-label^="Kandi"]').first().click();
await page.waitForSelector('.place-sheet', { timeout: 5000 });
await page.waitForTimeout(1500);
await log('after Kandi pin click (sheet open)');

// Mark found
await page.getByRole('button', { name: 'Mark Kandi as found' }).click();
await page.waitForTimeout(1200);
await log('after Mark found (sheet still open)');

// Escape
await page.keyboard.press('Escape');
await page.waitForTimeout(2500);
await log('after Escape');
const cam = await page.evaluate(() => JSON.parse(localStorage.getItem('leonida-map-camera-v1') ?? 'null'));
console.log('saved camera:', JSON.stringify(cam));

// Hide found ON
await page.getByLabel('Hide found').click();
await page.waitForTimeout(2000);
await log('after Hide found ON');
const checked = await page.getByLabel('Hide found').isChecked();
console.log('Hide found checked:', checked);

await browser.close();
server.close();
