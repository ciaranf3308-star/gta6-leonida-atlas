// ViceWire v0.33.1 icons + placement fix — acceptance probe, 390px DPR 2.
//
// Serves dist/ on port 4347 and drives the real app with Playwright
// Chromium, fresh profile, no key.
//
//   node scripts/check-v0331-icons.mjs
//
// What it proves, in the real browser:
//  (a) Rialto Islands at the USER'S zoom (-0.5, island filling the
//      frame), All on, with 13 island houses seeded as AI 'house'
//      records — the faithful reproduction of his phone (his index
//      job has typed the houses, which is why his screenshot shows
//      ~20 pins where a fresh profile shows 4). Every gameplay pin
//      individual with its own icon on its spot: zero house-glyph
//      clusters, zero count badges, zero number-only circles. The 4
//      in-window cards are individual light-blue gems; the one
//      breakable house is the only home glyph; seeded houses render
//      as quiet dots, and no dot sits within a pin face (24px) of a
//      gameplay pin (the dot-yields rule, live in the DOM).
//  (a2) Island zoom (-2), All on, seeded: all 7 island cards are
//      individual gems even at island zoom (protected singletons),
//      and no cluster wears a gem or a home glyph.
//  (b) Street zoom (0.5): the 3 Vespucci cards (Anthony Ross, Noah
//      Marcus, Jesenia) as individual light-blue gems on their
//      buildings — deep-linked one by one, screen position checked
//      against the projection from the saved camera.
//  Tiles: asserts real graded tiles load (the worktree trap).
//
// Output: hidden_files/v0331-demos/ (v0331-*.png + v0331-checks.json).
// Screenshots must be LOOKED AT, not just logged.
/* global document, localStorage, indexedDB */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';

const OUT = '/home/hatch/workspace/goals/gta-6-leonida-map-spoiler-free-pwa/hidden_files/v0331-demos/';
mkdirSync(OUT, { recursive: true });
const DIST = new URL('../dist/', import.meta.url).pathname;
const PORT = 4347;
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
const BASE_PATH = '/gta6-leonida-atlas/';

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

const results = [];
function check(name, pass, evidence) {
  results.push({ name, pass, evidence: String(evidence ?? '') });
  console.log(`${pass ? 'PASS' : 'FAIL'} ${name} — ${evidence ?? ''}`);
}

// 13 island houses, seeded as AI 'house' records — what the user's
// on-device index job has done on his phone. L2626 is the Anthony
// Ross host house: 8.6 game units (~6px at zoom -0.5) from its card,
// the exact case the dot-yields rule exists for. L640/L641 sit
// ~13–22px from the Noah Marcus card; L139 ~11px from Jesenia;
// L712 ~7px from Angel; L1214 ~17px from John Morgan — all five
// must yield (not render). The rest render as quiet dots.
const SEED_HOUSES = ['L791', 'L792', 'L640', 'L641', 'L1206', 'L137', 'L139', 'L712', 'L153', 'L152', 'L1214', 'L135', 'L2626'];
const ISLAND_CARDS = [
  { id: 'card:fbrito-card-vice-city-narcos-006', title: 'Nicky McVee', x: 1289.6, y: 1059.2 },
  { id: 'card:fbrito-card-vice-city-manatees-015', title: 'Anthony Ross', x: 512, y: 1155 },
  { id: 'card:fbrito-card-vice-city-manatees-027', title: 'John Morgan', x: 896.1, y: 1287.8 },
  { id: 'card:fbrito-card-vice-city-manatees-021', title: 'John Morgan', x: 897.4, y: 1288.1 },
  { id: 'card:fbrito-card-liberty-city-penetrators-009', title: 'Noah Marcus', x: 616, y: 1221 },
  { id: 'card:fbrito-card-americas-next-top-hooker-034', title: 'Angel', x: 249.2, y: 1249.3 },
  { id: 'card:fbrito-collectible-card-039', title: 'Jesenia', x: 435.2, y: 1417.6 },
];
const VESPUCCI_CARDS = ISLAND_CARDS.filter((c) => ['Anthony Ross', 'Noah Marcus', 'Jesenia'].includes(c.title));

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
});
const page = await context.newPage();
const consoleErrors = [];
const failedRequests = [];
page.on('pageerror', (err) => consoleErrors.push(String(err)));
page.on('console', (msg) => {
  if (msg.type() === 'error') consoleErrors.push(msg.text());
});
page.on('requestfailed', (req) => failedRequests.push(`${req.url()} ${req.failure()?.errorText ?? ''}`));

