/* global document, localStorage, window */
// Acceptance demo for the v0.33.5 fbrito shop import (806 pins).
// Runs against the production build in this worktree (dist/).
// 390px, DPR 2. Run with: node scripts/check-v0335-shops-demo.mjs
// Screenshots + checks land in hidden_files/v0335-shops/ — LOOK at
// them, don't just read the log. Exits 1 on any failed check.
// No OpenAI key is used anywhere (the Ask step is the keyless finder).
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { probeOut } from './probe-out.mjs';

const OUT = probeOut('v0335-shops');
mkdirSync(OUT, { recursive: true });
const DIST = new URL('../dist/', import.meta.url).pathname;
const PORT = 4351;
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

const manifest = JSON.parse(readFileSync(new URL('../scripts/fbrito-shops-manifest.json', import.meta.url), 'utf8'));
// The 32 pins in the densest street-zoom window (measured 2026-11-30):
// Vice Beach strip, centre (-304, 102.4) — the Cup & Squeeze pin,
// which the deep-link below centres on — 10 clothes, 9 restaurants,
// 8 street-food, 2 shoe, 2 arcade, 1 bar.
const HIGH_STREET = manifest.resolved.filter(
  (p) => Math.abs(p.position.x - -304) <= 138 && Math.abs(p.position.y - 102.4) <= 225,
);
// The 31 mainland shops within 1000u of the user's Rialto framing
// centre (510, 1147) — Bayside, Ocean Beach, Waxman Island. The
// islands themselves hold 0 shop pins (residential).
const NEAR_RIALTO = manifest.resolved.filter(
  (p) => Math.hypot(p.position.x - 510, p.position.y - 1147) <= 1000,
);

// v0.33.6: glyph names are the bespoke ViceWire keys (the svg class
// the probes read), not the shops lane's Lucide names — the pins were
// re-skinned at the merge. Colours unchanged.
const KIND_STYLE = {
  clothes: { color: '#e11d48', glyph: 'shirt' },
  'hair-salon': { color: '#c026d3', glyph: 'scissors' },
  'shoe-shop': { color: '#ea580c', glyph: 'shoe' },
  tattoo: { color: '#1f2937', glyph: 'brush' },
  restaurant: { color: '#dc2626', glyph: 'cloche' },
  'street-food': { color: '#f59e0b', glyph: 'pizza' },
  bar: { color: '#7e22ce', glyph: 'bar' },
  nightclub: { color: '#ec4899', glyph: 'nightclub' },
  'convenience-store': { color: '#16a34a', glyph: 'store' },
  'liquor-store': { color: '#991b1b', glyph: 'wine' },
  electronics: { color: '#2563eb', glyph: 'tv' },
  'gas-station': { color: '#059669', glyph: 'fuel' },
  'mod-shop': { color: '#4b5563', glyph: 'wrench' },
  'pay-n-spray': { color: '#f97316', glyph: 'spraygun' },
  'car-wash': { color: '#38bdf8', glyph: 'sparkles' },
  'vehicle-rental': { color: '#0ea5e9', glyph: 'key' },
  'pawn-shop': { color: '#84cc16', glyph: 'pawn' },
  arcade: { color: '#eab308', glyph: 'arcade' },
  pool: { color: '#14b8a6', glyph: 'target' },
  'mini-golf': { color: '#22c55e', glyph: 'flag' },
  weapons: { color: '#c9a9ef', glyph: 'pistol' },
};

const results = [];
function check(name, pass, evidence) {
  results.push({ name, pass, evidence: String(evidence ?? '') });
  console.log(`${pass ? 'PASS' : 'FAIL'} ${name} — ${evidence ?? ''}`);
}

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
// The app's own chrome clamp, replicated exactly
// (src/features/map/chrome-geometry.ts markerBoxHidden, v0.25.0 /
// v0.26.1 whole-box test): a pin whose 48px box touches any chrome
// rect is not rendered at all. The geometry is read off the live DOM
// through the diagnostic hook MapView sets every render — the demo
// never hardcodes where the chrome is.
const getChrome = () =>
  page.evaluate(
    () =>
      (window).__vicewireChromeGeometry ?? null,
  );
