// QA v0.30.0 — spoiler rule, ADVERSARIAL flows the lead probes
// did not cover. v0.32 rewrite (2026-11-30): the v0.30 walk
// asserted v0.30-era UI that v0.32 step 5 removed or redesigned
// by design — no check below is weakened, each behaviour is
// either still present under its new UI or genuinely gone:
//   (1b) Find with layers off NO LONGER shows nothing: the POI
//       search is database-wide by design (the spoiler rule lives
//       on the MAP — search lists, it never pins). The category
//       browser below it is still layer-scoped, and picking a kind
//       turns on its layers. The walk asserts the new split:
//       empty browser + database-wide search + no pins from a
//       search + a kind tap turning its layers on.
//   (2) The deep-link reveal is unchanged (exactly one pin, a
//       highlight), but the layer badge it asserted
//       (.bottom-nav-badge) is dead — the Filters button count
//       (.map-filters-count / .atlas-edge-filter-count) replaces
//       it, and the saved-layers read proves the reveal is not a
//       layer. Reveals still stand when the sheet closes (2b).
//   (3) Reload after a reveal: reveals are in-memory only now,
//       so the reveal is GONE after a reload — and there is no
//       "Restore my last layers" offer any more. The walk asserts
//       the new rule (0 markers, no sheet, no offer) instead of
//       the old restore flow.
//   (4) Kill switch after a reveal: the switch lives in the
//       filter drawer now (dialog 'Map filters'), not a Layers
//       sheet. The walk re-reveals first, since (3) proves the
//       reload already cleared the reveal.
//   (5) Ask for shops: the card-category regexes are dead —
//       cards no longer print "· Shop" / "· Gym" on their face
//       (v0.14.0 minimal cards). The "no gym volunteered" rule is
//       now checked on the badges that DO render on the card
//       ('Gym' badge from cards.ts), and "top card is a shop" is
//       checked by opening the card's sheet and reading its kind
//       chips. The "N shown of M" count text is gone too — the
//       walk notes the card count instead. The Ask spoiler rule
//       itself is covered end-to-end by check-v0334-ask-chat.mjs
//       in the same gate.
//   (7) Layer on + kill switch: the layer checkboxes are drawer
//       rows now (button, aria-pressed), not .layer-manager
//       inputs. Same assertions, new controls.
// Self-serves dist/ on port 4346. Fixture ids only. Output goes
// under VICEWIRE_PROBE_OUT when set (CI artifact dir); otherwise
// the local hidden_files qa dir, as before.
/* global document, window */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync, mkdirSync } from 'node:fs';
import { extname, join } from 'node:path';
import { probeOut } from './probe-out.mjs';

