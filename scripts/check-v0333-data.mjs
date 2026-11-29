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
//      Rialto measurement, kind by kind: 13 cars (red lifebuoy),
//      5 yellow boxes (yellow package), 3 hoops (orange volleyball),
//      4 magazines (blue book), 1 flamingo (pink bird), 1 drug stash
//      (violet pill), 3 watches (silver watch). Each pin individual
//      with its own colour+glyph on its projected spot (<=30px),
//      zero clusters, zero count badges. The 2 in-band cards stay
//      individual light-blue gems (v0331 must not regress).
//  (b) Street zoom (0.5) around (600,1150) — all six hero kinds side
//      by side in one frame: red steering wheel, orange ball, yellow
//      box, pink bird, violet pill, light-blue gem. Screenshot for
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

const OUT = '/home/hatch/workspace/goals/gta-6-leonida-map-spoiler-free-pwa/hidden_files/v0333-data/';
mkdirSync(OUT, { recursive: true });
const DIST = new URL('../dist/', import.meta.url).pathname;
const PORT = 4348;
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
  vehicles: { color: '#e5484d', glyph: 'lifebuoy' },
  'loot-box': { color: '#f2c230', glyph: 'package' },
  hoops: { color: '#f28c28', glyph: 'volleyball' },
  magazines: { color: '#5b8def', glyph: 'book' },
  flamingos: { color: '#f27fb0', glyph: 'bird' },
  'drug-stash': { color: '#7c3aed', glyph: 'pill' },
  watches: { color: '#b9bdc4', glyph: 'watch' },
};
// Street-zoom frame (b): the six hero kinds around (600,1150).
const STREET = [
  { id: 'collectible:fbrito-hidden-package-199', title: 'Weed Bag', kind: 'drug-stash', x: 614, y: 1169 },
  { id: 'collectible:fbrito-standout-vehicle-230', title: 'Pfister Bubblegum Growler', kind: 'vehicles', x: 513.1, y: 1161 },
  { id: 'collectible:fbrito-standout-vehicle-229', title: 'Pfister Pink Licorice Astron', kind: 'vehicles', x: 515.1, y: 1162 },
  { id: 'collectible:fbrito-yellow-loot-box-237', title: 'Yellow Loot Box', kind: 'loot-box', x: 524, y: 1102 },
  { id: 'collectible:fbrito-magazine-092', title: 'Book: Passion B.C.', kind: 'magazines', x: 652, y: 1147 },
  { id: 'collectible:fbrito-luxury-watch-012', title: 'Ashure Chrono', kind: 'watches', x: 654, y: 1152 },
  { id: 'collectible:fbrito-hidden-package-163', title: 'Cocaine Flamingos', kind: 'flamingos', x: 663, y: 1050 },
  { id: 'collectible:fbrito-basketball-041', title: 'Hoop 54 - Vice-Dale County', kind: 'hoops', x: 518.4, y: 1347.2 },
  { id: 'card:fbrito-card-vice-city-manatees-021', title: 'John Morgan', kind: 'cards', x: 897.4, y: 1288.1 },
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

async function turnAllOn() {
  await page.locator('.map-chip', { hasText: 'All' }).first().click();
  await page.waitForTimeout(2500);
}

async function deepLink(id) {
  await page.goto(`${base}?place=${encodeURIComponent(id)}`, { waitUntil: 'networkidle' });
  await page.waitForSelector('.place-sheet', { timeout: 15000 });
  await page.waitForTimeout(1200);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(600);
  await turnAllOn();
}

const shot = (name) => page.screenshot({ path: `${OUT}v0333-${name}.png` });

// ---- clean launch -------------------------------------------------------
await page.goto(base, { waitUntil: 'networkidle' });
await page.waitForTimeout(2000);
const clean = await readMarkers();
check('clean launch: 0 markers, layers off', clean.length === 0, `total=${clean.length}`);

// ---- (a) Rialto at the user's framing ------------------------------------
await deepLink('collectible:fbrito-basketball-041');
const zoomA = await setZoom(-0.5);
await page.waitForTimeout(2000);
const camA = await savedCamera();
const projA = await getProjection();
const markersA = await readMarkers();
const clustersA = markersA.filter((m) => m.isCluster);
const badgesA = markersA.filter((m) => m.hasCountBadge);
const gemsA = markersA.filter((m) => m.color === '#6fb7e8');
const tilesA = await page.evaluate(() => {
  const imgs = [...document.querySelectorAll('.leaflet-tile-pane img')];
  const graded = imgs.filter((img) => (img.getAttribute('src') ?? '').includes('tiles/graded'));
  return { total: imgs.length, graded: graded.length, loaded: graded.filter((img) => img.naturalWidth > 0).length };
});
// Each of the 30 Rialto pins: individual, right colour+glyph, on its spot.
const rialtoDetail = [];
for (const pin of RIALTO) {
  const style = KIND_STYLE[pin.kind];
  const m = markersA.find((mk) => mk.label.startsWith(pin.title) && mk.color === style.color && mk.glyph === style.glyph && !mk.isCluster);
  let distPx = null;
  if (m && projA) {
    const p = project(projA, pin.x, pin.y);
    distPx = Math.round(Math.hypot(m.x - p.x, m.y - p.y) * 10) / 10;
  }
  rialtoDetail.push({ title: pin.title, kind: pin.kind, found: !!m, distPx });
}
const rialtoFound = rialtoDetail.filter((d) => d.found);
const rialtoOnSpot = rialtoDetail.filter((d) => d.found && d.distPx !== null && d.distPx <= 30);
check('tiles: real graded tiles load', tilesA.loaded > 0, JSON.stringify(tilesA));
check('(a) user zoom reached', zoomA !== null && Math.abs(zoomA - -0.5) < 0.01, `zoom=${zoomA} cam=${JSON.stringify(camA)}`);
check('(a) markers render', markersA.length > 0, `total=${markersA.length}`);
check('(a) ZERO clusters at the user zoom', clustersA.length === 0, `clusters=${clustersA.length}`);
check('(a) ZERO count badges at the user zoom', badgesA.length === 0, `badges=${badgesA.length}`);
check(
  '(a) the 2 in-band cards are individual light-blue gems (v0331 holds)',
  gemsA.length === 2 && gemsA.every((g) => !g.isCluster && g.glyph === 'gem') &&
    gemsA.some((g) => g.label.startsWith('Anthony Ross')) &&
    gemsA.some((g) => g.label.startsWith('Noah Marcus')),
  JSON.stringify(gemsA.map((g) => g.label)),
);
for (const kind of Object.keys(KIND_STYLE)) {
  const want = RIALTO.filter((p) => p.kind === kind).length;
  const got = rialtoDetail.filter((d) => d.kind === kind && d.found).length;
  check(`(a) ${kind}: ${got}/${want} individual pins with the right colour+glyph`, got === want, JSON.stringify(rialtoDetail.filter((d) => d.kind === kind).map((d) => `${d.title}:${d.found ? d.distPx + 'px' : 'MISSING'}`)));
}
check('(a) all 30 Rialto pins on their spots (<=30px)', rialtoOnSpot.length === 30, `onSpot=${rialtoOnSpot.length}/30 missing=${rialtoDetail.filter((d) => !d.found || d.distPx > 30).map((d) => d.title).join(', ')}`);
await shot('a-rialto');

// ---- (b) street zoom: six hero kinds side by side ------------------------
await deepLink('collectible:fbrito-hidden-package-199');
const zoomB = await setZoom(0.5);
await page.waitForTimeout(2000);
const projB = await getProjection();
const markersB = await readMarkers();
const streetDetail = [];
for (const pin of STREET) {
  const style = pin.kind === 'cards' ? { color: '#6fb7e8', glyph: 'gem' } : KIND_STYLE[pin.kind];
  const m = markersB.find((mk) => mk.label.startsWith(pin.title) && mk.color === style.color && mk.glyph === style.glyph && !mk.isCluster);
  let distPx = null;
  if (m && projB) {
    const p = project(projB, pin.x, pin.y);
    distPx = Math.round(Math.hypot(m.x - p.x, m.y - p.y) * 10) / 10;
  }
  streetDetail.push({ title: pin.title, kind: pin.kind, found: !!m, distPx });
}
check('(b) street zoom reached', zoomB !== null && Math.abs(zoomB - 0.5) < 0.01, `zoom=${zoomB}`);
for (const d of streetDetail) {
  check(`(b) ${d.title} (${d.kind}): individual, right icon, on its spot`, d.found && d.distPx !== null && d.distPx <= 30, `found=${d.found} distPx=${d.distPx}`);
}
// The six hero kinds must all be distinguishable in one frame: no two
// visible pins share a colour+glyph pair.
const heroPairs = new Set(markersB.filter((m) => !m.isCluster && !m.isDot).map((m) => `${m.color}|${m.glyph}`));
check('(b) no two visible pins share a colour+glyph pair', heroPairs.size === markersB.filter((m) => !m.isCluster && !m.isDot).length, `pairs=${heroPairs.size}`);
await shot('b-street-six-kinds');

// ---- (c) Jack of Hearts club: 5 magazine pins within ~16u ----------------
await deepLink('collectible:fbrito-magazine-026');
const zoomC = await setZoom(0.5);
await page.waitForTimeout(2000);
const projC = await getProjection();
const markersC = await readMarkers();
const jackDetail = [];
for (const pin of JACK) {
  const m = markersC.find((mk) => mk.label.startsWith(pin.title) && mk.color === '#5b8def' && mk.glyph === 'book');
  let distPx = null;
  if (m && projC) {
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

writeFileSync(`${OUT}v0333-checks.json`, JSON.stringify({ results, rialtoDetail, streetDetail, jackDetail, at: new Date().toISOString() }, null, 2));
const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} checks passed${failed.length ? ` — FAILED: ${failed.map((f) => f.name).join('; ')}` : ''}`);
await browser.close();
server.close();
process.exit(failed.length ? 1 : 0);
