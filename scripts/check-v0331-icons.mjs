// ViceWire v0.33.1 icons + placement fix — acceptance probe, 390px DPR 2.
//
// Serves dist/ on port 4347 and drives the real app with Playwright
// Chromium, fresh profile, no key.
//
//   node scripts/check-v0331-icons.mjs
//
// What it proves, in the real browser:
//  (a) Rialto Islands at the USER'S zoom (-0.5, island filling the
//      frame, centre (510,1147) — the zoom-ladder probe's verified
//      centre for his 22:42 screenshot), All on, with 14 island
//      houses seeded as AI 'house' records — the faithful
//      reproduction of his phone (his index job has typed the
//      houses, which is why his screenshot shows ~20 pins where a
//      fresh profile shows 4). Every gameplay pin individual with
//      its own icon on its spot: zero house-glyph clusters, zero
//      count badges, zero number-only circles. The 3 in-band cards
//      are individual light-blue cards; the seeded breakable house
//      is the only home glyph; seeded houses render NOTHING at all
//      (v0.33.2: plain-residential dots are removed — a named house
//      shows its name as canvas text at street zoom, an unnamed one
//      shows nothing, the basemap draws the building). Angel /
//      the John Morgans / Nicky are outside the visible band at
//      this framing — the shipped chrome clamp (v0.30), verified
//      against the measured geometry, not a missing pin: they are
//      proven individually at (a2) / (a3) / (b). v0.34.4: Jesenia
//      is in-band here now — removing the hero moved the top band
//      210 -> 12, unclamping her (box top ~171 at this framing,
//      measured from the saved camera + live map rect; base control
//      29/29, this build 27/29 before the re-baseline, the only
//      difference the three unclamped cards).
//  (a2) Island zoom (-2), All on, seeded: the 8 in-band island
//      cards are individual cards even at island zoom (protected
//      singletons), and no cluster wears a card or a home glyph.
//      (iFred is the 9th card in frame — a mainland card north of
//      the island, outside the bbox; Nicky is clamped at the right
//      edge here and proven at (a3).) v0.34.4: Dr. Placebo (box top
//      ~167) and Lev Volkov (box top ~49) join the in-band set for
//      the same reason — the hero band used to clamp them.
//  (a3) Nicky McVee, the 9th island card, deep-linked at zoom -1:
//      individual card, never a cluster.
//  (b) Street zoom (0.5): the 3 Vespucci cards (Anthony Ross, Noah
//      Marcus, Jesenia) as individual light-blue cards on their
//      buildings — deep-linked one by one, screen position checked
//      against the projection from the saved camera + the live map
//      rect (the map is 390x771 — the 73px bottom nav sits below
//      it — and game-y points north, so screen-y flips).
//  Tiles: asserts real graded tiles load (the worktree trap).
//
// Output: hidden_files/v0331-demos/ (v0331-*.png + v0331-checks.json).
// Screenshots must be LOOKED AT, not just logged.
/* global document, localStorage, indexedDB */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { probeOut } from './probe-out.mjs';

const OUT = probeOut('v0331-demos');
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

// 14 island houses, seeded as AI 'house' records — what the user's
// on-device index job has done on his phone. Since v0.33.2 they
// render NOTHING (no dot, no pin, no text — they are unnamed):
// L2626 is the Anthony Ross host house, 8.6 game units (~6px at
// zoom -0.5) from its card; L640/L641 sit ~13–22px from the Noah
// Marcus card; L139 ~11px from Jesenia; L712 ~7px from Angel;
// L1214 ~17px from John Morgan. The cards next to them must stay
// individual and unobscured. L150 is the island's one breakable
// house: unnamed, so it draws no pin until typed — seeded here as
// the index job would type it, so the home glyph is proven too.
const SEED_HOUSES = ['L791', 'L792', 'L640', 'L641', 'L1206', 'L137', 'L139', 'L712', 'L153', 'L152', 'L1214', 'L135', 'L2626', 'L150'];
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
// Seeded houses in the visible band at the (a) framing, with their
// projected screen spots (verified against the clamp debug run).
// Since v0.33.2 no marker may sit on any of these spots.
const VISIBLE_HOUSES_A = [
  { id: 'L791', x: 494.5, y: 1207.5 },
  { id: 'L792', x: 509.6, y: 1220.7 },
  { id: 'L1206', x: 616.6, y: 1292.4 },
];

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
page.on('requestfailed', (req) => {
  const url = req.url();
  const err = req.failure()?.errorText ?? '';
  // Leaflet aborts in-flight tile loads whenever the camera moves
  // mid-load (every deep link / zoom step) — that is normal, not a
  // missing tile. Anything else failing is real.
  if (err === 'net::ERR_ABORTED' && url.includes('tiles/graded')) return;
  failedRequests.push(`${url} ${err}`);
});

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

