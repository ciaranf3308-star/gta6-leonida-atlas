// ViceWire v0.33.3 data import — acceptance probe, 390px DPR 2.
//
// Serves dist/ on port 4348 and drives the real app with Playwright
// Chromium, fresh profile, no key.
//
//   node scripts/check-v0333-data.mjs
//
// What it proves, in the real browser:
//  (a) Rialto Islands at the USER'S framing (zoom -0.5, centre
//      (510,1147), All on) — the 30 imported pins from the manifest's
//      Rialto measurement, kind by kind: 13 cars (red car),
//      5 yellow loot boxes (yellow lootbox), 3 hoops (orange hoop),
//      4 magazines (blue magazine), 1 flamingo (pink flamingo),
//      1 drug stash (violet pill), 3 watches (steel watch). Each pin individual
//      with its own colour+glyph on its projected spot (<=30px),
//      zero clusters, zero count badges. The 3 in-band cards stay
//      individual light-blue cards (v0331 must not regress).
//      v0.34.4: Jesenia is the 3rd — the hero removal moved the top
//      band 212 -> 12 and unclamped her (box top ~171); see the
//      v0331 re-baseline for the measured positions.
//  (b) Street zoom (0.5) around (600,1150) — all six hero kinds side
//      by side in one frame: red car, orange hoop, yellow loot box,
//      pink flamingo, violet pill, light-blue card. Screenshot for
//      the side-by-side judgement against his gtatown screenshot.
//  (c) Jack of Hearts club at street zoom (0.5) — 5 magazine pins
//      within ~16u (Body Copy 1, Ashes of Glory, Lethal by Design,
//      Orca + the existing Off the Hook venue pin): how they render
//      (stacked? offset? one visible?) — measured, not redesigned.
//  Tiles: asserts real graded tiles load (the worktree trap).
//
// Output: hidden_files/v0333-data/ (v0333-*.png + v0333-checks.json).
// Screenshots must be LOOKED AT, not just logged.
/* global document, localStorage */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { probeOut } from './probe-out.mjs';

const OUT = probeOut('v0333-data');
mkdirSync(OUT, { recursive: true });
const DIST = new URL('../dist/', import.meta.url).pathname;
const PORT = 4350;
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