function rectsOverlap(a, b) {
  return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
}
function chromeReason(point, geometry) {
  const box = {
    left: point.x - 24,
    right: point.x + 24,
    top: point.y - 24,
    bottom: point.y + 24,
  };
  if (box.top < geometry.topBand) return 'under chrome (top band)';
  if (box.left < 24 || box.right > geometry.width - 24) return 'under chrome (screen edge)';
  // v0.34.4: the single top Filters button is a corner rect, not a
  // band — markerBoxHidden hides pins by overlap with it, same as
  // the edge stack. Without this, a pin under the button reads as
  // genuinely missing: Crust Fund - Downtown projects to (80.9,71.9)
  // at the high-street framing, its box overlapping the button
  // (12-162 x 12-60); on base the old 210px top band caught it.
  if (geometry.filterButton && rectsOverlap(box, geometry.filterButton))
    return 'under chrome (top button)';
  if (geometry.edgeStack && rectsOverlap(box, geometry.edgeStack)) return 'under chrome (edge stack)';
  if (geometry.zoomControls && rectsOverlap(box, geometry.zoomControls)) return 'under chrome (zoom controls)';
  const bottomLimit = Math.min(
    geometry.attributionTop ?? Number.POSITIVE_INFINITY,
    geometry.height - 40,
  );
  if (box.bottom > bottomLimit) return 'under chrome (bottom strip)';
  return null;
}
// Every missing pin must be accounted for, not hand-waved: its
// projected spot is either outside the canvas, under the chrome
// clamp above, or within 40px of a rendered marker (clustered /
// overlapped — the two arcade cabinets share one spot, so one
// cluster is the correct rendering). A pin in the open band with
// no neighbour is genuinely missing and fails the run.
function classifyMissing(pin, proj, markers, geometry) {
  const p = project(proj, pin.position.x, pin.position.y);
  if (p.x < 0 || p.x > proj.w || p.y < 0 || p.y > proj.h) return { p, bucket: 'outside viewport' };
  if (geometry) {
    const reason = chromeReason(p, geometry);
    if (reason) return { p, bucket: reason };
  }
  const near = markers.some((m) => Math.hypot(m.x - p.x, m.y - p.y) <= 40);
  if (near) return { p, bucket: 'clustered/overlapped' };
  return { p, bucket: 'GENUINELY MISSING' };
}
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
// The camera does NOT move by writing localStorage and reloading —
// the app loads its default view and its debounced save overwrites
// the write. Move it the way the v0.33.3 probe does: deep-link to a
// pin (the app pans to it), then the edge zoom buttons.
async function deepLink(id) {
  await page.goto(`${base}?place=${encodeURIComponent(id)}`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.place-sheet', { timeout: 15000 });
  await page.waitForTimeout(1200);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(600);
}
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
async function waitForCamera(x, y, timeoutMs = 15000) {
  const start = Date.now();
  for (;;) {
    const cam = await savedCamera();
    if (cam && Math.hypot(cam.center.x - x, cam.center.y - y) <= 60) return cam;
    if (Date.now() - start > timeoutMs) return cam;
    await page.waitForTimeout(300);
  }
}
// v0.33.9: the "Stores" chip is gone. The drawer has one row per
// shop kind; turning on the 19 kinds the chip used to turn on
// (shops-food, shops-vehicles, shops-weapons, shops-style,
// shops-pawn + lootable) is the same layer set. The 3 arcade kinds
// (Arcades, Pool tables, Mini golf — activities-arcade) are left off,
// as the chip never turned that layer on.
const STORE_KIND_LABELS = [
  'Clothes shops', 'Hair salons', 'Shoe shops', 'Tattoo parlours',
  'Restaurants', 'Street food', 'Bars', 'Nightclubs',
  'Convenience stores', 'Liquor stores', 'Electronics', 'Comics',
  'Gas stations', 'Mod shops', "Pay 'n' Spray", 'Car washes',
  'Vehicle rentals', 'Pawn shops',
];
async function turnStoresOn() {
  await page.locator('.map-filters-button').click();
  await page.waitForTimeout(500);
  await page.locator('.filter-drawer-actions button', { hasText: 'All off' }).click();
  await page.waitForTimeout(400);
  for (const label of STORE_KIND_LABELS) {
    await page.locator('section[aria-label="Shops"] .kind-row', { hasText: label }).first().click();
    await page.waitForTimeout(300);
  }
  await page.locator('.map-filter-drawer [aria-label="Close map filters"]').click();
  await page.waitForTimeout(400);
  // Markers settle after the layer change, like the old 2500ms wait.
  await page.waitForTimeout(1500);
}
// Match a pin by POSITION + colour, not by label: generic titles
// ("Bar", "Cafe") are shared by dozens of pins. A marker is consumed
// once it matches, so two pins on one spot (Bang For Your Buck +
// Street Trash 3 share a cabinet spot) cannot both claim it.
function findPin(markers, proj, pin, used) {
  const style = KIND_STYLE[pin.kind];
  if (!style) return null;
  const p = project(proj, pin.position.x, pin.position.y);
  for (let i = 0; i < markers.length; i++) {
    if (used.has(i)) continue;
    const m = markers[i];
    if (
      m.color === style.color &&
      !m.isCluster &&
      Math.hypot(m.x - p.x, m.y - p.y) <= 30
    ) {
      used.add(i);
      return m;
    }
  }
  return null;
}
const shot = (name) => page.screenshot({ path: `${OUT}v0335-${name}.png` });

// ---- clean launch -------------------------------------------------------
await page.goto(base, { waitUntil: 'domcontentloaded' });
await page.locator('.leaflet-tile-loaded').first().waitFor({ timeout: 30000 });
await page.waitForTimeout(2000);
const clean = await readMarkers();
check('clean launch: 0 markers, layers off', clean.length === 0, `total=${clean.length}`);
const tiles0 = await page.evaluate(() => {
  const imgs = [...document.querySelectorAll('.leaflet-tile-pane img')];
  const graded = imgs.filter((img) => (img.getAttribute('src') ?? '').includes('tiles/graded'));
  return { total: imgs.length, graded: graded.length, loaded: graded.filter((img) => img.naturalWidth > 0).length };
});
check('clean launch: real graded day tiles load', tiles0.loaded > 0, `${tiles0.loaded}/${tiles0.graded} graded loaded`);

// ---- (a) high street: Vice Beach strip, street zoom --------------------
await deepLink('shop:fbrito-street-food-062'); // Cup & Squeeze (-304, 102.4)
await setZoom(0.5);
await turnStoresOn();
await waitForCamera(-304, 102.4);
await page.waitForTimeout(1200);
const projB = await getProjection();
const markersB = await readMarkers();
console.log(`high street: ${markersB.length} markers in view, ${HIGH_STREET.length} shop pins in the window`);
const usedB = new Set();
const foundB = HIGH_STREET.map((pin) => ({ pin, found: findPin(markersB, projB, pin, usedB) }));
const renderedB = foundB.filter((f) => f.found);
console.log(`high street rendered: ${renderedB.length}/${HIGH_STREET.length}`);
const chromeB = await getChrome();
const unaccounted = [];
for (const f of foundB.filter((f) => !f.found)) {
  const { p, bucket } = classifyMissing(f.pin, projB, markersB, chromeB);
  console.log(`  missing ${f.pin.title}: projected (${p.x}, ${p.y}) — ${bucket}`);
  if (bucket === 'GENUINELY MISSING') unaccounted.push(f.pin.title);
}
check('high street: every unrendered pin is accounted for (chrome / cluster / outside)', unaccounted.length === 0, unaccounted.join(', '));
// Kinds must read apart: at least one of each window kind renders
// with its own colour. ('bar' has one pin here and 'arcade' has two
// on one spot — both are proven by the deep-link checks in (a2),
// where the selected pin always renders — so they are skipped here.)
const kindsB = [...new Set(HIGH_STREET.map((p) => p.kind))].filter(
  (kind) => kind !== 'bar' && kind !== 'arcade',
);
for (const kind of kindsB) {
  const n = renderedB.filter((f) => f.pin.kind === kind).length;
  check(`high street: ${kind} renders in its own colour`, n > 0, `${n} of ${HIGH_STREET.filter((p) => p.kind === kind).length} ${kind} pins`);
}
// No two rendered kinds share a colour.
const renderedColours = new Map();
for (const f of renderedB) renderedColours.set(KIND_STYLE[f.pin.kind].color, f.pin.kind);
check('high street: no colour shared between kinds', renderedColours.size === new Set(renderedB.map((f) => f.pin.kind)).size, `${renderedColours.size} colours for ${new Set(renderedB.map((f) => f.pin.kind)).size} kinds`);
check('high street: most window pins render as individual pins', renderedB.length >= 20, `${renderedB.length}/32`);
await shot('a-high-street');

// ---- (a2) the two kinds the window hides: bar + arcade, by deep-link --
// The window's one bar pin sits under the top cluster and the two
// arcade cabinets share one spot (one cluster is the correct render),
// so neither can prove itself in the window. A deep-link makes the
// pin selected — selected pins rank first in the cap and are exempt
// from the chrome clamp — so each renders in its own colour.
async function deepLinkRenders(id, kind, label) {
  await deepLink(id);
  await page.waitForTimeout(1200);
  const proj = await getProjection();
  const markers = await readMarkers();
  const style = KIND_STYLE[kind];
  // The selected pin sits at the camera centre = the canvas centre.
  const cx = proj.left + proj.w / 2;
  const cy = proj.top + proj.h / 2;
  const mine = markers.find(
    (m) => m.color === style.color && Math.hypot(m.x - cx, m.y - cy) <= 60,
  );
  check(`deep-link: ${label} renders in its own colour (${style.color})`, Boolean(mine), mine ? `at (${mine.x}, ${mine.y}), glyph ${mine.glyph}` : `${markers.length} markers, none ${style.color} near centre`);
  await shot(`a2-${label}`);
}
await deepLinkRenders('shop:fbrito-bar-104', 'bar', 'bar');
await deepLinkRenders('shop:fbrito-arcade-019', 'arcade', 'arcade');

// ---- (b) Rialto: his framing, then the ring around it ------------------
await deepLink('card:fbrito-card-vice-city-manatees-015'); // Anthony Ross — the v0.33.1 framing
await setZoom(-0.5);
await turnStoresOn(); // chip state does not survive the deep-link goto
await waitForCamera(512, 1155);
await page.waitForTimeout(1200);
const projC = await getProjection();
const markersC = await readMarkers();
const onIslands = markersC.filter((m) => {
  // A marker is "on the islands" when its projected game position
  // falls inside the GTADB member bbox.
  const gx = projC.cx + (m.x - projC.left - projC.w / 2) / projC.scale;
  const gy = projC.cy - (m.y - projC.top - projC.h / 2) / projC.scale;
  return gx >= -106.5 && gx <= 1225.8 && gy >= 1020.7 && gy <= 1470.5;
});
const shopColours = new Set(Object.values(KIND_STYLE).map((s) => s.color));
const shopOnIslands = onIslands.filter((m) => shopColours.has(m.color) && !m.isCluster);
check('rialto framing: 0 shop pins on the islands (honest zero)', shopOnIslands.length === 0, `${shopOnIslands.length} shop-coloured markers on the islands; ${onIslands.length} markers total in the bbox`);
await shot('b1-rialto-framing');
// Zoom out one step: the mainland ring around the islands.
await setZoom(-1.5);
await waitForCamera(512, 1155);
await page.waitForTimeout(1200);
const projC2 = await getProjection();
const markersC2 = await readMarkers();
const inFrame2 = NEAR_RIALTO.filter((pin) => {
  const p = project(projC2, pin.position.x, pin.position.y);
  return p.x >= -20 && p.x <= 410 && p.y >= -20 && p.y <= 791;
});
const usedC2 = new Set();
const renderedC2 = inFrame2.filter((pin) => findPin(markersC2, projC2, pin, usedC2));
console.log(`rialto ring at -1.5: ${markersC2.length} markers in view, ${inFrame2.length} near-Rialto pins in frame, ${renderedC2.length} rendered`);
const chromeC2 = await getChrome();
const unaccountedC2 = [];
for (const pin of inFrame2) {
  const f = findPin(markersC2, projC2, pin, new Set());
  if (f) {
    console.log(`  rendered: ${pin.title} (${pin.kind}) at (${pin.position.x}, ${pin.position.y})`);
  } else {
    const { p, bucket } = classifyMissing(pin, projC2, markersC2, chromeC2);
    console.log(`  MISSING: ${pin.title} (${pin.kind}) at (${pin.position.x}, ${pin.position.y}) — projected (${p.x}, ${p.y}) — ${bucket}`);
    if (bucket === 'GENUINELY MISSING') unaccountedC2.push(pin.title);
  }
}
check('rialto ring: every unrendered pin is accounted for (chrome / cluster / outside)', unaccountedC2.length === 0, unaccountedC2.join(', '));
check('rialto ring: the mainland shops around the islands render', renderedC2.length >= 5, `${renderedC2.length}/${inFrame2.length} in frame`);
await shot('b2-rialto-ring');

// ---- (c) pawn sheet: provenance, never "verified" ----------------------
await page.goto(`${base}?place=${encodeURIComponent('shop:fbrito-fence-002')}`, { waitUntil: 'domcontentloaded' });
await page.waitForSelector('.place-sheet', { timeout: 15000 });
await page.waitForTimeout(1200);
const sheetText = await page.locator('body').innerText();
check('pawn sheet: La Perle Pawn Shop opens', /la perle pawn shop/i.test(sheetText), '');
check('pawn sheet: labels the opportunity "Pawn shop"', /Pawn shop/.test(sheetText), '');
check('pawn sheet: shows the approximate-placement label', sheetText.includes('Community placement · approximate'), 'evidence label present');
check('pawn sheet: never claims a verified position', !sheetText.includes('verified GTADB position') && !sheetText.includes('Verified position'), '');
const links = await page.locator('a[href*="fbritoferreira"]').evaluateAll((els) => els.map((el) => el.getAttribute('href')));
check('pawn sheet: links the fbrito record', links.some((h) => h?.includes('fbritoferreira.github.io/gta6')), JSON.stringify(links));
await shot('c-pawn-sheet');
await page.getByRole('button', { name: /Close place details/i }).click().catch(() => {});
await page.waitForTimeout(800);

// ---- (d) Ask, keyless finder: "where is a pawn shop?" ------------------
await page.getByRole('button', { name: 'Ask', exact: true }).click();
await page.waitForSelector('.ask-panel', { timeout: 10000 });
const before = await page.locator('.ask-message.is-assistant').count();
await page.getByPlaceholder('Ask about the map').fill('where is a pawn shop?');
await page.getByRole('button', { name: 'Send' }).click();
await page.waitForFunction(
  (count) => document.querySelectorAll('.ask-message.is-assistant').length > count,
  before,
  { timeout: 20000 },
);
await page.waitForTimeout(600);
const askText = (await page.locator('.ask-message.is-assistant').last().locator('.ask-summary').textContent()) ?? '';
const askCards = await page.locator('.ask-message.is-assistant').last().locator(':scope > ul.ask-cards .ask-card').count();
console.log(`ask pawn: ${askCards} cards — "${askText.slice(0, 160)}"`);
check('ask pawn: answer is short, not a text wall', askText.length < 400, `${askText.length} chars`);
check('ask pawn: answer lists pawn shops', askCards > 0, `${askCards} cards`);
check('ask pawn: answer names no other shop kind', !/restaurant|gas station|clothes|bar\b/i.test(askText), askText.slice(0, 120));
await page.screenshot({ path: `${OUT}v0335-d-ask-pawn.png` });
await page.getByRole('button', { name: 'Close Ask Nylah' }).click();
await page.waitForTimeout(1200);
await page.waitForSelector('.ask-highlight-chip', { timeout: 10000 });
const chipText = (await page.locator('.ask-highlight-chip').textContent()) ?? '';
console.log(`ask pawn chip: "${chipText.trim()}"`);
check('ask pawn: highlight chip shows the pawn shops', /pawn/i.test(chipText), chipText.trim());
await shot('d2-ask-pawn-map');

check('no failed requests / page errors during the demo', failedRequests.length === 0 && consoleErrors.length === 0, JSON.stringify([...failedRequests, ...consoleErrors].slice(0, 5)));
const passed = results.filter((r) => r.pass).length;
const failed = results.filter((r) => !r.pass);
console.log(`\n${passed} passed, ${failed.length} failed`);
await browser.close();
server.close();
if (failed.length) {
  console.log('FAILED:', failed.map((f) => f.name).join(' | '));
  process.exit(1);
}
