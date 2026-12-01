// v0.32 rewrite (2026-11-30) of the v0.26.0 app-design walk (390px,
// DPR 2). The v0.26 walk asserted UI that v0.32 step 5 removed by
// design — no check below is weakened, each behaviour is either
// still present under its new UI or genuinely gone:
// - The first-open Vice City region sheet ("Pick what to see") is
//   gone: first launch is a clean map plus one dismissible hint
//   (exact text asserted in (a)), and the forced 'Welcome to
//   Leonida' onboarding dialog is gone with it — there is no Skip
//   to tap any more.
// - Layers is not a bottom sheet any more: the filter is the left
//   slide-out drawer (dialog 'Map filters', 42 kind rows in 3
//   sections, search, All on / All off, one-tap kill switch). The
//   9 Map Index groups and the Layers-sheet GTADB footer are gone
//   with the sheet; the credit now lives on About → Credits &
//   sources, asserted in (d).
// - The five .map-chip pills are gone (hero + search pill +
//   Filters button instead); the edge stack is now Map filters +
//   recenter (still 2 buttons, still hidden while a place sheet
//   is open — the CSS rule is unchanged).
// - "Set Route" is "Show on Map" now (no routing — §6.3); "Mark
//   as explored" was cut as a duplicate of the completion log —
//   the tag + favourite + note are the place-sheet state that
//   survives a reload, and the walk asserts those in (f).
// - There is no "Restore my last layers" offer any more: launch
//   is always clean, layers persist on their own, reveals are
//   in-memory only and do not survive a reload (asserted in (f)).
// Output goes under VICEWIRE_PROBE_OUT when set (CI artifact dir);
// otherwise the local hidden_files walk dir, as before.
// Served from dist/ on port 4331 like the v0.21/v0.23/v0.25 walks.
/* global document, getComputedStyle */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync, mkdirSync } from 'node:fs';
import { extname, join } from 'node:path';
import { probeOut } from './probe-out.mjs';

const OUT = probeOut('v026-walk');
mkdirSync(OUT, { recursive: true });
const DIST = new URL('../dist/', import.meta.url).pathname;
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
const BASE = 'http://localhost:4331/gta6-leonida-atlas/';
const server = http.createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://127.0.0.1:4331');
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
await new Promise((resolve) => server.listen(4331, resolve));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
const consoleErrors = [];
const failedRequests = [];
page.on('pageerror', (err) => consoleErrors.push(String(err)));
page.on('console', (msg) => {
  if (msg.type() === 'error') consoleErrors.push(msg.text());
});
page.on('requestfailed', (req) => failedRequests.push(`${req.url()} ${req.failure()?.errorText ?? ''}`));
page.on('response', (res) => {
  if (res.status() >= 400) failedRequests.push(`${res.url()} ${res.status()}`);
});