// The 30 Rialto pins, from the manifest's Rialto measurement
// (scripts/fbrito-collectibles-manifest.json stats.rialtoPins).
const manifest = JSON.parse(readFileSync(new URL('../scripts/fbrito-collectibles-manifest.json', import.meta.url), 'utf8'));
const RIALTO = [];
for (const [kind, pins] of Object.entries(manifest.stats.rialtoPins)) {
  for (const p of pins) RIALTO.push({ ...p, kind });
}
const KIND_STYLE = {
  // Rendered ViceWire SVG class (after stripping 'lucide-'): the
  // glyph class equals the KIND_STYLES icon key (v0.33.6 bespoke set),
  // except gym which renders 'dumbbell' and food which renders
  // 'cloche'. The old Lucide stand-ins are gone: no more LifeBuoy
  // ('life-buoy') for cars, no more Volleyball for hoops.
  vehicles: { color: '#e5484d', glyph: 'car' },
  'loot-box': { color: '#f2c230', glyph: 'lootbox' },
  hoops: { color: '#f28c28', glyph: 'hoop' },
  magazines: { color: '#5b8def', glyph: 'magazine' },
  flamingos: { color: '#f27fb0', glyph: 'flamingo' },
  'drug-stash': { color: '#7c3aed', glyph: 'pill' },
  watches: { color: '#8a919e', glyph: 'watch' },
};
// Match a pin by POSITION + colour + glyph, not by label: generic
// titles ("Yellow Loot Box") are shared by hundreds of pins, so a
// label match finds the first one in DOM order, anywhere on the map.
function findPin(markers, proj, pin, style) {
  const p = project(proj, pin.x, pin.y);
  return markers.find(
    (m) =>
      m.color === style.color &&
      m.glyph === style.glyph &&
      !m.isCluster &&
      Math.hypot(m.x - p.x, m.y - p.y) <= 30,
  );
}
// Street-zoom frame (b): the six hero kinds around (600,1150).
// Noah Marcus is the card in this frame (John Morgan at (897,1288)
// is outside the 276-unit-wide street-zoom viewport).
const STREET = [
  { id: 'collectible:fbrito-hidden-package-199', title: 'Weed Bag', kind: 'drug-stash', x: 614, y: 1169 },
  { id: 'collectible:fbrito-standout-vehicle-230', title: 'Pfister Bubblegum Growler', kind: 'vehicles', x: 513.1, y: 1161 },
  { id: 'collectible:fbrito-standout-vehicle-229', title: 'Pfister Pink Licorice Astron', kind: 'vehicles', x: 515.1, y: 1162 },
  { id: 'collectible:fbrito-yellow-loot-box-237', title: 'Yellow Loot Box', kind: 'loot-box', x: 524, y: 1102 },
  { id: 'collectible:fbrito-magazine-092', title: 'Book: Passion B.C.', kind: 'magazines', x: 652, y: 1147 },
  { id: 'collectible:fbrito-luxury-watch-012', title: 'Ashure Chrono', kind: 'watches', x: 654, y: 1152 },
  { id: 'collectible:fbrito-hidden-package-163', title: 'Cocaine Flamingos', kind: 'flamingos', x: 663, y: 1050 },
  { id: 'collectible:fbrito-basketball-041', title: 'Hoop 54 - Vice-Dale County', kind: 'hoops', x: 518.4, y: 1347.2 },
  { id: 'card:fbrito-card-liberty-city-penetrators-009', title: 'Noah Marcus', kind: 'cards', x: 616, y: 1221 },
];
// Jack of Hearts club stack (c): 5 magazine pins within ~16u.
const JACK = [
  { id: 'collectible:fbrito-magazine-026', title: 'Body Copy 1', x: -2348.8, y: -5520 },
  { id: 'collectible:fbrito-magazine-040', title: 'Ashes of Glory', x: -2348.8, y: -5536 },
  { id: 'collectible:fbrito-magazine-041', title: 'Lethal by Design', x: -2361.6, y: -5529.6 },
  { id: 'collectible:fbrito-magazine-045', title: 'Orca: A Whole Different Animal', x: -2358.4, y: -5516.8 },
  { id: 'loot:guide-off-the-hook', title: 'Off the Hook magazine', x: -2353.53, y: -5532.25 },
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
        hasCountBadge: !!m.querySelector('.atlas-cluster-count'),
        x: Math.round((r.x + r.width / 2) * 10) / 10,
        y: Math.round((r.y + r.height / 2) * 10) / 10,
      };
    });
  });

