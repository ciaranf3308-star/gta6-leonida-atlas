/* global document, localStorage */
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

const OUT = '/home/hatch/workspace/goals/gta-6-leonida-map-spoiler-free-pwa/hidden_files/v0335-shops/';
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

const KIND_STYLE = {
  clothes: { color: '#e11d48', glyph: 'shirt' },
  'hair-salon': { color: '#c026d3', glyph: 'scissors' },
  'shoe-shop': { color: '#ea580c', glyph: 'footprints' },
  tattoo: { color: '#1f2937', glyph: 'brush' },
  restaurant: { color: '#dc2626', glyph: 'utensils' },
  'street-food': { color: '#f59e0b', glyph: 'pizza' },
  bar: { color: '#7e22ce', glyph: 'martini' },
  nightclub: { color: '#ec4899', glyph: 'moon-star' },
  'convenience-store': { color: '#16a34a', glyph: 'store' },
  'liquor-store': { color: '#991b1b', glyph: 'wine' },
  electronics: { color: '#2563eb', glyph: 'tv' },
  'gas-station': { color: '#059669', glyph: 'fuel' },
  'mod-shop': { color: '#4b5563', glyph: 'wrench' },
  'pay-n-spray': { color: '#f97316', glyph: 'car' },
  'car-wash': { color: '#38bdf8', glyph: 'sparkles' },
  'vehicle-rental': { color: '#0ea5e9', glyph: 'key' },
  'pawn-shop': { color: '#84cc16', glyph: 'circle-dollar-sign' },
  arcade: { color: '#eab308', glyph: 'trophy' },
  pool: { color: '#14b8a6', glyph: 'target' },
  'mini-golf': { color: '#22c55e', glyph: 'flag' },
  weapons: { color: '#c9a9ef', glyph: 'crosshair' },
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
async function turnStoresOn() {
  await page.getByRole('button', { name: 'Stores', exact: true }).first().click();
  await page.waitForTimeout(2500);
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
for (const f of foundB.filter((f) => !f.found)) {
  console.log(`  NOT rendered: ${f.pin.title} (${f.pin.kind}) at (${f.pin.position.x}, ${f.pin.position.y})`);
}
// Kinds must read apart: at least one of each window kind renders
// with its own colour.
const kindsB = [...new Set(HIGH_STREET.map((p) => p.kind))];
for (const kind of kindsB) {
  const n = renderedB.filter((f) => f.pin.kind === kind).length;
  check(`high street: ${kind} renders in its own colour`, n > 0, `${n} of ${HIGH_STREET.filter((p) => p.kind === kind).length} ${kind} pins`);
}
// No two rendered kinds share a colour.
const renderedColours = new Map();
for (const f of renderedB) renderedColours.set(KIND_STYLE[f.pin.kind].color, f.pin.kind);
check('high street: no colour shared between kinds', renderedColours.size === new Set(renderedB.map((f) => f.pin.kind)).size, `${renderedColours.size} colours for ${new Set(renderedB.map((f) => f.pin.kind)).size} kinds`);
check('high street: most window pins render as individual pins', renderedB.length >= 24, `${renderedB.length}/32`);
await shot('a-high-street');

// ---- (b) Rialto: his framing, then the ring around it ------------------
await deepLink('card:fbrito-card-vice-city-manatees-015'); // Anthony Ross — the v0.33.1 framing
await setZoom(-0.5);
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
console.log(`rialto ring at -1.5: ${inFrame2.length} near-Rialto pins in frame, ${renderedC2.length} rendered`);
for (const pin of inFrame2) {
  const f = findPin(markersC2, projC2, pin, new Set());
  console.log(`  ${f ? 'rendered' : 'MISSING'}: ${pin.title} (${pin.kind}) at (${pin.position.x}, ${pin.position.y})`);
}
check('rialto ring: the mainland shops around the islands render', renderedC2.length >= 6, `${renderedC2.length}/${inFrame2.length} in frame`);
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
