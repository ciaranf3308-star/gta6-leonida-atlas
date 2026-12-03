// v0.34.4 top chrome probe (390px, DPR 2). The user's call
// (2026-12-03): three bars at the top was two too many — the search
// bar duplicated Ask, and the area pill was a dead label. The whole
// top chrome is now ONE button that slides the left drawer out.
//
//   (a) top chrome: one Filters button (48px, top-left), no hero,
//       no search pill, no area bar — and the right-side controls
//       (edge stack, zoom) + bottom nav are untouched;
//   (b) the button opens the drawer (42 kinds, search, All on/off,
//       kill switch) and the active-count badge still reads;
//   (c) the drawer Areas row opens the existing area search and
//       jumping to Kelly County works end to end;
//   (d) street zoom: Rialto Islands, framed on the islands — the
//       Areas row proves the page opens, then Find's area filter
//       isolates Rialto (page off) and 2 zoom-ins land ~0, the
//       framing his screenshot was taken at. (Closing the area page
//       exits the isolation, so zooming after the close frames the
//       island centre — the old shot showed the airport instead.)
//   (e) keyless Ask finder still lists matching places (the search
//       bar is gone; Ask is the finder now — no key seeded).
//
// Screenshots land in hidden_files/v0344-demos/ — LOOK at them:
// the after shots must read as a clean map with one button, not a
// header sitting on it. Compare against the before shot
// (v0344-demos/before-top.png, from the area-repro probe).
//
// Usage: node scripts/check-v0344-top-chrome.mjs [port] [outPrefix]
// Serves this tree's dist/ on the port (base-stripping server).
/* global document, localStorage */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync, mkdirSync } from 'node:fs';
import { extname, join } from 'node:path';
import { probeOut } from './probe-out.mjs';

const PORT = Number(process.argv[2] ?? 4361);
const OUT_PREFIX = process.argv[3] ?? 'v0344';
const OUT = probeOut('v0344-demos');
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

const browser = await chromium.launch({ args: ['--disable-dev-shm-usage'] });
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
  // ERR_ABORTED on a tile URL is the map cancelling the load on a
  // camera move, not a failure (same exclusion as v0339/v0334).
  const err = req.failure()?.errorText ?? '';
  if (err === 'net::ERR_ABORTED' && req.url().includes('tiles/graded')) return;
  failedRequests.push(`${req.url()} ${err}`);
});

const shot = (name) => page.screenshot({ path: `${OUT}${OUT_PREFIX}-${name}.png` });
const topButton = () => page.getByRole('button', { name: /Open map filters/ });
const drawerOpen = () =>
  page.evaluate(() => !!document.querySelector('.map-filter-drawer.is-open'));
const topBadge = () =>
  page.evaluate(() => document.querySelector('.map-filters-count')?.textContent ?? null);

async function openDrawerViaTopButton() {
  await topButton().click();
  await page.waitForTimeout(500);
  await page.getByRole('dialog', { name: 'Map filters' }).waitFor({ state: 'visible', timeout: 10000 });
}
async function closeDrawer() {
  await page.getByRole('button', { name: 'Close map filters', exact: true }).click();
  await page.waitForTimeout(500);
}
async function openAreasRow() {
  await openDrawerViaTopButton();
  await page.locator('.drawer-areas-row').click();
  await page.waitForTimeout(600);
}
async function pickArea(query, matchText) {
  await page.getByLabel('Search areas', { exact: true }).fill(query);
  await page.waitForTimeout(600);
  const row = page.locator('.area-search-results button', { hasText: matchText }).first();
  await row.waitFor({ state: 'visible', timeout: 10000 });
  await row.click();
  await page.waitForTimeout(1500);
}