const readMarkers = () =>
  page.evaluate(() => {
    const markers = [...document.querySelectorAll('.atlas-map-marker')];
    return markers.map((m) => {
      const r = m.getBoundingClientRect();
      const face = m.querySelector('.atlas-pin-face, .atlas-cluster-face');
      const svg = face?.querySelector('svg');
      const glyph = svg
        ? (svg.getAttribute('class') ?? '').split(' ').find((c) => c.startsWith('lucide-') && c !== 'lucide')?.replace('lucide-', '') ?? 'none'
        : 'dot';
      return {
        label: m.getAttribute('aria-label') ?? '',
        color: (face?.style.getPropertyValue('--pin-color') || '').toLowerCase(),
        glyph,
        isCluster: m.classList.contains('is-cluster'),
        isDot: m.classList.contains('is-dot') || face?.classList.contains('is-dot') || false,
        isFound: m.classList.contains('is-found'),
        hasCountBadge: !!m.querySelector('.atlas-cluster-count'),
        x: Math.round((r.x + r.width / 2) * 10) / 10,
        y: Math.round((r.y + r.height / 2) * 10) / 10,
      };
    });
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
  await page.locator('.map-chip', { hasText: 'All' }).first().click();
  await page.waitForTimeout(2500);
}

async function seedAiHouses() {
  // The app creates the Dexie DB (leonida-atlas-ai, store
  // aiCategories, keyPath placeId) on first load; seed after that,
  // then reload so the app reads the records.
  const seeded = await page.evaluate(async (ids) => {
    const open = () =>
      new Promise((resolve, reject) => {
        const req = indexedDB.open('leonida-atlas-ai', 1);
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

const shot = (name) => page.screenshot({ path: `${OUT}v0331-${name}.png` });

// ---- clean launch -------------------------------------------------------
await page.goto(base, { waitUntil: 'networkidle' });
await page.waitForTimeout(2000);
const clean = await readMarkers();
check('clean launch: 0 markers, layers off', clean.length === 0, `total=${clean.length}`);

// ---- seed the index-job houses ------------------------------------------
let seeded = -1;
for (let attempt = 0; attempt < 3 && seeded !== SEED_HOUSES.length; attempt++) {
  await page.waitForTimeout(1000);
  seeded = await seedAiHouses();
}
check('seed: 13 island houses typed as AI house records', seeded === SEED_HOUSES.length, `seeded=${seeded}`);
await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(2000);

// ---- (a) the user's view: Rialto at zoom -0.5, All on -------------------
await page.goto(`${base}?place=L2626`, { waitUntil: 'networkidle' });
await page.waitForSelector('.place-sheet', { timeout: 15000 });
await page.waitForTimeout(1500);
await page.keyboard.press('Escape');
await page.waitForTimeout(800);
await turnAllOn();
const zoomA = await setZoom(-0.5);
await page.waitForTimeout(2000);
const camA = await savedCamera();
const markersA = await readMarkers();
const clustersA = markersA.filter((m) => m.isCluster);
const badgesA = markersA.filter((m) => m.hasCountBadge);
const gemsA = markersA.filter((m) => m.color === '#6fb7e8');
const homesA = markersA.filter((m) => m.glyph === 'home');
const dotsA = markersA.filter((m) => m.isDot);
const kindedA = markersA.filter((m) => m.glyph === 'gem' || m.glyph === 'home');
let minDotKindedA = Infinity;
for (const d of dotsA) {
  for (const k of kindedA) {
    minDotKindedA = Math.min(minDotKindedA, Math.hypot(d.x - k.x, d.y - k.y));
  }
}
const tilesA = await page.evaluate(() => {
  const imgs = [...document.querySelectorAll('.leaflet-tile-pane img')];
  const graded = imgs.filter((img) => (img.getAttribute('src') ?? '').includes('tiles/graded'));
  return { total: imgs.length, graded: graded.length, loaded: graded.filter((img) => img.naturalWidth > 0).length };
});
check('tiles: real graded tiles load', tilesA.loaded > 0, JSON.stringify(tilesA));
check('(a) user zoom reached', zoomA !== null && Math.abs(zoomA - -0.5) < 0.01, `zoom=${zoomA} cam=${JSON.stringify(camA)}`);
check('(a) markers render', markersA.length > 0, `total=${markersA.length}`);
check('(a) ZERO clusters at the user zoom', clustersA.length === 0, `clusters=${clustersA.length}`);
check('(a) ZERO count badges at the user zoom', badgesA.length === 0, `badges=${badgesA.length}`);
check('(a) 4 in-window cards are individual light-blue gems', gemsA.length === 4 && gemsA.every((g) => !g.isCluster && g.glyph === 'gem'), JSON.stringify(gemsA.map((g) => g.label)));
check('(a) exactly ONE home glyph — the breakable house, never a cluster', homesA.length === 1 && !homesA[0].isCluster, JSON.stringify(homesA.map((h) => h.label)));
check('(a) seeded houses render as quiet dots', dotsA.length >= 4, `dots=${dotsA.length}`);
check('(a) no dot within a pin face (24px) of a gameplay pin — dots yield', minDotKindedA >= 24, `minDotKindedPx=${Math.round(minDotKindedA * 10) / 10}`);
await shot('a-user-zoom');

// ---- (a2) island zoom (-2): all 7 cards individual ----------------------
const zoomA2 = await setZoom(-2);
await page.waitForTimeout(2000);
const markersA2 = await readMarkers();
const gemsA2 = markersA2.filter((m) => m.color === '#6fb7e8');
const clusterFacesA2 = markersA2.filter((m) => m.isCluster);
check('(a2) island zoom reached', zoomA2 !== null && Math.abs(zoomA2 - -2) < 0.01, `zoom=${zoomA2}`);
check('(a2) all 7 island cards are individual gems at island zoom', gemsA2.length === 7 && gemsA2.every((g) => !g.isCluster && g.glyph === 'gem'), JSON.stringify(gemsA2.map((g) => g.label)));
check('(a2) no cluster wears a gem glyph', clusterFacesA2.every((c) => c.glyph !== 'gem'), `clusters=${clusterFacesA2.length} glyphs=${[...new Set(clusterFacesA2.map((c) => c.glyph))].join(',')}`);
check('(a2) no cluster wears a home glyph', clusterFacesA2.every((c) => c.glyph !== 'home'), `clusters=${clusterFacesA2.length} glyphs=${[...new Set(clusterFacesA2.map((c) => c.glyph))].join(',')}`);
check('(a2) every cluster still shows WHAT is in it (a glyph, never a bare number)', clusterFacesA2.every((c) => c.glyph !== 'dot' && c.glyph !== 'none'), `clusters=${clusterFacesA2.length}`);
await shot('a2-island-zoom');

// ---- (b) street zoom (0.5): the 3 Vespucci cards on their buildings -----
for (const card of VESPUCCI_CARDS) {
  await page.goto(`${base}?place=${encodeURIComponent(card.id)}`, { waitUntil: 'networkidle' });
  await page.waitForSelector('.place-sheet', { timeout: 15000 });
  await page.waitForTimeout(1200);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(600);
  await turnAllOn();
  const z = await setZoom(0.5);
  await page.waitForTimeout(2000);
  const cam = await savedCamera();
  const markers = await readMarkers();
  const gem = markers.find((m) => m.label.startsWith(card.title) && m.color === '#6fb7e8');
  let distPx = null;
  if (gem && cam) {
    const scale = Math.pow(2, cam.zoom);
    const px = 195 + (card.x - cam.center.x) * scale;
    const py = 422 + (card.y - cam.center.y) * scale;
    distPx = Math.round(Math.hypot(gem.x - px, gem.y - py) * 10) / 10;
  }
  const slug = card.title.toLowerCase().replace(/ /g, '-');
  check(`(b) ${card.title}: street zoom reached`, z !== null && Math.abs(z - 0.5) < 0.01, `zoom=${z}`);
  check(`(b) ${card.title}: individual light-blue gem`, !!gem && !gem.isCluster && gem.glyph === 'gem', gem ? gem.label : 'no gem marker found');
  check(`(b) ${card.title}: gem sits on its building (<=30px from its projected spot)`, distPx !== null && distPx <= 30, `distPx=${distPx}`);
  await shot(`b-${slug}`);
}

check('no page errors', consoleErrors.length === 0, consoleErrors.slice(0, 3).join(' | '));
check('no failed requests', failedRequests.length === 0, failedRequests.slice(0, 3).join(' | '));

writeFileSync(`${OUT}v0331-checks.json`, JSON.stringify({ results, at: new Date().toISOString() }, null, 2));
const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} checks passed${failed.length ? ` — FAILED: ${failed.map((f) => f.name).join('; ')}` : ''}`);
await browser.close();
server.close();
process.exit(failed.length ? 1 : 0);