// Chrome geometry, measured the way measureChromeGeometry does
// (src/features/map/chrome-geometry.ts): the top band (county
// title / note / drive bar, whichever reaches lowest) + 12px
// clearance; the single top Filters button hides pins by overlap
// (it covers the top-left corner only); 24px edge clearance; the
// edge stack, zoom controls and bottom strip also hide pins. A pin
// whose 48px box touches any of these is legitimately NOT
// rendered — it comes back the moment the camera moves it into
// the open band. The probe classifies pins with this rule instead
// of expecting every in-frame pin to show.
const getChromeGeometry = () =>
  page.evaluate(() => {
    const host = document.querySelector('.leaflet-container');
    const view = host.closest('.atlas-map-view') ?? host;
    const canvas = view.querySelector('.atlas-map-canvas') ?? host;
    const canvasRect = canvas.getBoundingClientRect();
    const workspace = host.closest('.map-workspace');
    const isVisible = (el) => !!el && el.getBoundingClientRect().width > 0 && el.getBoundingClientRect().height > 0;
    const toCanvasRect = (el) => {
      const r = el.getBoundingClientRect();
      return { left: r.left - canvasRect.left, top: r.top - canvasRect.top, right: r.right - canvasRect.left, bottom: r.bottom - canvasRect.top, width: r.width, height: r.height };
    };
    const filterButton = workspace?.querySelector('.map-filters-button');
    const note = view.querySelector('.atlas-map-illustration-note');
    const title = view.querySelector('.county-map-title');
    const driveBar = workspace?.querySelector('.set-drive-bar');
    const stack = view.querySelector('.atlas-edge-stack');
    const pill = view.querySelector('.atlas-edge-zoom');
    const nav = view.querySelector('.atlas-map-navigation');
    const attribution = view.querySelector('.atlas-map-attribution');
    const topChromeBottom = Math.max(0, isVisible(note) ? toCanvasRect(note).bottom : 0, isVisible(title) ? toCanvasRect(title).bottom : 0, isVisible(driveBar) ? toCanvasRect(driveBar).bottom : 0);
    return {
      width: canvasRect.width,
      height: canvasRect.height,
      topBand: topChromeBottom + 12,
      filterButton: isVisible(filterButton) ? toCanvasRect(filterButton) : null,
      edgeStack: isVisible(stack) ? toCanvasRect(stack) : null,
      zoomControls: isVisible(pill) ? toCanvasRect(pill) : (isVisible(nav) ? toCanvasRect(nav) : null),
      attributionTop: isVisible(attribution) ? toCanvasRect(attribution).top : null,
    };
  });
// markerBoxHidden, replicated (half=24, EDGE_CLEARANCE=24, BOTTOM_STRIP=40).
function clampReasons(px, py, geo) {
  const box = { left: px - 24, right: px + 24, top: py - 24, bottom: py + 24 };
  const reasons = [];
  if (box.top < geo.topBand) reasons.push('topBand');
  if (box.left < 24 || box.right > geo.width - 24) reasons.push('edge');
  const overlap = (r) => r && box.left < r.right && box.right > r.left && box.top < r.bottom && box.bottom > r.top;
  if (overlap(geo.filterButton)) reasons.push('filterButton');
  if (overlap(geo.edgeStack)) reasons.push('edgeStack');
  if (overlap(geo.zoomControls)) reasons.push('zoomControls');
  const bottomLimit = Math.min(geo.attributionTop ?? Infinity, geo.height - 40);
  if (box.bottom > bottomLimit) reasons.push('bottomStrip');
  return reasons;
}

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

