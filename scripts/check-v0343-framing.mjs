// v0.34.3 icons-polish lane — framing probe (BEFORE and AFTER).
//
//
// His 2026-12-03 13:20 screenshot: 390px phone, Map tab, street
// zoom on the Vespucci island, Filters=2 (Cards + Basketball
// hoops). The 5 pins, identified from the map data (DOM glyph class
// + pin colour + place name, looked up in KIND_STYLES):
//   light-blue #6FB7E8, glyph lucide-card  -> Cards
//     Anthony Ross (512,1155), Noah Marcus (616,1221),
//     Jesenia (435.2,1417.6)
//   orange #F28C28, glyph lucide-hoop     -> Basketball hoops
//     Hoop 54 (518.4,1347.2), Hoop 55 (566.4,1404.8)
// Camera midpoint of the five: (526,1286). Seeded via localStorage
// before load so the framing is identical for before and after.
//
// Usage: node scripts/check-v0343-framing.mjs [port] [outPrefix]
// Serves this tree's dist/ on the port (base-stripping server).
/* global document, getComputedStyle, localStorage */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { probeOut } from './probe-out.mjs';

const PORT = Number(process.argv[2] ?? 4351);
const PREFIX = process.argv[3] ?? 'v0343-before';
const OUT = probeOut('v0343-demos');
mkdirSync(OUT, { recursive: true });
const DIST = new URL('../dist/', import.meta.url).pathname;
const BASE_PATH = '/gta6-leonida-atlas/';
const MIME = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};
const server = http.createServer((req, res) => {
  const url = new URL(req.url ?? '/', `http://127.0.0.1:${PORT}`);
  let path = decodeURIComponent(url.pathname);
  if (!path.startsWith(BASE_PATH)) {
    res.writeHead(404);
    res.end();
    return;
  }
  path = path.slice(BASE_PATH.length) || 'index.html';
  const file = join(DIST, path);
  if (!existsSync(file) || !file.startsWith(DIST)) {
    res.writeHead(404);
    res.end();
    return;
  }
  res.writeHead(200, { 'Content-Type': MIME[extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(res);
});
await new Promise((resolve) => server.listen(PORT, resolve));
const base = `http://127.0.0.1:${PORT}${BASE_PATH}`;

const browser = await chromium.launch();
const context = await browser.newContext({
  // 390px wide; 880 tall, not the usual 844 — his screenshot is a
  // taller phone (~868 CSS px), and at street zoom the five pins
  // span 380 CSS px vertically, which does not fit between the
  // chrome band and the bottom nav in an 844 viewport (the band
  // culls the southern two). The width is the 390px gate width;
  // the extra height only restores his framing.
  viewport: { width: 390, height: 880 },
  deviceScaleFactor: 2,
  isMobile: true,
});
const page = await context.newPage();
const consoleErrors = [];
page.on('pageerror', (err) => consoleErrors.push(String(err)));
page.on('console', (msg) => {
  if (msg.type() === 'error') consoleErrors.push(msg.text());
});

// Seed the welcome flag before the app boots (no first-run overlay).
// NOTE: the camera itself CANNOT be seeded — camera-persistence.ts
// resumes a saved camera only when it still shows the whole of
// Leonida, so a street-zoom seed is rejected and the app fits the
// whole map instead. The framing below is reached by deep-link +
// drag, the way the icons probe (b) does it.
await page.addInitScript(() => {
  localStorage.setItem('leonida-welcome-seen', '1');
});

const savedCamera = () =>
  page.evaluate(() => {
    try {
      return JSON.parse(localStorage.getItem('leonida-map-camera-v1') ?? 'null');
    } catch {
      return null;
    }
  });

async function setZoom(target) {
  for (let i = 0; i < 16; i++) {
    const z = (await savedCamera())?.zoom;
    if (z === undefined || z === null) break;
    if (Math.abs(z - target) < 0.01) return z;
    const btn =
      z < target
        ? page.locator('.atlas-edge-zoom button[aria-label="Zoom in"]')
        : page.locator('.atlas-edge-zoom button[aria-label="Zoom out"]');
    await btn.click().catch(() => {});
    await page.waitForTimeout(600);
  }
  return (await savedCamera())?.zoom;
}

const readPins = () =>
  page.evaluate(() => {
    const out = [];
    for (const m of document.querySelectorAll('.atlas-map-marker')) {
      const face = m.querySelector('.atlas-pin-face, .atlas-cluster-face');
      if (!face) continue;
      const svg = face.querySelector('svg');
      const r = face.getBoundingClientRect();
      const style = getComputedStyle(face);
      out.push({
        label: m.getAttribute('aria-label') ?? m.getAttribute('title') ?? '',
        glyph: svg?.getAttribute('class') ?? '',
        color: style.getPropertyValue('--pin-color').trim() || style.backgroundColor,
        face: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) },
        isDot: face.classList.contains('is-dot'),
        isCard: m.classList.contains('is-card-pin'),
      });
    }
    return out;
  });

const checks = [];
function check(name, ok, detail = '') {
  checks.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` — ${detail}` : ''}`);
}

await page.goto(
  `${base}?place=${encodeURIComponent('collectible:fbrito-basketball-041')}`,
  { waitUntil: 'networkidle' },
);
await page.waitForSelector('.place-sheet', { timeout: 15000 });
await page.waitForTimeout(1200);
await page.keyboard.press('Escape');
await page.waitForTimeout(800);

// His Filters=2: Cards + Basketball hoops only.
await page.locator('.map-filters-button').click();
await page.waitForTimeout(500);
await page.locator('.filter-drawer-actions button', { hasText: 'All off' }).click();
await page.waitForTimeout(400);
await page.locator('.kind-row', { hasText: 'Cards' }).first().click();
await page.waitForTimeout(300);
await page.locator('.kind-row', { hasText: 'Basketball hoops' }).first().click();
await page.waitForTimeout(400);
await page.locator('.map-filter-drawer [aria-label="Close map filters"]').click();
await page.waitForTimeout(2000);

const zoomStreet = await setZoom(0.5);
await page.waitForTimeout(2000);
// Drag the map so the camera sits where all five pins clear the
// chrome clamp: (525.5,1350). The clamp (chrome-geometry.ts) hides
// any pin whose 48px box touches the chrome — the open band in a
// 390x880 viewport is y 224 (hero 0-200 + clearance) to 767
// (canvas 807 - 40px bottom strip), x 8..382, minus the right-edge
// stack (x 330-378, y 208-314) and the zoom pill (x 328-378,
// y 632-731). The five pins span 428px of box height, so the
// camera must centre their span in the BAND (centre y 495), not
// in the viewport — the band sits 92px below the canvas centre.
// Hoop 54 (518.4,1347.2) is the deep-link centre; the target is
// 7.5 units east and 3 north of it, i.e. 11px right and 4px up on
// screen, so the content drags 11px left and 4px down. (The
// midpoint camera (526,1286) lost Jesenia + Hoop 55 to the top
// band; the (517,1396) camera lost Anthony Ross by 1px over the
// 767 bottom line and Noah Marcus to the zoom pill.)
await page.mouse.move(195, 422);
await page.mouse.down();
for (let i = 1; i <= 10; i++) {
  await page.mouse.move(195 - (11 * i) / 10, 422 + (4 * i) / 10);
  await page.waitForTimeout(60);
}
await page.mouse.up();
await page.waitForTimeout(2000);
const camStreet = await savedCamera();
const pinsStreet = await readPins();
const namesStreet = pinsStreet.map((p) => p.label.split(' (')[0].split(' - ')[0]);
check('street zoom reached', zoomStreet !== null && Math.abs(zoomStreet - 0.5) < 0.01, `zoom=${zoomStreet}`);
check(
  'street pins: 3 cards + 2 hoops',
  namesStreet.includes('Anthony Ross') &&
    namesStreet.includes('Noah Marcus') &&
    namesStreet.includes('Jesenia') &&
    namesStreet.includes('Hoop 54') &&
    namesStreet.includes('Hoop 55'),
  `${pinsStreet.length} pins: ${namesStreet.join(', ')}`,
);
await page.screenshot({ path: `${OUT}${PREFIX}-street.png` });

const zoomCompact = await setZoom(-0.5);
await page.waitForTimeout(2500);
const camCompact = await savedCamera();
const pinsCompact = await readPins();
check('compact zoom reached', zoomCompact !== null && Math.abs(zoomCompact + 0.5) < 0.01, `zoom=${zoomCompact}`);
await page.screenshot({ path: `${OUT}${PREFIX}-compact.png` });

// Drawer shot at 390px.
await page.locator('.map-filters-button').click();
await page.waitForTimeout(700);
await page.screenshot({ path: `${OUT}${PREFIX}-drawer.png` });
await page.locator('.map-filter-drawer [aria-label="Close map filters"]').click();
await page.waitForTimeout(400);

const result = {
  at: new Date().toISOString(),
  street: { zoom: zoomStreet, camera: camStreet, pins: pinsStreet },
  compact: { zoom: zoomCompact, camera: camCompact, pins: pinsCompact },
  pageErrors: consoleErrors,
  checks,
};
console.log(JSON.stringify(result, null, 2));
writeFileSync(`${OUT}${PREFIX}.json`, JSON.stringify(result, null, 2));
await browser.close();
server.close();
process.exit(checks.every((c) => c.ok) && consoleErrors.length === 0 ? 0 : 1);
