// v0.33.5 ship — Rialto pile measurement (before/after).
// At the user's Rialto framing (zoom -0.5, All on, the 14 AI-typed
// island houses seeded the way the on-device index job types them),
// count how many rendered pin FACES overlap each other, and how many
// overlap the RIALTO ISLANDS / Vespucci Mansion geo pills.
// The face rect is the honest screen footprint: on v0.33.4 a 32px
// roundel centred on the latlng; on v0.33.5 a 32px teardrop rotated
// -45deg, whose axis-aligned rect is ~45px and whose tip dangles
// below the latlng. Same measure on both builds, so the before/after
// is like-for-like. No glyph assertions — this is geometry only.
//
// Usage: node scripts/check-v0335-pile.mjs [port] [outPrefix]
// Serves this tree's dist/ on the port (base-stripping server).
/* global document, localStorage, indexedDB */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';

const PORT = Number(process.argv[2] ?? 4352);
const OUT_PREFIX = process.argv[3] ?? 'v0335';
const OUT = '/home/hatch/workspace/goals/gta-6-leonida-map-spoiler-free-pwa/hidden_files/v0335-demos/';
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

// Same 14 houses the icons probe seeds (check-v0331-icons.mjs).
const SEED_HOUSES = ['L791', 'L792', 'L640', 'L641', 'L1206', 'L137', 'L139', 'L712', 'L153', 'L152', 'L1214', 'L135', 'L2626', 'L150'];

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
});
const page = await context.newPage();
const consoleErrors = [];
page.on('pageerror', (err) => consoleErrors.push(String(err)));
page.on('console', (msg) => {
  if (msg.type() === 'error') consoleErrors.push(msg.text());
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

async function turnAllOn() {
  // v0.33.9: the filter pills are gone — "All on" lives in the left
  // slide-out drawer (Filters button); the drawer closes again so the
  // map underneath is what the probe measures.
  await page.locator('.map-filters-button').click();
  await page.waitForTimeout(500);
  await page.locator('.filter-drawer-actions button', { hasText: 'All on' }).click();
  await page.waitForTimeout(400);
  await page.locator('.map-filter-drawer [aria-label="Close map filters"]').click();
  await page.waitForTimeout(400);
  // Markers settle after the layer change, like the old 2500ms wait.
  await page.waitForTimeout(1500);
}

async function seedAiHouses() {
  const seeded = await page.evaluate(async (ids) => {
    const open = () =>
      new Promise((resolve, reject) => {
        const req = indexedDB.open('leonida-atlas-ai');
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    const db = await open();
    if (!db.objectStoreNames.contains('aiCategories')) return -1;
    const now = new Date().toISOString();
    await new Promise((resolve, reject) => {
      const tx = db.transaction('aiCategories', 'readwrite');
      const store = tx.objectStore('aiCategories');
      for (const placeId of ids) {
        store.put({
          placeId,
          aiCategory: 'house',
          confidence: 0.9,
          reason: 'Probe seed: residential house, typed the way the on-device index job types it.',
          model: 'gpt-4o-mini',
          indexedAt: now,
          status: 'suggested',
          source: 'ai',
        });
      }
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    const count = await new Promise((resolve, reject) => {
      const tx = db.transaction('aiCategories', 'readonly');
      const req = tx.objectStore('aiCategories').count();
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return count;
  }, SEED_HOUSES);
  return seeded;
}

// Face rects: the visible footprint of every rendered pin, plus the
// geo-label pills that the lead flagged as half-covered.
const readFaces = () =>
  page.evaluate(() => {
    const faces = [...document.querySelectorAll('.atlas-map-marker .atlas-pin-face, .atlas-map-marker .atlas-cluster-face')].map((f) => {
      const r = f.getBoundingClientRect();
      const marker = f.closest('.atlas-map-marker');
      return {
        label: marker?.getAttribute('aria-label') ?? '',
        x: Math.round(r.x * 10) / 10,
        y: Math.round(r.y * 10) / 10,
        w: Math.round(r.width * 10) / 10,
        h: Math.round(r.height * 10) / 10,
      };
    });
    const pills = [...document.querySelectorAll('*')]
      .filter((el) => el.children.length === 0 && /rialto islands|vespucci mansion/i.test(el.textContent ?? ''))
      .map((el) => {
        const r = el.getBoundingClientRect();
        return {
          text: (el.textContent ?? '').trim().slice(0, 40),
          x: Math.round(r.x * 10) / 10,
          y: Math.round(r.y * 10) / 10,
          w: Math.round(r.width * 10) / 10,
          h: Math.round(r.height * 10) / 10,
        };
      });
    return { faces, pills };
  });

function intersects(a, b) {
  return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
}

await page.goto(base, { waitUntil: 'networkidle' });
await page.waitForTimeout(2000);
let seeded = -1;
for (let attempt = 0; attempt < 3 && seeded !== SEED_HOUSES.length; attempt++) {
  await page.waitForTimeout(1000);
  seeded = await seedAiHouses();
}
console.log(`seeded=${seeded}/${SEED_HOUSES.length}`);
await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(2000);

await page.goto(`${base}?place=L2626`, { waitUntil: 'networkidle' });
await page.waitForSelector('.place-sheet', { timeout: 15000 });
await page.waitForTimeout(1500);
await page.keyboard.press('Escape');
await page.waitForTimeout(800);
await turnAllOn();
const zoom = await setZoom(-0.5);
await page.waitForTimeout(2000);
const cam = await savedCamera();
const { faces, pills } = await readFaces();

// Overlapping face pairs (each unordered pair counted once).
const pairs = [];
for (let i = 0; i < faces.length; i++) {
  for (let j = i + 1; j < faces.length; j++) {
    if (intersects(faces[i], faces[j])) pairs.push([faces[i].label, faces[j].label]);
  }
}
const overlappedFaces = new Set(pairs.flat()).size;
const pillHits = [];
for (const pill of pills) {
  const hit = faces.filter((f) => intersects(f, pill)).map((f) => f.label);
  pillHits.push({ pill: pill.text, rect: { x: pill.x, y: pill.y, w: pill.w, h: pill.h }, markersOverlapping: hit });
}

const result = {
  at: new Date().toISOString(),
  zoom,
  camera: cam,
  markers: faces.length,
  overlappingPairs: pairs.length,
  overlappedFaces,
  pairs,
  pillHits,
  pageErrors: consoleErrors,
};
console.log(JSON.stringify(result, null, 2));
writeFileSync(`${OUT}${OUT_PREFIX}-pile.json`, JSON.stringify(result, null, 2));
await page.screenshot({ path: `${OUT}${OUT_PREFIX}-pile.png` });
await browser.close();
server.close();
process.exit(0);