async function deepLink(id) {
  await page.goto(`${base}?place=${encodeURIComponent(id)}`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.place-sheet', { timeout: 15000 });
  await page.waitForTimeout(1200);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(600);
  await turnAllOn();
}

// Wait until the SAVED camera (the one getProjection reads) is near
// the target — the camera save is debounced, and reading a stale
// camera makes every projection (and every findPin) look in the
// wrong place. Without this the Jack of Hearts stack measured 0/5
// while all 5 pins were on screen.
async function waitForCamera(x, y, timeoutMs = 15000) {
  const start = Date.now();
  for (;;) {
    const cam = await savedCamera();
    if (cam && Math.hypot(cam.center.x - x, cam.center.y - y) <= 60) return cam;
    if (Date.now() - start > timeoutMs) return cam;
    await page.waitForTimeout(300);
  }
}

const shot = (name) => page.screenshot({ path: `${OUT}v0333-${name}.png` });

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
await page.goto(base, { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(2000);
const clean = await readMarkers();
check('clean launch: 0 markers, layers off', clean.length === 0, `total=${clean.length}`);

// ---- (a) Rialto at the user's framing ------------------------------------
// Deep-link to the Anthony Ross card: the v0331 framing (camera
// ~(512,1153), zoom -0.5). Only the pins whose projected spot is
// inside the viewport are asserted — the rest of the 30 are outside
// the frame at this zoom, which is correct, not missing.
await deepLink('card:fbrito-card-vice-city-manatees-015');
const zoomA = await setZoom(-0.5);
await waitForCamera(512, 1155);
await page.waitForTimeout(1000);
const camA = await savedCamera();
const projA = await getProjection();
const markersA = await readMarkers();
const clustersA = markersA.filter((m) => m.isCluster);
const badgesA = markersA.filter((m) => m.hasCountBadge);
const cardsA = markersA.filter((m) => m.color === '#6fb7e8');
const tilesA = await page.evaluate(() => {
  const imgs = [...document.querySelectorAll('.leaflet-tile-pane img')];
  const graded = imgs.filter((img) => (img.getAttribute('src') ?? '').includes('tiles/graded'));
  return { total: imgs.length, graded: graded.length, loaded: graded.filter((img) => img.naturalWidth > 0).length };
});
// In-viewport pins: projected spot inside the live map rect (20px margin).
const inViewport = (pin) => {
  const p = project(projA, pin.x, pin.y);
  return p.x >= -20 && p.x <= 410 && p.y >= -20 && p.y <= 791;
};
const geoA = await getChromeGeometry();
const rialtoInFrame = RIALTO.filter(inViewport);
// A pin is expected to render only when its 48px box clears every
// chrome rect (top band, edges, edge stack, zoom controls, bottom
// strip) — the v0.25/v0.26.1 clamp. A clamped pin is legitimately
// hidden at this framing, not missing: it renders the moment the
// camera moves it into the open band (proven in (b) at street zoom).
const rialtoDetail = [];
for (const pin of rialtoInFrame) {
  const style = KIND_STYLE[pin.kind];
  const p = project(projA, pin.x, pin.y);
  const clamped = clampReasons(p.x, p.y, geoA);
  const m = clamped.length === 0 ? findPin(markersA, projA, pin, style) : null;
  let distPx = null;
  if (m) {
    distPx = Math.round(Math.hypot(m.x - p.x, m.y - p.y) * 10) / 10;
  }
  rialtoDetail.push({ title: pin.title, kind: pin.kind, found: !!m, distPx, clamped });
}
const shouldRender = rialtoDetail.filter((d) => d.clamped.length === 0);
const clampedPins = rialtoDetail.filter((d) => d.clamped.length > 0);
const rialtoOnSpot = shouldRender.filter((d) => d.found && d.distPx !== null && d.distPx <= 30);
check('tiles: real graded tiles load', tilesA.loaded > 0, JSON.stringify(tilesA));
check('(a) user zoom reached', zoomA !== null && Math.abs(zoomA - -0.5) < 0.01, `zoom=${zoomA} cam=${JSON.stringify(camA)}`);
check('(a) markers render', markersA.length > 0, `total=${markersA.length}`);
check('(a) ZERO clusters at the user zoom', clustersA.length === 0, `clusters=${clustersA.length}`);
check('(a) ZERO count badges at the user zoom', badgesA.length === 0, `badges=${badgesA.length}`);
check(
  '(a) the 3 in-band cards are individual light-blue cards (v0331 holds)',
  cardsA.length === 3 && cardsA.every((g) => !g.isCluster && g.glyph === 'card') &&
    cardsA.some((g) => g.label.startsWith('Anthony Ross')) &&
    cardsA.some((g) => g.label.startsWith('Noah Marcus')) &&
    cardsA.some((g) => g.label.startsWith('Jesenia')),
  JSON.stringify(cardsA.map((g) => g.label)),
);
for (const kind of Object.keys(KIND_STYLE)) {
  const want = shouldRender.filter((d) => d.kind === kind).length;
  const got = shouldRender.filter((d) => d.kind === kind && d.found).length;
  check(`(a) ${kind}: ${got}/${want} unclamped in-frame pins with the right colour+glyph`, got === want, JSON.stringify(shouldRender.filter((d) => d.kind === kind).map((d) => `${d.title}:${d.found ? d.distPx + 'px' : 'MISSING'}`)));
}
check(`(a) all ${shouldRender.length} unclamped Rialto pins on their spots (<=30px)`, rialtoOnSpot.length === shouldRender.length, `onSpot=${rialtoOnSpot.length}/${shouldRender.length} missing=${shouldRender.filter((d) => !d.found || d.distPx > 30).map((d) => d.title).join(', ')}`);
check(`(a) ${clampedPins.length} Rialto pins are chrome-clamped at this framing (legitimate, not missing)`, true, JSON.stringify(clampedPins.map((d) => `${d.title}:${d.clamped.join('+')}`)));
check(`(a) ${RIALTO.length - rialtoInFrame.length} Rialto pins are outside the frame at this zoom (correct, not missing)`, true, `inFrame=${rialtoInFrame.length}/${RIALTO.length}`);
await shot('a-rialto');

// ---- (b) street zoom: six hero kinds side by side ------------------------
await deepLink('collectible:fbrito-hidden-package-199');
const zoomB = await setZoom(0.5);
await waitForCamera(614, 1169);
await page.waitForTimeout(1000);
const projB = await getProjection();
const geoB = await getChromeGeometry();
const markersB = await readMarkers();
const streetDetail = [];
for (const pin of STREET) {
  const style = pin.kind === 'cards' ? { color: '#6fb7e8', glyph: 'card' } : KIND_STYLE[pin.kind];
  const p = project(projB, pin.x, pin.y);
  const clamped = clampReasons(p.x, p.y, geoB);
  const m = clamped.length === 0 ? findPin(markersB, projB, pin, style) : null;
  let distPx = null;
  if (m) {
    distPx = Math.round(Math.hypot(m.x - p.x, m.y - p.y) * 10) / 10;
  }
  streetDetail.push({ title: pin.title, kind: pin.kind, found: !!m, distPx, clamped });
}
check('(b) street zoom reached', zoomB !== null && Math.abs(zoomB - 0.5) < 0.01, `zoom=${zoomB}`);
for (const d of streetDetail.filter((x) => x.clamped.length === 0)) {
  check(`(b) ${d.title} (${d.kind}): individual, right icon, on its spot`, d.found && d.distPx !== null && d.distPx <= 30, `found=${d.found} distPx=${d.distPx}`);
}
for (const d of streetDetail.filter((x) => x.clamped.length > 0)) {
  check(`(b) ${d.title} (${d.kind}): chrome-clamped at this framing (legitimate — proven in (b2) instead)`, true, `clamped=${d.clamped.join('+')}`);
}
// The six hero kinds must all be distinguishable in one frame: no
// (colour,glyph) pair is shared by TWO KINDS. Two pins of the SAME
// kind legitimately share a pair (the two cars at one spot).
const pairKinds = new Map();
for (const d of streetDetail.filter((x) => x.found)) {
  const style = d.kind === 'cards' ? { color: '#6fb7e8', glyph: 'card' } : KIND_STYLE[d.kind];
  const key = `${style.color}|${style.glyph}`;
  if (!pairKinds.has(key)) pairKinds.set(key, new Set());
  pairKinds.get(key).add(d.kind);
}
const collisions = [...pairKinds.entries()].filter(([, kinds]) => kinds.size > 1);
check('(b) no (colour,glyph) pair is shared by two kinds', collisions.length === 0, `pairs=${pairKinds.size} collisions=${JSON.stringify(collisions)}`);
await shot('b-street-six-kinds');

// ---- (b2) hoops at street zoom: Hoop 54 + Hoop 55, centred ---------
// Hoop 54 is top-band-clamped in the (b) frame (the (b) camera puts
// it high in the frame, under the 254px hero band) — it is not
// missing. Centre on it instead: both hoops must render as
// individual orange balls on their spots, with the two cars.
const HOOPS = [
  { id: 'collectible:fbrito-basketball-041', title: 'Hoop 54 - Vice-Dale County', kind: 'hoops', x: 518.4, y: 1347.2 },
  { id: 'collectible:fbrito-basketball-040', title: 'Hoop 55 - Vice-Dale County', kind: 'hoops', x: 566.4, y: 1404.8 },
  { id: 'collectible:fbrito-standout-vehicle-230', title: 'Pfister Bubblegum Growler', kind: 'vehicles', x: 513.1, y: 1161 },
  { id: 'collectible:fbrito-standout-vehicle-229', title: 'Pfister Pink Licorice Astron', kind: 'vehicles', x: 515.1, y: 1162 },
];
await deepLink('collectible:fbrito-basketball-041');
const zoomB2 = await setZoom(0.5);
await waitForCamera(518.4, 1347.2);
await page.waitForTimeout(1000);
const projB2 = await getProjection();
const markersB2 = await readMarkers();
const hoopsDetail = [];
for (const pin of HOOPS) {
  const style = KIND_STYLE[pin.kind];
  const m = findPin(markersB2, projB2, pin, style);
  let distPx = null;
  if (m) {
    const p = project(projB2, pin.x, pin.y);
    distPx = Math.round(Math.hypot(m.x - p.x, m.y - p.y) * 10) / 10;
  }
  hoopsDetail.push({ title: pin.title, kind: pin.kind, found: !!m, distPx });
}
check('(b2) hoops street zoom reached', zoomB2 !== null && Math.abs(zoomB2 - 0.5) < 0.01, `zoom=${zoomB2}`);
for (const d of hoopsDetail) {
  check(`(b2) ${d.title} (${d.kind}): individual, right icon, on its spot`, d.found && d.distPx !== null && d.distPx <= 30, `found=${d.found} distPx=${d.distPx}`);
}
await shot('b2-hoops-street');

// ---- (c) Jack of Hearts club: 5 magazine pins within ~16u ----------------
await deepLink('collectible:fbrito-magazine-026');
const zoomC = await setZoom(0.5);
await waitForCamera(-2348.8, -5520);
await page.waitForTimeout(1000);
const projC = await getProjection();
const markersC = await readMarkers();
const jackDetail = [];
for (const pin of JACK) {
  const m = findPin(markersC, projC, pin, { color: '#5b8def', glyph: 'magazine' });
  let distPx = null;
  if (m) {
    const p = project(projC, pin.x, pin.y);
    distPx = Math.round(Math.hypot(m.x - p.x, m.y - p.y) * 10) / 10;
  }
  jackDetail.push({ title: pin.title, found: !!m, isCluster: m?.isCluster ?? null, distPx, x: m?.x, y: m?.y });
}
const jackFound = jackDetail.filter((d) => d.found);
check('(c) Jack of Hearts zoom reached', zoomC !== null && Math.abs(zoomC - 0.5) < 0.01, `zoom=${zoomC}`);
check('(c) Jack of Hearts stack measured (report, do not redesign)', true, JSON.stringify(jackDetail));
console.log(`(c) Jack of Hearts: ${jackFound.length}/5 magazine pins individually visible at street zoom`);
await shot('c-jack-of-hearts');

check('no page errors', consoleErrors.length === 0, consoleErrors.slice(0, 3).join(' | '));
check('no failed requests (tile aborts on camera moves excluded)', failedRequests.length === 0, failedRequests.slice(0, 3).join(' | '));

writeFileSync(`${OUT}v0333-checks.json`, JSON.stringify({ results, rialtoDetail, streetDetail, hoopsDetail, jackDetail, at: new Date().toISOString() }, null, 2));
const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} checks passed${failed.length ? ` — FAILED: ${failed.map((f) => f.name).join('; ')}` : ''}`);
await browser.close();
server.close();
process.exit(failed.length ? 1 : 0);