try {
  // ---- (a) the top chrome is one button ------------------------------
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForSelector('.leaflet-tile-loaded[src*="tiles/"]', { timeout: 20000 });
  await page.waitForTimeout(1500);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  check('top chrome: exactly one Filters button', (await page.locator('.map-filters-button').count()) === 1);
  check('top chrome: button is visible', await topButton().isVisible());
  const buttonBox = await page.locator('.map-filters-button').boundingBox();
  check(
    'top chrome: button is 48px minimum, top-left',
    !!buttonBox && buttonBox.height >= 48 && Math.abs(buttonBox.x - 12) <= 1 && Math.abs(buttonBox.y - 12) <= 1,
    buttonBox ? `${Math.round(buttonBox.width)}x${Math.round(buttonBox.height)} @ ${Math.round(buttonBox.x)},${Math.round(buttonBox.y)}` : 'no box',
  );
  check('top chrome: button keeps the Filters label', ((await topButton().textContent()) ?? '').includes('Filters'));
  check('top chrome: no hero', (await page.locator('.map-hero').count()) === 0);
  check('top chrome: no hero banner', (await page.locator('.map-hero-banner').count()) === 0);
  check('top chrome: no search pill', (await page.locator('.map-search-pill').count()) === 0);
  check('top chrome: no area selector bar', (await page.locator('.area-selector').count()) === 0);
  check('top chrome: no area search button', (await page.locator('.area-search-button').count()) === 0);
  check('top chrome: clean launch, no badge', (await topBadge()) === null);
  // Right-side controls + bottom nav untouched.
  check('right side: edge stack visible (2 buttons)', (await page.locator('.atlas-edge-stack').isVisible()) && (await page.locator('.atlas-edge-stack button').count()) === 2);
  check('right side: zoom pill visible', await page.locator('.atlas-edge-zoom').isVisible());
  check('bottom nav: Map / Collections / Ask', (await page.locator('.bottom-nav button').count()) === 3);
  const geo = await page.evaluate(() => {
    const rect = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { top: Math.round(r.top), bottom: Math.round(r.bottom) };
    };
    return { button: rect('.map-filters-button'), edge: rect('.atlas-edge-stack') };
  });
  check(
    'geometry: edge stack sits below the top button, not on it',
    !!geo.button && !!geo.edge && geo.edge.top >= geo.button.bottom,
    `button bottom=${geo.button?.bottom} edge top=${geo.edge?.top}`,
  );
  await shot('01-clean-top');

  // ---- (b) the button opens the drawer, badge still reads ------------
  await openDrawerViaTopButton();
  check('drawer opens from the top button', await drawerOpen());
  const rows = await page
    .locator(
      'section[aria-label="Collectibles"] .kind-row:visible, ' +
        'section[aria-label="Shops"] .kind-row:visible, ' +
        'section[aria-label="Places & activities"] .kind-row:visible',
    )
    .count();
  check('drawer lists all 42 kinds', rows === 42, `rows=${rows}`);
  await shot('02-drawer-open');
  await page.locator('.kind-row', { hasText: 'Basketball hoops' }).first().click();
  await page.waitForTimeout(400);
  check('badge reads 1 after toggling a kind', (await topBadge()) === '1', `badge=${await topBadge()}`);
  await closeDrawer();
  check('drawer closes again', !(await drawerOpen()));
  // Back to all-off so the later shots are a clean map.
  await openDrawerViaTopButton();
  await page.locator('.filter-drawer-actions button', { hasText: 'All off' }).click();
  await page.waitForTimeout(400);
  await closeDrawer();

  // ---- (c) the drawer Areas row jumps to an area ----------------------
  await openAreasRow();
  check('Areas row opens the area search', await page.locator('.area-search-panel').isVisible());
  await shot('03-areas-search');
  await pickArea('Kelly', 'Kelly County');
  const areaPage = page.locator('.area-page');
  check('area page opens for Kelly County', await areaPage.isVisible());
  check('area page names Kelly County', ((await areaPage.textContent()) ?? '').includes('Kelly County'));
  // v0.34.4: the county title hides while the area page is open —
  // the page already names the county (breadcrumb + heading), and
  // the bottom-anchored page's top (90px) would slice the 72px
  // title, leaving a clipped sliver. No title element at all here.
  check(
    'county title hidden under the area page (page names the county)',
    (await page.locator('.county-map-title').count()) === 0,
    `title count=${await page.locator('.county-map-title').count()}`,
  );
  await shot('04-kelly-area');
  await page.getByRole('button', { name: 'Close area page — show all of Leonida' }).click();
  await page.waitForTimeout(1200);
  // Isolation WITHOUT the area page: Find's county filter isolates
  // directly (Sidebar chooseCounty) and never opens the page — the
  // title names the isolated county at 72px, below the button. (The
  // map geo label is not this path: it calls selectArea, which
  // opens the area page, so the title stays hidden there.)
  await page.keyboard.press('/');
  await page.waitForTimeout(800);
  await page.getByLabel('Isolate one county').selectOption('kelly');
  await page.waitForTimeout(800);
  // Escape does NOT close Find (it only deselects) — Find closes
  // with its own Close panel button.
  await page.getByRole('button', { name: 'Close panel' }).click();
  await page.waitForTimeout(1500);
  const titleBox = await page.locator('.county-map-title').boundingBox().catch(() => null);
  check(
    'county title sits below the top button (isolation, no page)',
    !!titleBox && titleBox.y >= 72,
    titleBox ? `title top=${Math.round(titleBox.y)}` : 'no title',
  );
  await shot('04b-kelly-isolated');
  // Back to all of Leonida for the street-zoom flow.
  await page.keyboard.press('/');
  await page.waitForTimeout(800);
  await page.getByLabel('Isolate one county').selectOption('');
  await page.waitForTimeout(800);
  await page.getByRole('button', { name: 'Close panel' }).click();
  await page.waitForTimeout(1200);

  // ---- (d) street zoom: Rialto Islands, framed on the islands -------
  // The Areas-row jump proves the page opens; but closing the page
  // exits the isolation (back to the full island), so zooming in
  // after the close frames the ISLAND centre, not Rialto — the old
  // shot showed the airport instead. The true Rialto framing comes
  // from Find's area filter (chooseArea): isolation on, page off,
  // camera fits the Rialto member bbox — then zoom in from there.
  await openAreasRow();
  await pickArea('Rialto', 'Rialto Islands');
  check('area page opens for Rialto Islands', await page.locator('.area-page').isVisible());
  await page.getByRole('button', { name: 'Close area page — show all of Leonida' }).click();
  await page.waitForTimeout(1200);
  await page.keyboard.press('/');
  await page.waitForTimeout(800);
  await page.getByLabel('Isolate one town, city or area').selectOption('Rialto Islands');
  await page.waitForTimeout(800);
  await page.getByRole('button', { name: 'Close panel' }).click();
  await page.waitForTimeout(1500);
  // Street zoom: 2 zoom-ins from the Rialto fit (~-2) lands ~0, the
  // framing his screenshot was taken at.
  for (let i = 0; i < 2; i++) {
    await page.locator('.atlas-edge-zoom button[aria-label="Zoom in"]').click();
    await page.waitForTimeout(700);
  }
  const rialtoCam = await page.evaluate(() => {
    try {
      return JSON.parse(localStorage.getItem('leonida-map-camera-v1') ?? 'null');
    } catch {
      return null;
    }
  });
  check(
    'street zoom frames Rialto Islands (camera inside the member bbox)',
    !!rialtoCam &&
      rialtoCam.center.x >= -106 && rialtoCam.center.x <= 1226 &&
      rialtoCam.center.y >= 1021 && rialtoCam.center.y <= 1487,
    rialtoCam ? `cam=${JSON.stringify(rialtoCam.center)} z${rialtoCam.zoom}` : 'no camera',
  );
  await shot('05-rialto-street');
  // Back to all of Leonida for the Ask flow.
  await page.keyboard.press('/');
  await page.waitForTimeout(800);
  await page.getByLabel('Isolate one town, city or area').selectOption('');
  await page.waitForTimeout(800);
  await page.getByRole('button', { name: 'Close panel' }).click();
  await page.waitForTimeout(1200);

  // ---- (e) keyless Ask finder still lists matching places ------------
  await page.getByRole('button', { name: 'Ask', exact: true }).click();
  await page.waitForSelector('.ask-panel', { timeout: 10000 });
  const before = await page.locator('.ask-message.is-assistant').count();
  await page.getByPlaceholder('Ask about the map').fill('Show me the Delights Dancers set');
  await page.getByRole('button', { name: 'Send' }).click();
  await page.waitForFunction(
    (count) => document.querySelectorAll('.ask-message.is-assistant').length > count,
    before,
    { timeout: 20000 },
  );
  await page.waitForTimeout(600);
  const cards = await page.locator('.ask-message.is-assistant').last().locator(':scope > ul.ask-cards .ask-card').count();
  const verdict = (await page.locator('.ask-message.is-assistant').last().locator('.ask-summary').textContent()) ?? '';
  check('keyless Ask finder: Delights set lists all 18 cards', cards === 18, `${cards} cards`);
  check('keyless Ask finder: reply is short, not a text wall', verdict.length < 400, `${verdict.length} chars`);
  await shot('06-ask-finder');
  await page.getByRole('button', { name: 'Close Ask Nylah' }).click();
  await page.waitForTimeout(800);
} finally {
  await browser.close();
  server.close();
}

const failed = results.filter((r) => !r.ok);
if (consoleErrors.length > 0) {
  console.error('page errors:', consoleErrors);
  process.exit(1);
}
if (failedRequests.length > 0) {
  console.error('failed requests:', failedRequests);
  process.exit(1);
}
if (failed.length > 0) {
  console.error(`v0344 probe: ${failed.length} failure(s)`);
  process.exit(1);
}
console.log(`v0344 probe: all ${results.length} checks passed`);