// Projection from game units to CSS px, read off the LIVE map rect
// and the saved camera: the map is 390x771 (the 73px bottom nav sits
// below it, so the centre is (195,385.5), not (195,422)), and
// game-y points north, so screen-y flips.
const getProjection = () =>
  page.evaluate(() => {
    const rect = document.querySelector('.leaflet-container')?.getBoundingClientRect();
    const camera = JSON.parse(localStorage.getItem('leonida-map-camera-v1') ?? 'null');
    if (!rect || !camera) return null;
    return {
      left: rect.left,
      top: rect.top,
      w: rect.width,
      h: rect.height,
      cx: camera.center.x,
      cy: camera.center.y,
      zoom: camera.zoom,
      scale: Math.pow(2, camera.zoom),
    };
  });
const project = (proj, x, y) => ({
  x: Math.round((proj.left + proj.w / 2 + (x - proj.cx) * proj.scale) * 10) / 10,
  y: Math.round((proj.top + proj.h / 2 - (y - proj.cy) * proj.scale) * 10) / 10,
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

async function seedAiHouses() {
  // The app creates the Dexie DB (leonida-atlas-ai, store
  // aiCategories, keyPath placeId) on first load; seed after that,
  // then reload so the app reads the records.
  const seeded = await page.evaluate(async (ids) => {
    const open = () =>
      new Promise((resolve, reject) => {
        // No version: open whatever version the app created (v10 at
        // time of writing) — asking for 1 throws VersionError.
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

const shot = (name) => page.screenshot({ path: `${OUT}v0331-${name}.png` });

// v0.33.9: the filter pills are gone — "All on" lives in the left
// slide-out drawer (Filters button); the drawer closes again so the
// map underneath is what the probe measures.
async function turnAllOn() {
  await page.locator('.map-filters-button').click();
  await page.waitForTimeout(500);
  await page.locator('.filter-drawer-actions button', { hasText: 'All on' }).click();
  await page.waitForTimeout(400);
  await page.locator('.map-filter-drawer [aria-label="Close map filters"]').click();
  await page.waitForTimeout(400);
  // Markers settle after the layer change, like the old 2500ms wait.
  await page.waitForTimeout(1500);
}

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
check(`seed: ${SEED_HOUSES.length} island houses typed as AI house records`, seeded === SEED_HOUSES.length, `seeded=${seeded}`);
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
const projA = await getProjection();
const markersA = await readMarkers();
const clustersA = markersA.filter((m) => m.isCluster);
const badgesA = markersA.filter((m) => m.hasCountBadge);
const cardsA = markersA.filter((m) => m.color === '#6fb7e8');
// The breakable home pin: icon key 'home' renders lucide's Home
// component, whose SVG class is `lucide-house` (lucide renamed
// Home → House, keeping Home as an alias) — match both.
const homesA = markersA.filter((m) => m.glyph === 'home' || m.glyph === 'house');
const dotsA = markersA.filter((m) => m.isDot);
const tilesA = await page.evaluate(() => {
  const imgs = [...document.querySelectorAll('.leaflet-tile-pane img')];
  const graded = imgs.filter((img) => (img.getAttribute('src') ?? '').includes('tiles/graded'));
  return { total: imgs.length, graded: graded.length, loaded: graded.filter((img) => img.naturalWidth > 0).length };
});
// No marker sits on a seeded house's spot (<=5px from its
// projected screen position) — an unnamed house renders nothing.
const houseSpotsA = VISIBLE_HOUSES_A.map((d) => {
  const p = project(projA, d.x, d.y);
  const near = markersA.find((m) => Math.hypot(m.x - p.x, m.y - p.y) <= 5);
  return { id: d.id, projected: p, clear: !near, blocking: near?.label ?? null };
});
check('tiles: real graded tiles load', tilesA.loaded > 0, JSON.stringify(tilesA));
check('(a) user zoom reached', zoomA !== null && Math.abs(zoomA - -0.5) < 0.01, `zoom=${zoomA} cam=${JSON.stringify(camA)}`);
check('(a) markers render', markersA.length > 0, `total=${markersA.length}`);
check('(a) ZERO clusters at the user zoom', clustersA.length === 0, `clusters=${clustersA.length}`);
check('(a) ZERO count badges at the user zoom', badgesA.length === 0, `badges=${badgesA.length}`);
check(
  '(a) the 3 in-band cards are individual light-blue cards',
  cardsA.length === 3 && cardsA.every((g) => !g.isCluster && g.glyph === 'card') &&
    cardsA.some((g) => g.label.startsWith('Anthony Ross')) &&
    cardsA.some((g) => g.label.startsWith('Noah Marcus')) &&
    cardsA.some((g) => g.label.startsWith('Jesenia')),
  JSON.stringify(cardsA.map((g) => g.label)),
);
check(
  '(a) exactly ONE home glyph — the seeded breakable house, never a cluster',
  homesA.length === 1 && !homesA[0].isCluster && homesA[0].label.includes('Rialto Islands'),
  JSON.stringify(homesA.map((h) => h.label)),
);
check('(a) ZERO dots at the user zoom — houses render nothing, not dots', dotsA.length === 0, `dots=${dotsA.length}`);
check(
  '(a) no marker sits on a seeded house (unnamed houses render nothing)',
  houseSpotsA.every((d) => d.clear),
  JSON.stringify(houseSpotsA),
);
await shot('a-user-zoom');

// ---- (a2) island zoom (-2): the in-band island cards, individual -------
const zoomA2 = await setZoom(-2);
await page.waitForTimeout(2000);
const markersA2 = await readMarkers();
const cardsA2 = markersA2.filter((m) => m.color === '#6fb7e8');
const clusterFacesA2 = markersA2.filter((m) => m.isCluster);
const expectedA2 = ['Angel', 'Jesenia', 'Anthony Ross', 'John Morgan', 'Noah Marcus', 'Dr. Placebo', 'Lev Volkov', 'iFred'];
check('(a2) island zoom reached', zoomA2 !== null && Math.abs(zoomA2 - -2) < 0.01, `zoom=${zoomA2}`);
check(
  '(a2) the 8 in-band island cards + iFred are individual cards at island zoom',
  cardsA2.length === 9 && cardsA2.every((g) => !g.isCluster && g.glyph === 'card') &&
    expectedA2.every((t) => cardsA2.some((g) => g.label.startsWith(t))),
  JSON.stringify(cardsA2.map((g) => g.label)),
);
check('(a2) no cluster wears a card glyph', clusterFacesA2.every((c) => c.glyph !== 'card'), `clusters=${clusterFacesA2.length} glyphs=${[...new Set(clusterFacesA2.map((c) => c.glyph))].join(',')}`);
check('(a2) no cluster wears a home glyph', clusterFacesA2.every((c) => c.glyph !== 'home' && c.glyph !== 'house'), `clusters=${clusterFacesA2.length} glyphs=${[...new Set(clusterFacesA2.map((c) => c.glyph))].join(',')}`);
check('(a2) every cluster still shows WHAT is in it (a glyph, never a bare number)', clusterFacesA2.every((c) => c.glyph !== 'dot' && c.glyph !== 'none'), `clusters=${clusterFacesA2.length}`);
await shot('a2-island-zoom');

// ---- (a3) Nicky McVee, the 7th island card, at zoom -1 ------------------
await page.goto(`${base}?place=${encodeURIComponent('card:fbrito-card-vice-city-narcos-006')}`, { waitUntil: 'networkidle' });
await page.waitForSelector('.place-sheet', { timeout: 15000 });
await page.waitForTimeout(1200);
await page.keyboard.press('Escape');
await page.waitForTimeout(600);
await turnAllOn();
const zA3 = await setZoom(-1);
await page.waitForTimeout(2000);
const markersA3 = await readMarkers();
const nicky = markersA3.find((m) => m.label.startsWith('Nicky McVee') && m.color === '#6fb7e8');
check('(a3) Nicky zoom reached', zA3 !== null && Math.abs(zA3 - -1) < 0.01, `zoom=${zA3}`);
check('(a3) Nicky McVee is an individual light-blue card', !!nicky && !nicky.isCluster && nicky.glyph === 'card', nicky ? nicky.label : 'no Nicky card found');
await shot('a3-nicky');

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
  const proj = await getProjection();
  const markers = await readMarkers();
  const gem = markers.find((m) => m.label.startsWith(card.title) && m.color === '#6fb7e8');
  let distPx = null;
  if (gem && proj) {
    const p = project(proj, card.x, card.y);
    distPx = Math.round(Math.hypot(gem.x - p.x, gem.y - p.y) * 10) / 10;
  }
  const slug = card.title.toLowerCase().replace(/ /g, '-');
  check(`(b) ${card.title}: street zoom reached`, z !== null && Math.abs(z - 0.5) < 0.01, `zoom=${z}`);
  check(`(b) ${card.title}: individual light-blue card`, !!gem && !gem.isCluster && gem.glyph === 'card', gem ? gem.label : 'no card marker found');
  check(`(b) ${card.title}: card sits on its building (<=30px from its projected spot)`, distPx !== null && distPx <= 30, `distPx=${distPx}`);
  await shot(`b-${slug}`);
}

check('no page errors', consoleErrors.length === 0, consoleErrors.slice(0, 3).join(' | '));
check('no failed requests (tile aborts on camera moves excluded)', failedRequests.length === 0, failedRequests.slice(0, 3).join(' | '));

writeFileSync(`${OUT}v0331-checks.json`, JSON.stringify({ results, at: new Date().toISOString() }, null, 2));
const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} checks passed${failed.length ? ` — FAILED: ${failed.map((f) => f.name).join('; ')}` : ''}`);
await browser.close();
server.close();
process.exit(failed.length ? 1 : 0);