const failures = [];
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok || !detail ? '' : ` — ${detail}`}`);
  if (!ok) failures.push(name);
};
const shot = (name) => page.screenshot({ path: `${OUT}${name}.png` });
const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const markerCount = () =>
  page.evaluate(() => document.querySelectorAll('.atlas-map-marker').length);
const sidebar = page.getByRole('complementary', { name: 'Atlas panel' });

async function closeSheet() {
  const c = page.getByRole('button', { name: 'Close place details', exact: true });
  if (await c.isVisible()) {
    await c.click();
    await page.waitForTimeout(800);
  }
}

/** Open the Find search overlay (Map tab): the search pill when it
 * is on screen, `/` when it is not. Already open is a no-op. */
async function openFind() {
  if (await page.getByRole('searchbox', { name: 'Search places, opportunities and items' }).isVisible()) return;
  await closeSheet();
  const pill = page.locator('.map-search-pill');
  if (await pill.isVisible()) await pill.click();
  else await page.keyboard.press('/');
  await page.locator('#atlas-search').waitFor({ state: 'visible', timeout: 10000 });
}

/** Open the map-filter drawer (Map tab): the Filters button in the
 * hero. The drawer is a dialog labelled 'Map filters'. */
async function openDrawer() {
  await closeSheet();
  await page.getByRole('button', { name: /Open map filters/ }).first().click();
  await page.getByRole('dialog', { name: 'Map filters' }).waitFor({ state: 'visible', timeout: 10000 });
}

async function closeDrawer() {
  await page.getByRole('button', { name: 'Close map filters', exact: true }).click();
  await page.getByRole('dialog', { name: 'Map filters' }).waitFor({ state: 'hidden', timeout: 10000 });
}

function drawerRow(name) {
  return page
    .getByRole('dialog', { name: 'Map filters' })
    .getByRole('button', { name: new RegExp(`^${escapeRegExp(name)}`) });
}

await page.goto(BASE, { waitUntil: 'networkidle' });
await page.waitForSelector('.leaflet-tile-loaded[src*="tiles/"]', { timeout: 20000 });
await page.waitForTimeout(1500);

// (a) First open is a clean map — no sheet, no dialog, one hint.
check('no forced onboarding dialog on first launch', (await page.getByRole('dialog', { name: 'Welcome to Leonida' }).count()) === 0);
check('no Skip button on first launch', (await page.getByRole('button', { name: /Skip for now/ }).count()) === 0);
const hint = page.locator('.first-open-hint');
check('one dismissible first-open hint', await hint.isVisible());
check(
  'hint carries the exact first-open words',
  ((await hint.textContent()) ?? '').includes(
    'Everything is off — tap the map filter to show places, or ask Nylah',
  ),
);
await page.getByRole('button', { name: 'Dismiss hint' }).click();
await page.waitForTimeout(500);
check('hint dismisses', !(await hint.isVisible()));
check('first open is a clean map (no sheet)', (await page.locator('.place-sheet').count()) === 0);
check('no empty-map banner on first open', (await page.locator('.empty-map-prompt').count()) === 0);
check('zero pins on first open', (await markerCount()) === 0);
check('hero banner visible on first open', await page.locator('.map-hero-banner').isVisible());
check('search pill visible on first open', await page.locator('.map-search-pill').isVisible());
check('Filters button visible on first open', await page.getByRole('button', { name: /Open map filters/ }).isVisible());
await shot('a-first-open-clean');

// (b) The drawer turns a layer on and pins appear.
await openDrawer();
const interiorsRow = drawerRow('Interiors / Enterable');
check('drawer lists an Interiors / Enterable row', (await interiorsRow.count()) > 0);
if ((await interiorsRow.getAttribute('aria-pressed')) !== 'true') {
  await interiorsRow.click();
  await page.waitForTimeout(1200);
}
check('Interiors row reads on after toggling', (await interiorsRow.getAttribute('aria-pressed')) === 'true');
await closeDrawer();
await page.waitForTimeout(1200);
check('interiors pins appear after toggling', (await markerCount()) > 0);
check('no empty-map banner after toggling', (await page.locator('.empty-map-prompt').count()) === 0);
await shot('b-drawer-interiors');

// (c) Hero + edge stack + zoom + subtle clouds + no text labels.
check('hero banner still visible', await page.locator('.map-hero-banner').isVisible());
check('search pill still visible', await page.locator('.map-search-pill').isVisible());
const stackButtons = page.locator('.atlas-edge-stack button');
check('edge stack (filters + recenter) visible', (await page.locator('.atlas-edge-stack').isVisible()) && (await stackButtons.count()) === 2);
check(
  'edge stack buttons are Map filters + Show all of Leonida',
  (await page.getByRole('button', { name: /^Map filters/ }).count()) >= 1 &&
    (await page.getByRole('button', { name: 'Show all of Leonida', exact: true }).count()) === 1,
);
check('zoom pill visible', await page.locator('.atlas-edge-zoom').isVisible());
// v0.31.2: the map view carries no text labels any more — the
// "ViceWire map: the real in-game map, restyled" note and the
// GTADB attribution footer are both gone from the map (the user
// asked for a clean map). The credit lives on in the app: About
// → Credits & sources (checked in (d)).
check(
  'map view carries no text labels',
  (await page.locator('.atlas-map-attribution').count()) === 0 &&
    (await page.locator('.atlas-map-illustration-note').count()) === 0,
);
check('no horizontal overflow', await page.evaluate(() => document.documentElement.scrollWidth <= 390));
const clouds = await page.evaluate(() =>
  [...document.querySelectorAll('.atlas-clouds span')].map((el) => ({
    w: el.getBoundingClientRect().width,
    h: el.getBoundingClientRect().height,
    filter: getComputedStyle(el).filter,
    bg: getComputedStyle(el).backgroundImage,
  })),
);
check(
  'clouds are five subtle clusters (v0.25 strength, <=0.6 alpha, 5px blur)',
  clouds.length === 5 &&
    // ±1px tolerance on the boundaries: the spans' CSS sizes sit
    // exactly on 240/380/90/130, so a subpixel rect read (380.4,
    // 239.6) flips an exact comparison while the render is unchanged
    // — the check failed three runs in a row on the same in-range
    // values before this was widened (lead, v0.30.0).
    clouds.every((c) => c.w >= 239 && c.w <= 381 && c.h >= 89 && c.h <= 131 && c.filter === 'blur(5px)') &&
    clouds.every((c) => !/0\.[789]/.test(c.bg) && !/0\.9[0-9]/.test(c.bg)),
  JSON.stringify(clouds.map((c) => `${Math.round(c.w)}x${Math.round(c.h)} ${c.filter}`)),
);
await shot('c-hero-clouds');

// (d) The drawer is the filter now: 3 kind sections, search, bulk
// actions. The GTADB credit moved to About → Credits & sources.
await openDrawer();
const drawer = page.getByRole('dialog', { name: 'Map filters' });
check('drawer search box reads Find a filter', await drawer.getByRole('searchbox', { name: 'Find a filter' }).isVisible());
check(
  'drawer has All on / All off / Turn everything off',
  (await drawer.getByRole('button', { name: 'All on', exact: true }).count()) === 1 &&
    (await drawer.getByRole('button', { name: 'All off', exact: true }).count()) === 1 &&
    (await drawer.getByRole('button', { name: 'Turn everything off', exact: true }).count()) === 1,
);
for (const section of ['Collectibles', 'Shops', 'Places & activities']) {
  check(`drawer has a ${section} section`, (await drawer.getByRole('heading', { name: section, exact: true }).count()) === 1);
}
for (const layer of ['Named regions', 'Community places', 'Unverified places']) {
  check(`drawer lists a ${layer} row`, (await drawerRow(layer).count()) > 0);
}
check('drawer lists a Gyms kind row', (await drawerRow('Gyms').count()) > 0);
await shot('d-filter-drawer');
await closeDrawer();

// The credit lives on About → Credits & sources now (Settings
// footer → About button, in-app route, no full navigation).
await openFind();
await sidebar.getByRole('button', { name: 'Settings', exact: true }).click();
await page.getByRole('dialog', { name: 'ViceWire settings', exact: true }).waitFor({ state: 'visible', timeout: 10000 });
await page.getByRole('button', { name: 'About', exact: true }).click();
await page.waitForTimeout(800);
const aboutText = (await page.locator('body').textContent()) ?? '';
check('About carries a Credits & sources section', /Credits & sources/.test(aboutText), aboutText.slice(0, 120));
check(
  'Credits names GTADB + CC BY 4.0',
  aboutText.includes('GTADB') && /CC BY 4\.0/.test(aboutText),
  aboutText.slice(0, 200),
);
await page.goto(BASE, { waitUntil: 'networkidle' });
await page.waitForSelector('.leaflet-tile-loaded[src*="tiles/"]', { timeout: 20000 });
await page.waitForTimeout(1200);

// (e) Place card: recenter hides while the sheet is open. The anchor
// is a real Ambrosia place row — POI search lists places, never the
// region record itself, so there is no 'Ambrosia Place' row to click.
await openFind();
await page.locator('#atlas-search').fill('Ambrosia');
await page.waitForTimeout(1000);
await page.locator('.place-results').getByRole('button', { name: 'Ambrosia Liquors Place', exact: true }).click();
await page.waitForSelector('.place-sheet', { timeout: 10000 });
await page.waitForTimeout(1500);
const cardTitle = 'Ambrosia Liquors';
const sheet = page.locator('.place-sheet');
check(
  'edge stack hidden while a place sheet is open (no half-button)',
  !(await page.locator('.atlas-edge-stack').isVisible()),
);
const recenterRect = await page.evaluate(() => {
  const btn = document.querySelector('.atlas-edge-stack button[aria-label="Show all of Leonida"]');
  if (!btn) return null;
  const r = btn.getBoundingClientRect();
  const style = getComputedStyle(btn.closest('.atlas-edge-stack'));
  return { display: style.display, w: r.width, h: r.height };
});
check('recenter button is display:none, not half-cut', recenterRect?.display === 'none', JSON.stringify(recenterRect));
const cropBox = await page.locator('.place-card-photo .place-map-crop').boundingBox();
const cropTiles = await page.locator('.place-card-photo .place-map-crop .leaflet-tile-loaded').count();
check('place sheet photo crop renders', !!cropBox && cropBox.height >= 90 && cropTiles > 0, `h=${cropBox?.height} tiles=${cropTiles}`);
await shot('e-place-card');
const cardSheetText = (await sheet.textContent()) ?? '';
check('card shows Show on Map / View Area / Add to List', ['Show on Map', 'View Area', 'Add to List'].every((t) => cardSheetText.includes(t)));
const cardSheetBox = await sheet.boundingBox();
check('sheet is compact (60dvh)', !!cardSheetBox && cardSheetBox.height <= 510, JSON.stringify(cardSheetBox));

// (f) Tag + favourite + note on that card, then a reload to prove
// they stick. "Mark as explored" is gone by design (cut as a
// duplicate of the completion log); the favourite toggle and the
// note are the sheet state that survives.
const cardSheet = page.locator('.place-sheet');
await cardSheet.getByLabel(/Add your own tag/i).fill('sells t-shirts');
await cardSheet.getByRole('button', { name: 'Add tag', exact: true }).click();
await page.waitForTimeout(800);
check('tag appears as Your tag', ((await cardSheet.textContent()) ?? '').includes('Your tag: sells t-shirts'));
await cardSheet.getByRole('button', { name: 'Add to favorites', exact: true }).click();
// The favourite is a star icon button — its label is an aria-label,
// not text, so textContent can never contain 'Remove from
// favorites' (that was the old check's real failure, not timing).
// Poll the accessible name instead, 15s for the store rebuild.
await cardSheet
  .getByRole('button', { name: 'Remove from favorites', exact: true })
  .waitFor({ state: 'visible', timeout: 15000 })
  .catch(() => {});
check(
  'favourite flips to Remove from favorites',
  (await cardSheet.getByRole('button', { name: 'Remove from favorites', exact: true }).count()) === 1,
);
await cardSheet.getByLabel('Notes', { exact: true }).fill('Return to Ambrosia before sunset.');
await cardSheet.getByRole('button', { name: 'Save note', exact: true }).click();
await page.waitForTimeout(800);
check('note saves', ((await cardSheet.textContent()) ?? '').includes('Note saved'));
await shot('f-tag-favourite-note');

await page.reload({ waitUntil: 'networkidle' });
await page.waitForSelector('.leaflet-tile-loaded[src*="tiles/"]', { timeout: 20000 });
await page.waitForTimeout(1200);
// Launch is always clean now: no sheet fires on reload, there is
// no restore offer any more, and the layers do NOT come back —
// view-persistence.ts saves them but deliberately never re-applies
// them on launch (a saved "Show everything" reopened as a wall of
// pins). Interiors was on in (b); after a reload the map is clean
// (0 markers) and the layer is re-enabled from the drawer, not
// restored. The tag / favourite / note below are user data
// (IndexedDB) — those DO survive, and that is what this step proves.
check('no sheet fires on reload', (await page.locator('.place-sheet').count()) === 0);
check('no restore offer on reload', (await page.getByRole('button', { name: /Restore my last layers/ }).count()) === 0);
check('no welcome dialog on reload', (await page.getByRole('dialog', { name: 'Welcome to Leonida' }).count()) === 0);
check('layers do NOT persist across reload (clean launch)', (await markerCount()) === 0, `${await markerCount()} markers`);
await openFind();
await page.locator('#atlas-search').fill(cardTitle);
await page.waitForTimeout(1000);
await page
  .locator('.place-results')
  .getByRole('button', { name: new RegExp(`^${escapeRegExp(cardTitle)} Place`, 'i') })
  .first()
  .click();
await page.waitForSelector('.place-sheet', { timeout: 10000 });
await page.waitForTimeout(800);
const sheet2Text = (await page.locator('.place-sheet').textContent()) ?? '';
check('tag survives reload', sheet2Text.includes('Your tag: sells t-shirts'));
check(
  'favourite survives reload',
  (await page.locator('.place-sheet').getByRole('button', { name: 'Remove from favorites', exact: true }).count()) === 1,
);
check(
  'note survives reload',
  (await page.locator('.place-sheet').getByLabel('Notes', { exact: true }).inputValue()) ===
    'Return to Ambrosia before sunset.',
);
await shot('g-reload-sticks');
await page.getByRole('button', { name: /Close place details/i }).click();
await page.waitForTimeout(800);
check('edge stack back once the sheet closes', await page.locator('.atlas-edge-stack').isVisible());

// (h) Turn everything off (drawer, not a sheet).
await openDrawer();
await page.getByRole('button', { name: /Turn everything off/i }).click();
await page.waitForTimeout(800);
check('Turn everything off → 0 markers', (await markerCount()) === 0);
check('drawer stays open after turning off', await page.getByRole('dialog', { name: 'Map filters' }).isVisible());
await closeDrawer();
check('hero back after the drawer closes', await page.locator('.map-hero-banner').isVisible());

// (i) Deep link on a fresh profile: straight to the place, no
// welcome intercept. A second context is a fresh profile — no
// onboarding seen, no saved layers.
const ctx2 = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
const page2 = await ctx2.newPage();
page2.on('pageerror', (err) => consoleErrors.push(`deep-link: ${err}`));
page2.on('console', (msg) => {
  if (msg.type() === 'error') consoleErrors.push(`deep-link: ${msg.text()}`);
});
page2.on('requestfailed', (req) => failedRequests.push(`deep-link: ${req.url()} ${req.failure()?.errorText ?? ''}`));
page2.on('response', (res) => {
  if (res.status() >= 400) failedRequests.push(`deep-link: ${res.url()} ${res.status()}`);
});
await page2.goto(`${BASE}?place=region:vice-city`, { waitUntil: 'networkidle' });
await page2.waitForSelector('.leaflet-tile-loaded[src*="tiles/"]', { timeout: 20000 });
await page2.waitForTimeout(1500);
await page2.waitForSelector('.place-sheet', { timeout: 10000 });
await page2.waitForTimeout(1000);
const deepTitle = (await page2.locator('.place-sheet h2').textContent()) ?? '';
check('deep link opens the Vice City sheet', deepTitle.trim() === 'Vice City', deepTitle);
check(
  'no welcome dialog intercepts the deep link',
  (await page2.getByRole('button', { name: /Skip for now/ }).count()) === 0 &&
    !((await page2.locator('body').textContent()) ?? '').includes('Welcome to Leonida'),
);
await page2.screenshot({ path: `${OUT}h-deep-link.png` });
await ctx2.close();

// The graded pyramid (v0.28+) has the y=0 ocean fill (505 tiles),
// so an ocean-row 404 should never occur — but if one does, it is
// the by-design "missing tiles are ocean the source never drew" case
// and is tolerated and counted. The vicewire-v1/v2/v3 pyramids were
// removed in v0.28; the matchers below read the live graded path.
// A tile load cancelled mid-flight aborts instead of 404ing — the
// camera flies away before it arrives, so the load is no longer
// needed. ERR_ABORTED on a tile URL is the fly cancelling, not a
// failure; the tile re-requests if the camera comes back.
const isOceanRow404 = (r) =>
  /\/tiles\/graded\/\d+\/\d+,0,\d+\.jpg 404/.test(r);
const isAbortedTile = (r) =>
  /\/tiles\/graded\//.test(r) && /ERR_ABORTED/.test(r);
// Render-pending was a v0.26 vicewire-v3 concept (the v3 render was
// still running while the walk executed). The graded pyramid is
// complete, so this matcher can never fire; kept for the failure
// classification below.
const isRenderPending404 = () => false;
const vicewire404s = failedRequests.filter(isOceanRow404);
const renderPending404s = failedRequests.filter(
  (r) => !isOceanRow404(r) && isRenderPending404(r),
);
// Tile loads cancelled mid-flight abort instead of 404ing — the
// camera flies away before they arrive, so the load is no longer
// needed. ERR_ABORTED on a tile URL is the fly cancelling, not a
// failure; the tile re-requests if the camera comes back.
const abortedTiles = failedRequests.filter(isAbortedTile);
const otherFailures = failedRequests.filter(
  (r) => !isOceanRow404(r) && !isAbortedTile(r) && !isRenderPending404(r),
);
check(
  'zero failed requests except by-design ocean-row 404s, render-pending v3 tiles and fly-cancelled tile loads',
  otherFailures.length === 0,
  otherFailures.slice(0, 3).join(' | '),
);
console.log(`tolerated graded ocean-row 404s: ${vicewire404s.length}`);
console.log(`tolerated render-pending v3 tiles: ${renderPending404s.length}`);
console.log(`tolerated fly-cancelled tile loads: ${abortedTiles.length}`);
const tile404ConsoleErrors = consoleErrors.filter((e) => /404/.test(e));
check(
  'zero console errors except the same tile 404s',
  consoleErrors.length === tile404ConsoleErrors.length &&
    tile404ConsoleErrors.length ===
      vicewire404s.length + renderPending404s.length,
  consoleErrors.slice(0, 3).join(' | '),
);

await browser.close();
server.close();
console.log(failures.length === 0 ? '\nWALK PASSED' : `\nWALK FAILED: ${failures.join(', ')}`);
process.exit(failures.length === 0 ? 0 : 1);