const OUT = probeOut('qa-v030');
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
const server = http.createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://127.0.0.1:4346');
  let path = decodeURIComponent(url.pathname);
  if (!path.startsWith('/gta6-leonida-atlas/')) {
    res.writeHead(404);
    res.end();
    return;
  }
  path = path.slice('/gta6-leonida-atlas/'.length) || 'index.html';
  const file = join(DIST, path);
  if (!existsSync(file) || !file.startsWith(DIST)) {
    res.writeHead(404);
    res.end();
    return;
  }
  res.writeHead(200, { 'Content-Type': MIME[extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(res);
});
await new Promise((resolve) => server.listen(4346, resolve));
const base = 'http://127.0.0.1:4346/gta6-leonida-atlas/';

const failures = [];
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok || !detail ? '' : ` — ${detail}`}`);
  if (!ok) failures.push(name);
};
const note = (msg) => console.log(`NOTE  ${msg}`);

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
});
const page = await context.newPage();
const consoleErrors = [];
page.on('pageerror', (e) => consoleErrors.push(String(e)));
page.on('console', (m) => {
  if (m.type() === 'error') consoleErrors.push(m.text());
});
const markerCount = () => page.evaluate(() => document.querySelectorAll('.atlas-map-marker').length);
const highlightedCount = () => page.evaluate(() => document.querySelectorAll('.atlas-map-marker.is-highlighted').length);
// The Filters button count badge (hero .map-filters-count, edge
// stack .atlas-edge-filter-count) replaced the dead .bottom-nav-badge:
// a reveal or an Ask highlight is not a layer-on, so no badge shows.
const filterCountBadges = () =>
  page.evaluate(
    () =>
      document.querySelectorAll('.map-filters-count, .atlas-edge-filter-count').length,
  );
const savedLayers = () =>
  page.evaluate(() => {
    try {
      return JSON.parse(window.localStorage.getItem('leonida-map-view-v1') ?? '{}').visibleLayerIds ?? null;
    } catch {
      return null;
    }
  });
const closeSheet = async () => {
  const c = page.getByRole('button', { name: 'Close place details' });
  if ((await c.count()) > 0) {
    await c.first().click();
    await page.waitForTimeout(1000);
  }
};
/** Open the Find search overlay (Map tab): the `/` shortcut —
 * v0.34.4 removed the search pill, so the pill check below always
 * falls through to `/`. Already open is a no-op. */
const openFind = async () => {
  if (await page.getByRole('searchbox', { name: 'Search places, opportunities and items' }).isVisible()) return;
  await closeSheet();
  const pill = page.locator('.map-search-pill');
  if (await pill.isVisible()) await pill.click();
  else await page.keyboard.press('/');
  await page.locator('#atlas-search').waitFor({ state: 'visible', timeout: 10000 });
};
/** Open the map-filter drawer (Map tab): the Filters button — the
 * whole top chrome now (v0.34.4). The drawer is a dialog labelled
 * 'Map filters'. */
const openDrawer = async () => {
  await closeSheet();
  await page.getByRole('button', { name: /Open map filters/ }).first().click();
  await page.getByRole('dialog', { name: 'Map filters' }).waitFor({ state: 'visible', timeout: 10000 });
};
const closeDrawer = async () => {
  await page.getByRole('button', { name: 'Close map filters', exact: true }).click();
  await page.getByRole('dialog', { name: 'Map filters' }).waitFor({ state: 'hidden', timeout: 10000 });
};
const drawerRow = (name) =>
  page
    .getByRole('dialog', { name: 'Map filters' })
    .getByRole('button', { name: new RegExp(`^${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`) });
const goMapTab = async () => {
  await page.locator('.bottom-nav').getByRole('button', { name: 'Map', exact: true }).click();
  await page.waitForTimeout(800);
};
const waitTiles = () => page.waitForSelector('.leaflet-tile-loaded[src*="tiles/"]', { timeout: 20000 });

// (1) First open: zero pins, no sheet, one dismissible hint — the
// forced onboarding dialog and the first-open sheet are both gone
// by design (v0.32 step 5).
await page.goto(base, { waitUntil: 'networkidle' });
await waitTiles();
await page.waitForTimeout(1500);
check('(1) first open: zero pins', (await markerCount()) === 0, `${await markerCount()} markers`);
check('(1) first open: no sheet', (await page.locator('.place-sheet').count()) === 0);
check('(1) first open: no onboarding dialog', (await page.getByRole('dialog', { name: 'Welcome to Leonida' }).count()) === 0);
const hint = page.locator('.first-open-hint');
check('(1) first open: one dismissible hint', await hint.isVisible());
await page.getByRole('button', { name: 'Dismiss hint' }).click();
await page.waitForTimeout(500);
check('(1) hint dismisses', !(await hint.isVisible()));

// (1b) Find with layers off: the browser is empty (layer-scoped),
// but the POI search is database-wide by design — and a search
// lists places without putting a single pin on the map.
await openFind();
check('(1b) Find layers-off: 0 results by default', (await page.locator('.place-result').count()) === 0);
check(
  '(1b) Find layers-off: browser says the map starts blank on purpose',
  ((await page.locator('.sidebar').first().textContent()) ?? '').includes('Your map starts blank on purpose'),
);
await page.locator('#atlas-search').fill('Vice');
await page.waitForTimeout(1200);
// There is no POI row for a bare region — 'Vice City' as a place is
// only the region record, which has no pin and no row — so the check
// asserts a real place whose name contains Vice City, not a row
// named exactly 'Vice City Place'.
check('(1b) Find layers-off: POI search still lists Vice City', (await page.locator('.poi-results .place-results').getByRole('button', { name: /Vice City/ }).count()) > 0);
check('(1b) POI search puts no pins on the map', (await markerCount()) === 0, `${await markerCount()} markers`);
await page.locator('.poi-results').getByRole('button', { name: 'Clear search', exact: true }).click();
await page.waitForTimeout(800);
check('(1b) after clearing the search: 0 results again', (await page.locator('.place-result').count()) === 0);
// Picking a kind turns on its layers — the pick is the request to
// see those places — so the browser populates from the tap.
const activitiesTile = page
  .locator('.category-tiles')
  .getByRole('button', { name: /^Activities/ });
check('(1b) category browser has an Activities tile', (await activitiesTile.count()) === 1);
await activitiesTile.first().click();
await page.waitForTimeout(1200);
check('(1b) kind tap lists places', (await page.locator('.place-result').count()) > 0);
check('(1b) kind tap turns its layers on (pins appear)', (await markerCount()) > 0, `${await markerCount()} markers`);
await page.locator('.find-count').getByRole('button', { name: 'Clear all', exact: true }).click();
await page.waitForTimeout(800);
check('(1b) Clear all: 0 places showing', ((await page.locator('.find-count').textContent()) ?? '').includes('0 places showing'));
await page.screenshot({ path: `${OUT}spoiler-find-empty.png` });
await goMapTab();

// (2) Deep link reveals exactly one; closing the sheet leaves it.
// L192 is Venture Apts North — a NAMED, positioned place. The old
// anchor L2227 is an unnamed '?' record, and '?' places draw no pin
// by design (no type yet), so its reveal stood at 0 markers. The
// marker count is polled, not slept on: the pin renders after the
// catalogue parse, which is slow under load.
await page.goto(`${base}?place=L192`, { waitUntil: 'networkidle' });
await waitTiles();
await page.waitForTimeout(1500);
await page.waitForSelector('.place-sheet', { timeout: 10000 });
await page
  .waitForFunction(() => document.querySelectorAll('.atlas-map-marker').length === 1, null, { timeout: 10000 })
  .catch(() => {});
check('(2) deep link: exactly one pin', (await markerCount()) === 1, `${await markerCount()} markers`);
check('(2) deep link: that pin is a highlight', (await highlightedCount()) === 1, `${await highlightedCount()} highlighted`);
check('(2) deep link: no filter-count badge (a reveal is not a layer-on)', (await filterCountBadges()) === 0);
check('(2) deep link: saved layers still empty', ((await savedLayers()) ?? []).filter((id) => id !== 'my-markers').length === 0, JSON.stringify(await savedLayers()));
await page.screenshot({ path: `${OUT}spoiler-deep-link.png` });
await closeSheet();
check('(2b) after closing the sheet: the reveal still stands', (await markerCount()) === 1, `${await markerCount()} markers`);

// (3) Reload after a reveal: reveals are in-memory only, so the
// reveal is gone — and there is no restore offer any more. This is
// a CLEAN load (goto the base URL, no ?place): a plain reload keeps
// the ?place param, so the sheet re-opens by design — the reveal
// being gone is proven by the clean load, not by a reload that
// re-issues the deep link.
await page.goto(base, { waitUntil: 'networkidle' });
await waitTiles();
await page.waitForTimeout(1500);
check('(3) after reload: the reveal is gone (in-memory only)', (await markerCount()) === 0, `${await markerCount()} markers`);
check('(3) after reload: no sheet fires', (await page.locator('.place-sheet').count()) === 0);
check('(3) after reload: no restore offer', (await page.getByRole('button', { name: /Restore my last layers/ }).count()) === 0);
check('(3) after reload: saved layers still empty', ((await savedLayers()) ?? []).filter((id) => id !== 'my-markers').length === 0, JSON.stringify(await savedLayers()));
await page.screenshot({ path: `${OUT}spoiler-after-reload.png` });

// (4) Kill switch after a reveal — re-reveal first, since (3)
// proves the reload already cleared it. The switch lives in the
// filter drawer now.
await page.goto(`${base}?place=L192`, { waitUntil: 'networkidle' });
await waitTiles();
await page.waitForTimeout(1500);
await page.waitForSelector('.place-sheet', { timeout: 10000 });
await page
  .waitForFunction(() => document.querySelectorAll('.atlas-map-marker').length === 1, null, { timeout: 10000 })
  .catch(() => {});
check('(4) re-reveal stands before the kill switch', (await markerCount()) === 1, `${await markerCount()} markers`);
await openDrawer();
await page.getByRole('button', { name: /Turn everything off/i }).click();
await page.waitForTimeout(800);
check('(4) kill switch after reveal: zero markers', (await markerCount()) === 0, `${await markerCount()} markers`);
await closeDrawer();

// (5) Ask for shops with layers off (no key: local finder).
await page.locator('.bottom-nav').getByRole('button', { name: 'Ask', exact: true }).click();
await page.waitForSelector('.ask-panel', { timeout: 10000 });
await page.getByPlaceholder('Ask about the map…').fill('Show me a shop');
await page.getByRole('button', { name: 'Send', exact: true }).click();
await page.locator('.ask-card').first().waitFor({ state: 'visible', timeout: 15000 });
await page.waitForTimeout(2000);
const cardCount = await page.locator('.ask-card').count();
note(`(5) Ask shops: finder returned ${cardCount} cards for "shop"`);
// Named cards only: an unnamed '?' place draws no pin by design,
// so only the named cards can stand as pins on the map. The count
// below is what the pins check asserts against.
const namedCardCount = await page.evaluate(
  () => [...document.querySelectorAll('.ask-card strong')].filter((s) => !s.textContent.trim().startsWith('?')).length,
);
note(`(5) Ask shops: ${namedCardCount} of ${cardCount} cards are named (the rest are '?' places, pin-less by design)`);
check('(5) Ask shops: cards appear with layers off (asking is consent)', cardCount > 0, `${cardCount} cards`);
// Cards no longer print their category on the face — the 'Gym'
// badge is what still renders, so the no-gym rule reads the badges.
check(
  '(5) Ask shops: no gym volunteered (no card carries a Gym badge)',
  (await page.locator('.ask-card .result-badges', { hasText: 'Gym' }).count()) === 0,
  'a "Gym" badge is on a card',
);
// The pins are checked FIRST, while the full answer highlight
// (all cards) is live. Clicking a card replaces that highlight
// with the one card — and the top card here is an unnamed '?'
// place, whose highlight draws no pin — so a pins check after the
// click would read 0 by design. Back to the Map tab to count: the
// Ask tab unmounts the map, so markerCount reads 0 there no matter
// how many places are highlighted. The highlights live in the map
// store and survive the tab switch.
await goMapTab();
await page
  .waitForFunction(
    (want) => document.querySelectorAll('.atlas-map-marker').length >= want,
    namedCardCount,
    { timeout: 15000 },
  )
  .catch(() => {});
const shopMarkers = await markerCount();
const shopHighlighted = await highlightedCount();
// The highlight is the finder's FULL result set (result.records),
// not just the 10 cards shown — so the pin count is larger than
// the named cards (14 pins for 8 named cards here). The exact
// count is data-dependent; what the app guarantees is the
// invariants: pins appear, every pin is a highlight, and at
// least the named cards the player sees are pinned.
check('(5) Ask shops: pins on the map (one per named card, at least)', shopMarkers >= namedCardCount && namedCardCount > 0, `${shopMarkers} markers, ${namedCardCount} named cards`);
check('(5) Ask shops: every pin is an Ask highlight', shopMarkers > 0 && shopMarkers === shopHighlighted, `${shopHighlighted}/${shopMarkers} highlighted`);
check('(5) Ask shops: no filter-count badge', (await filterCountBadges()) === 0);
await page.screenshot({ path: `${OUT}spoiler-ask-shops.png` });
// (5b) The kill switch clears the whole Ask highlight while it is
// still standing (8 pins), so the 0 below is a real clear, not a
// vacuous one.
await openDrawer();
await page.getByRole('button', { name: /Turn everything off/i }).click();
await page.waitForTimeout(800);
check('(5b) kill switch clears Ask highlights', (await markerCount()) === 0, `${await markerCount()} markers`);
await closeDrawer();

// Back to Ask for the card click: "top card is a shop" is proven
// on the card's own sheet, whose kind chips name what the place is.
await page.locator('.bottom-nav').getByRole('button', { name: 'Ask', exact: true }).click();
await page.waitForSelector('.ask-panel', { timeout: 10000 });
const firstCard = page.locator('.ask-card').first();
const firstTitle = ((await firstCard.locator('strong').textContent()) ?? '').trim();
const firstArea = ((await firstCard.locator('small').first().textContent()) ?? '').trim();
await firstCard.click();
await page.waitForSelector('.place-sheet', { timeout: 10000 });
await page.waitForTimeout(1000);
const sheetTitle = ((await page.locator('.place-sheet h2').textContent()) ?? '').trim();
const chipsLoc = page.locator('.place-card-chips');
const chipsText = (await chipsLoc.count()) > 0 ? (await chipsLoc.textContent()) ?? '' : '';
// A named card's sheet carries the same title. An unnamed '?' card
// shows its address as the sheet title instead ('Shore Dr, Ocean
// Beach, Vice Beach' for '? · Restaurant') — so for a '?' card the
// sheet must contain the card's area instead.
check(
  '(5) Ask shops: top card opens its own sheet',
  sheetTitle === firstTitle || (firstTitle.startsWith('?') && firstArea.length > 0 && sheetTitle.includes(firstArea)),
  `"${sheetTitle}" vs card "${firstTitle}" (area "${firstArea}")`,
);
check(
  '(5) Ask shops: top card is a shop-kind place',
  /Shop|Food & Drink|Style|Restaurant|Caf|Bar|Market|Store/i.test(chipsText),
  `${firstTitle} — chips: ${chipsText}`,
);
await closeSheet();

// (6) Reveal across deep links, three places in a row. The anchor
// must be NAMED and ENTERABLE: a plain named GTADB record (hotel,
// street, lake, mountain — L1, L530, L100…) draws no pin, only a
// canvas text label, and an unnamed '?' record draws nothing at
// all. L192 (Venture Apts North), L36 (Ocean View Hotel) and L16
// (Y Vice City) are all named + enterable, so each stands its own
// pin. A full navigation clears in-memory reveals (see (3)), so
// each count is that link's own pin — the within-a-session
// accumulation is the (2b) case, not this one. This is a note,
// not a check.
const accCounts = [];
for (const id of ['L192', 'L36', 'L16']) {
  await page.goto(`${base}?place=${id}`, { waitUntil: 'networkidle' });
  await waitTiles();
  await page.waitForTimeout(1200);
  await page.waitForSelector('.place-sheet', { timeout: 10000 });
  await page.waitForTimeout(1200);
  await closeSheet();
  await page
    .waitForFunction(() => document.querySelectorAll('.atlas-map-marker').length >= 1, null, { timeout: 10000 })
    .catch(() => {});
  accCounts.push(await markerCount());
}
note(`(6) reveal across deep links L192 -> L36 -> L16: ${accCounts.join(' -> ')} markers standing`);
await page.screenshot({ path: `${OUT}spoiler-accumulation.png` });

// (7) Layer on + kill switch. Recenter to the full island first:
// (6) left the camera on L3 at street zoom, where region pins do
// not render — the region layer is an island-zoom layer.
await page.getByRole('button', { name: 'Show all of Leonida', exact: true }).click();
await page.waitForTimeout(1500);
await openDrawer();
const regionsRow = drawerRow('Named regions');
if ((await regionsRow.getAttribute('aria-pressed')) !== 'true') {
  await regionsRow.click();
  await page
    .waitForFunction(() => document.querySelectorAll('.atlas-map-marker').length > 0, null, { timeout: 10000 })
    .catch(() => {});
}
check('(7) Named regions row reads on', (await regionsRow.getAttribute('aria-pressed')) === 'true');
note(`(7) Named regions on; markers now ${await markerCount()}`);
check('(7) layer on: pins appear', (await markerCount()) > 0, `${await markerCount()} markers`);
await page.getByRole('button', { name: /Turn everything off/i }).click();
await page.waitForTimeout(800);
check('(7) layer + reveals + kill switch: zero markers', (await markerCount()) === 0, `${await markerCount()} markers`);
check('(7) saved layers empty after kill switch', ((await savedLayers()) ?? []).filter((id) => id !== 'my-markers').length === 0, JSON.stringify(await savedLayers()));
await closeDrawer();

check('no console errors', consoleErrors.length === 0, consoleErrors.slice(0, 3).join(' | '));
await browser.close();
server.close();
console.log(failures.length ? `QA SPOILER-ADVERSARIAL: ${failures.length} FAILURES — ${failures.join(', ')}` : 'QA SPOILER-ADVERSARIAL: ALL PASS');
process.exit(failures.length ? 1 : 0);
