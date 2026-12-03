// v0.33.9 filters — the left slide-out drawer, probed end to end.
// One filter per distinct kind (42), wired into visibility.ts:
//   open/close, search, toggle hoops -> only hoops show, clothes,
//   shoes, collectable cars, the kill switch, persistence across a
//   reload (recorded in the saved view, NOT re-applied — the
//   clean-launch rule still opens the map empty), first launch all
//   off, the edge-stack button + its badge, and the phone chrome
//   geometry (v0.34.4: the hero is gone — the single top button is
//   the whole top chrome, and the edge stack sits below it).
//
// Usage: node scripts/check-v0339-filters.mjs [port] [outPrefix]
// Serves this tree's dist/ on the port (base-stripping server).
/* global document, localStorage */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync, mkdirSync } from 'node:fs';
import { extname, join } from 'node:path';
import { probeOut } from './probe-out.mjs';

const PORT = Number(process.argv[2] ?? 4360);
const OUT_PREFIX = process.argv[3] ?? 'v0339';
const OUT = probeOut('v0339-demos');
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

const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` — ${detail}` : ''}`);
};

// The sandbox renderer dies mid-run after several tile-heavy
// navigations ("Page crashed" during a screenshot) — the probe runs
// in two browser lifetimes, one per phase, instead of one.
let browser = await chromium.launch({ args: ['--disable-dev-shm-usage'] });
let context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
});
async function relaunchBrowser() {
  await browser.close();
  browser = await chromium.launch({ args: ['--disable-dev-shm-usage'] });
  context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
  });
}
const consoleErrors = [];
const failedRequests = [];
async function newPage() {
  const p = await context.newPage();
  p.on('pageerror', (err) => consoleErrors.push(String(err)));
  p.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  p.on('requestfailed', (req) => {
    const url = req.url();
    const err = req.failure()?.errorText ?? '';
    if (err === 'net::ERR_ABORTED' && url.includes('tiles/graded')) return;
    failedRequests.push(`${url} ${err}`);
  });
  return p;
}
let page = await newPage();

const readMarkers = () =>
  page.evaluate(() => {
    const markers = [...document.querySelectorAll('.atlas-map-marker')];
    return markers.map((m) => {
      const face = m.querySelector('.atlas-pin-face, .atlas-cluster-face');
      const svg = face?.querySelector('svg');
      const glyph = svg
        ? (svg.getAttribute('class') ?? '')
            .split(' ')
            .find((c) => c.startsWith('lucide-') && c !== 'lucide')
            ?.replace('lucide-', '') ?? 'none'
        : 'dot';
      return {
        glyph,
        isCluster: m.classList.contains('is-cluster'),
        isDot: face?.classList.contains('is-dot') ?? false,
        color: (face?.style.getPropertyValue('--pin-color') || '').toLowerCase(),
        label: m.getAttribute('aria-label') ?? '',
      };
    });
  });

const savedView = () =>
  page.evaluate(() => {
    try {
      return JSON.parse(localStorage.getItem('leonida-map-view-v1') ?? 'null');
    } catch {
      return null;
    }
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

const topBadge = () =>
  page.evaluate(() => document.querySelector('.map-filters-count')?.textContent ?? null);
const edgeBadge = () =>
  page.evaluate(() => document.querySelector('.atlas-edge-filter-count')?.textContent ?? null);
const drawerOpen = () =>
  page.evaluate(() => !!document.querySelector('.map-filter-drawer.is-open'));
const KIND_ROW_SCOPE =
  'section[aria-label="Collectibles"] .kind-row:visible, ' +
  'section[aria-label="Shops"] .kind-row:visible, ' +
  'section[aria-label="Places & activities"] .kind-row:visible';
const kindRowCount = () => page.locator(KIND_ROW_SCOPE).count();

async function openDrawerViaTopButton() {
  await page.locator('.map-filters-button').click();
  await page.waitForTimeout(500);
}
async function openDrawerViaEdge() {
  await page.locator('.atlas-edge-stack button[aria-label^="Map filters"]').click();
  await page.waitForTimeout(500);
}
async function closeDrawerViaScrim() {
  // The scrim spans the whole map but the drawer (left 320px) covers
  // its centre — tap the visible sliver on the right, like a thumb.
  await page.locator('.map-filter-scrim').click({ position: { x: 375, y: 400 } });
  await page.waitForTimeout(500);
}
async function toggleKind(label) {
  await page.locator('.kind-row', { hasText: label }).first().click();
  await page.waitForTimeout(400);
}
async function allOff() {
  await page.locator('.filter-drawer-actions button', { hasText: 'All off' }).click();
  await page.waitForTimeout(400);
}
async function searchKind(query) {
  await page.locator('.filter-drawer-search input').fill(query);
  await page.waitForTimeout(300);
}

const shot = (name) => page.screenshot({ path: `${OUT}${OUT_PREFIX}-${name}.png` });

// One representative pin per kind under test — a deep link centres the
// camera on it, THEN the kind is toggled (a reload would drop the
// in-memory filter, so the link always comes first).
const KINDS = {
  hoops: { place: 'collectible:fbrito-basketball-001', label: 'Basketball hoops', glyph: 'hoop', color: '#f28c28', shot: '04-hoops' },
  clothes: { place: 'shop:fbrito-clothing-005', label: 'Clothes shops', glyph: 'shirt', color: '#e11d48', shot: '05-clothes' },
  cars: { place: 'collectible:fbrito-vehicle-spawn-001', label: 'Collectable cars', glyph: 'car', color: '#e5484d', shot: '06-cars' },
  shoes: { place: 'shop:fbrito-footwear-001', label: 'Shoe shops', glyph: 'shoe', color: '#ea580c', shot: '07-shoes' },
};

async function checkKind(key) {
  const kind = KINDS[key];
  await page.goto(`${base}?place=${encodeURIComponent(kind.place)}`, { waitUntil: 'networkidle' });
  await page.waitForSelector('.place-sheet', { timeout: 15000 });
  await page.waitForTimeout(1200);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(600);
  await setZoom(-2.5);
  await page.waitForTimeout(1200);
  await openDrawerViaTopButton();
  await allOff();
  await toggleKind(kind.label);
  const badge = await topBadge();
  check(`${key}: badge reads 1 after toggling ${kind.label}`, badge === '1', `badge=${badge}`);
  await closeDrawerViaScrim();
  await page.waitForTimeout(1500);
  const markers = await readMarkers();
  const wrong = markers.filter(
    (m) => (m.isDot ? m.color !== kind.color : m.glyph !== kind.glyph),
  );
  check(
    `${key}: only ${kind.label} pins show`,
    markers.length > 0 && wrong.length === 0,
    `total=${markers.length} wrong=${wrong.length} ${wrong.slice(0, 3).map((m) => `${m.isDot ? `dot:${m.color}` : m.glyph}${m.isCluster ? '(cluster)' : ''}`).join(',')}`,
  );
  await shot(kind.shot);
  return markers.length;
}

try {
  // ---- 1. clean launch ---------------------------------------------------
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  const clean = await readMarkers();
  check('clean launch: 0 markers', clean.length === 0, `total=${clean.length}`);
  check('clean launch: no chips row', (await page.locator('.map-chips').count()) === 0);
  check('clean launch: Filters button present', (await page.locator('.map-filters-button').count()) === 1);
  check('clean launch: drawer closed, no badge', !(await drawerOpen()) && (await topBadge()) === null);
  const geo = await page.evaluate(() => {
    const rect = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { top: Math.round(r.top), bottom: Math.round(r.bottom) };
    };
    return {
      button: rect('.map-filters-button'),
      county: rect('.county-map-title'),
      edge: rect('.atlas-edge-stack'),
    };
  });
  check(
    'chrome geometry: edge stack sits below the top button, not on it',
    !!geo.button && !!geo.edge && geo.edge.top >= geo.button.bottom,
    `button bottom=${geo.button?.bottom} edge top=${geo.edge?.top} county top=${geo.county?.top}`,
  );
  await shot('01-clean');

  // ---- 2. open the drawer ------------------------------------------------
  await openDrawerViaTopButton();
  check('drawer opens from the top button', await drawerOpen());
  const rows = await kindRowCount();
  check('drawer lists all 42 kinds', rows === 42, `rows=${rows}`);
  const drawerText = await page.evaluate(
    () => document.querySelector('.map-filter-drawer')?.textContent ?? '',
  );
  for (const needle of ['Basketball hoops', 'Collectable cars', 'Clothes shops', 'Shoe shops', 'All on', 'All off', 'Turn everything off', 'Narrow it down']) {
    check(`drawer contains "${needle}"`, drawerText.includes(needle));
  }
  const searchPlaceholder = await page
    .locator('.filter-drawer-search input')
    .getAttribute('placeholder');
  check('drawer search placeholder reads "Find a kind"', (searchPlaceholder ?? '').includes('Find a kind'), `placeholder=${searchPlaceholder}`);
  check('drawer has no per-set Trading cards rows', !drawerText.includes('Trading cards'));
  await shot('02-drawer-open');

  // ---- 3. search ---------------------------------------------------------
  await searchKind('shoe');
  const shoeRows = await kindRowCount();
  check('search "shoe" narrows to the shoe shop', shoeRows === 1, `rows=${shoeRows}`);
  await searchKind('');
  check('clearing the search restores all 42 kinds', (await kindRowCount()) === 42);
  await shot('03-search-shoe');

  // ---- 4-7. one kind at a time -------------------------------------------
  await closeDrawerViaScrim();
  for (const key of ['hoops', 'clothes', 'cars', 'shoes']) {
    await checkKind(key);
  }

  // ---- 8. kill switch ----------------------------------------------------
  // Fresh browser for the second phase (a new renderer — the first
  // dies after several tile-heavy navigations) with its own setup:
  // turn hoops on, then kill it.
  await relaunchBrowser();
  page = await newPage();
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  await openDrawerViaTopButton();
  await toggleKind('Basketball hoops');
  check('kill-switch setup: hoops on before the kill', (await topBadge()) === '1', `badge=${await topBadge()}`);
  await page.locator('.filter-drawer-actions button', { hasText: 'Turn everything off' }).click();
  await page.waitForTimeout(1200);
  const killed = await readMarkers();
  check('kill switch: 0 markers', killed.length === 0, `total=${killed.length}`);
  check('kill switch: badge gone', (await topBadge()) === null && (await edgeBadge()) === null);
  const killedView = await savedView();
  check(
    'kill switch: saved view records everything off but my-markers',
    !!killedView &&
      killedView.visibleLayerIds.every((id) => id === 'my-markers') &&
      killedView.visibleKindIds === null,
    `layers=${JSON.stringify(killedView?.visibleLayerIds)} kinds=${JSON.stringify(killedView?.visibleKindIds)}`,
  );
  await shot('08-killed');

  // ---- 9. persistence: recorded, not re-applied ---------------------------
  // The drawer is still open from the kill switch — toggle straight away.
  await toggleKind('Basketball hoops');
  await page.waitForTimeout(600);
  const savedBefore = await savedView();
  check(
    'persistence: saved view records the hoops filter',
    !!savedBefore && Array.isArray(savedBefore.visibleKindIds) && savedBefore.visibleKindIds.includes('hoops'),
    `kinds=${JSON.stringify(savedBefore?.visibleKindIds)}`,
  );
  // Reload from a clean URL: the ?place= deep link from the shoes
  // check would otherwise re-reveal that shop on reload.
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  const afterReload = await readMarkers();
  check('persistence: reload opens clean (0 markers)', afterReload.length === 0, `total=${afterReload.length}`);
  check('persistence: drawer stays closed on reload', !(await drawerOpen()));
  const savedAfter = await savedView();
  check(
    'persistence: saved view still carries hoops after reload',
    !!savedAfter && Array.isArray(savedAfter.visibleKindIds) && savedAfter.visibleKindIds.includes('hoops'),
    `kinds=${JSON.stringify(savedAfter?.visibleKindIds)}`,
  );
  await shot('09-reloaded-clean');

  // ---- 10. edge-stack button + badge --------------------------------------
  await openDrawerViaEdge();
  check('edge-stack button opens the drawer', await drawerOpen());
  await searchKind('hoop');
  await toggleKind('Basketball hoops');
  const edge = await edgeBadge();
  const top = await topBadge();
  check('edge-stack badge reads 1 with hoops on', edge === '1', `edge=${edge} top=${top}`);
  await shot('10-edge-badge');
} finally {
  await browser.close();
  server.close();
}

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
if (consoleErrors.length) console.log(`console errors: ${consoleErrors.slice(0, 5).join(' | ')}`);
if (failedRequests.length) console.log(`failed requests: ${failedRequests.slice(0, 5).join(' | ')}`);
process.exit(failed.length || consoleErrors.length ? 1 : 0);
