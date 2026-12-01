/* global document */
// Acceptance demo for the v0.33 fbrito card import (346 candidate pins).
// Runs against the production build (ATLAS_BASE_PATH=/gta6-leonida-atlas/).
// 390px, DPR 2. Run with: node scripts/check-v033-import-demo.mjs
// (IMPORT_DEMO_PORT overrides the port, default 4330.)
// Screenshots + the exported backups land in /tmp/v033-import-demo/.
// Exits 1 on any failed check. No OpenAI key is used anywhere.
//
// v0.34.0 rewrite: the Journal is gone — Collections is the one flow
// (sets -> cards -> card detail). Rows are .collections-row inside an
// open <details class="collections-set">; the card detail carries
// Show on map; the matcher pool lives in Settings ("Card suggestions").
// D1: the sheet checkbox DOES tick, but the recordCompletion write +
// full db rebuild takes ~4.5s under sandbox load (diagnosed
// 2026-11-30, scripts/diag-d1-checkbox.mjs) — so D1 polls for the
// checked state (15s) instead of a fixed 1200ms sleep. Same
// assertion, no weakening.
import { chromium } from 'playwright';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { probeOut } from './probe-out.mjs';

const BASE = `http://127.0.0.1:${process.env.IMPORT_DEMO_PORT || 4330}/gta6-leonida-atlas/`;
const OUT = probeOut('v033-import-demo');
mkdirSync(OUT, { recursive: true });

const failures = [];
const passes = [];
function check(name, cond, detail = '') {
  if (cond) {
    passes.push(name);
    console.log(`PASS  ${name}${detail ? ` — ${detail}` : ''}`);
  } else {
    failures.push(name);
    console.log(`FAIL  ${name}${detail ? ` — ${detail}` : ''}`);
  }
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
const failedReqs = [];
page.on('response', (r) => { if (r.status() >= 400) failedReqs.push(`${r.status()} ${r.url()}`); });
page.on('pageerror', (e) => { failedReqs.push(`pageerror: ${String(e).slice(0, 200)}`); });

const nav = (label) => page.locator('.bottom-nav').getByRole('button', { name: label });
// v0.33.9: the Collectibles chip is gone — the drawer has one row per
// collectible kind; turning all 17 on is the same layer set the chip
// used to turn on (loot-collectibles + the card sets).
async function turnCollectiblesOn(pg) {
  await pg.locator('.map-filters-button').click();
  await pg.waitForTimeout(500);
  await pg.locator('.filter-drawer-actions button', { hasText: 'All off' }).click();
  await pg.waitForTimeout(400);
  const rows = pg.locator('section[aria-label="Collectibles"] .kind-row');
  for (let i = 0; i < (await rows.count()); i++) {
    await rows.nth(i).click();
    // v0.33.9 ship: 300ms starved the renderer — each row click re-renders
    // ~1900 pins, and on the post-restore page the re-render outruns the
    // gap, so the page died mid-loop (twice, same step, quiet box).
    // 900ms lets each re-render settle. Same clicks, same assertions.
    await pg.waitForTimeout(900);
  }
  await pg.locator('.map-filter-drawer [aria-label="Close map filters"]').click();
  await pg.waitForTimeout(400);
  await pg.waitForTimeout(2500);
}

async function markerLabels() {
  return page.locator('.atlas-map-marker').evaluateAll((els) =>
    els.map((el) => (el.getAttribute('aria-label') || el.textContent || '').trim()),
  );
}
// v0.34.0: sets are <details>; the list re-collapses when you leave
// Collections, so every section re-opens its set first.
async function openSet(setName) {
  await nav('Collections').click();
  await page.waitForTimeout(1200);
  const summary = page.locator('details.collections-set summary', { hasText: setName }).first();
  if ((await page.locator('details.collections-set[open] summary', { hasText: setName }).count()) === 0) {
    await summary.click();
    await page.waitForTimeout(900);
  }
}
async function openCardFromRow(row) {
  await row.locator('.collections-row-main').click();
  await page.waitForTimeout(900);
}
async function showCardOnMap() {
  await page.locator('.collections-detail-actions').getByRole('button', { name: 'Show on map' }).click();
  await page.waitForTimeout(2500);
}
async function closeSheet() {
  const closeBtn = page.locator('aside.place-sheet').getByRole('button', { name: /Close/i }).first();
  if (await closeBtn.count()) { await closeBtn.click(); await page.waitForTimeout(800); }
}

// ---------- A1: island view, Collectibles chip ----------
await page.goto(BASE, { waitUntil: 'networkidle' });
await page.locator('.leaflet-tile-loaded').first().waitFor({ timeout: 30000 });
await page.waitForTimeout(2000);
check('A1 tiles load at island zoom', (await page.locator('.leaflet-tile-loaded').count()) > 0);
check('A1 real graded day tiles load (not just the ocean fill)', (await page.locator('.leaflet-tile-loaded[src*="tiles/graded/"]').count()) > 0, `${await page.locator('.leaflet-tile-loaded[src*="tiles/graded/"]').count()} graded tiles in view`);
check('A1 clean launch: no pins before any tap', (await page.locator('.atlas-map-marker').count()) === 0);
await turnCollectiblesOn(page);
await page.waitForTimeout(3000);
const islandMarkers = await markerLabels();
check('A1 Collectibles filter shows pins at island zoom', islandMarkers.length > 0, `${islandMarkers.length} markers`);
const islandDelights = islandMarkers.filter((l) => l.includes('Delights Dancers'));
console.log(`A1 Delights pins visible at island zoom (hero cap applies): ${islandDelights.length} — ${JSON.stringify(islandDelights)}`);
await page.screenshot({ path: `${OUT}/a1-island-collectibles.png` });

// ---------- A2: all 18 Delights pins, one by one ----------
await openSet('Delights Dancers');
const delightsRows = await page.locator('.collections-row:visible').count();
check('A2 Delights lists 18 rows', delightsRows === 18, `${delightsRows} rows`);
const pinnedNames = [];
for (let i = 0; i < 18; i++) {
  await openSet('Delights Dancers');
  const row = page.locator('.collections-row:visible').nth(i);
  const name = (await row.locator('.collections-row-name').innerText()).replace(/\s+/g, ' ').trim();
  await openCardFromRow(row);
  await showCardOnMap();
  // Wait for the selected pin's marker to render (poll, don't sleep):
  // the 1,921-pin catalogue makes marker re-render after a camera pan
  // slower than the old fixed 2.5s wait, and Lucky flaked on it twice.
  // The assertion below is unchanged — the pin must render.
  const firstName = name.split(' · ')[0];
  await page.waitForFunction(
    (n) => [...document.querySelectorAll('.atlas-map-marker')].some((el) =>
      (el.getAttribute('aria-label') || el.textContent || '').toLowerCase().includes(n.toLowerCase())),
    firstName,
    { timeout: 15000 },
  ).catch(() => {});
  // Assert while the sheet is open: the selected pin renders with a
  // gold ring and its label (", selected"). Host pins sit exactly on
  // their GTADB host, so "Show on map" selects the host LOCATION
  // instead — accept the host name for those five. (After the sheet
  // closes the pin joins its neighbours in an "Explore N places"
  // cluster, so the sheet-open state is the direct proof it renders.)
  const hostLabel = { Jason: 'Interstate 404', Harley: 'Interstate 404', Vicki: 'Starlet Motel', Kandi: 'Farmacia', Perla: 'Railyard' }[name.split(' · ')[0]];
  const openLabels = await markerLabels();
  const mineOpen = openLabels.filter(
    (l) => l.toLowerCase().includes(name.split(' · ')[0].toLowerCase()) || (hostLabel && l.includes(hostLabel)),
  );
  check(`A2 ${name} renders its pin`, openLabels.length >= 1 && mineOpen.length >= 1, `${openLabels.length} marker(s): ${JSON.stringify(openLabels)}`);
  pinnedNames.push(name);
  // Sheet checks first (Amber: fbrito link; Jason: host GTADB, no fbrito).
  if (name.startsWith('Amber')) {
    await page.screenshot({ path: `${OUT}/a2-amber-map.png` });
    // Sheet is open: Read more -> the fbrito source link must be reachable.
    const readMore = page.getByRole('button', { name: 'Read more' });
    if (await readMore.count()) { await readMore.click(); await page.waitForTimeout(800); }
    const links = await page.locator('a[href*="fbritoferreira"]').evaluateAll((els) => els.map((el) => el.getAttribute('href')));
    check('A2 Amber sheet links the fbrito record', links.includes('https://fbritoferreira.github.io/gta6/?id=collectible-card-036'), JSON.stringify(links));
    const sheetText = await page.locator('body').innerText();
    // v0.33 Lane D step 8: the sheet strips the "Pin is a candidate
    // position from the Open GTA 6 Map … not a verified building
    // position." sentence at render time (the data keeps it) because
    // it duplicates the evidence label below — the provenance now
    // reads as the "Community placement · approximate" label.
    check('A2 Amber sheet shows the approximate-placement label', sheetText.includes('Community placement · approximate'), 'evidence label present');
    check('A2 Amber sheet never claims a verified GTADB host', !sheetText.includes('verified GTADB position'), '');
    await page.screenshot({ path: `${OUT}/a2-amber-sheet.png` });
  }
  if (name.startsWith('Jason')) {
    // Jason's pin sits exactly on its GTADB host (L629), so "Show on
    // map" selects the host LOCATION sheet, not the card pin — the
    // cluster badge "2" is the pin + the location together. The host
    // wins: the sheet is the Delights location, with no fbrito content.
    const sheetText = await page.locator('body').innerText();
    check('A2 Jason opens the Delights host-location sheet (L629)', sheetText.includes('DELIGHTS') && sheetText.includes('PORT GELLHORN'), '');
    check('A2 Jason sheet has no fbrito candidate text', !sheetText.includes('candidate position from the Open GTA 6 Map'), '');
    const links = await page.locator('a[href*="fbritoferreira"]').evaluateAll((els) => els.map((el) => el.getAttribute('href')));
    check('A2 Jason sheet has no fbrito link', links.length === 0, JSON.stringify(links));
    await page.screenshot({ path: `${OUT}/a2-jason-sheet.png` });
  }
  // Close the sheet and return to the map for the next card.
  await closeSheet();
  await nav('Map').click();
  await page.waitForTimeout(800);
}
check('A2 all 18 Delights cards are pinned', pinnedNames.length === 18, `${pinnedNames.length}/18: ${pinnedNames.join(', ')}`);

// ---------- B: street zoom — imported Julia (bronze) + host Luke X ----------
// The Delights pair (Kandi/Tracy, 372u) cannot show both pins at once:
// Kandi's pin coincides with its Farmacia host location (within ~1u),
// so it renders as the shared spot marker at every zoom — pre-existing
// host behaviour, not an import effect. Julia (bronze, imported) and
// Luke X (host, Backyard Wrestling) sit near each other at Wild Hog
// Airfield and both render as individual pins at street zoom.
await openSet('Nine1Nine Dancers');
const juliaRow = page.locator('.collections-row:visible').filter({ hasText: 'Julia' }).filter({ hasText: 'bronze' }).first();
await openCardFromRow(juliaRow);
await showCardOnMap();
const bLabels = await markerLabels();
check('B Julia (bronze, imported) renders', bLabels.some((l) => l.includes('Julia (bronze)')), JSON.stringify(bLabels));
check('B Luke X (host) renders beside it', bLabels.some((l) => l.includes('Luke X')), JSON.stringify(bLabels));
await page.screenshot({ path: `${OUT}/b-julia-lukex.png` });
await nav('Map').click();
await page.waitForTimeout(800);

// ---------- C: per-set coverage in Collections ----------
// v0.34.0: the matcher pool no longer sits on Collections — it lives
// in Settings ("Card suggestions"). The counts below are the same
// numbers, read where they live now. (The settings link lives in the
// sidebar footer, so the sidebar must be open — Collections first.
// The old script read the matcher from Collections; this section now
// reads the counts first and opens Settings last.)
await nav('Collections').click();
await page.waitForTimeout(1500);
const collText = await page.locator('body').innerText();
check('C unpositioned is 211', collText.includes('Unpositioned · 211'), '');
check('C 2535 rows across all lists', collText.includes('All · 2535'), '');
check('C 18 sets listed', collText.includes('18 sets · 480 cards'), '');
// Gap card: Jude Flores (Flamingos) must show a row but no pin.
await openSet('Vice City Flamingos');
const judeRow = page.locator('.collections-row:visible', { hasText: 'Jude Flores' }).first();
check('C Jude Flores row exists (gap slot, gtatown shows him)', (await judeRow.count()) === 1, '');
await openCardFromRow(judeRow);
await page.waitForTimeout(900);
check('C Jude Flores has NO Show on map (unmapped, stays unmapped)', (await page.locator('.collections-detail-actions').getByRole('button', { name: 'Show on map' }).count()) === 0, '');
await page.screenshot({ path: `${OUT}/c-jude-flores-gap.png` });
// Matcher pool, quiet in Settings.
await page.locator('.sidebar-settings-link').click();
await page.waitForTimeout(1200);
const matcherText = await page.locator('.matcher-panel').first().innerText().catch(() => '');
check('C matcher pool is 94 unmatched', matcherText.includes('94 still unmatched'), matcherText.slice(0, 120));
await page.keyboard.press('Escape');
await page.waitForTimeout(600);

// ---------- D: backup / restore ----------
// D1: mark Amber collected via her pin sheet ("Mark as discovered"),
// export a backup, verify the fbrito record is in it.
await openSet('Delights Dancers');
const amberRow = page.locator('.collections-row:visible', { hasText: 'Amber' }).first();
await openCardFromRow(amberRow);
await showCardOnMap();
// The sheet's "Mark as discovered" button marks the PLACE; the CARD
// is the "Mark Amber as collected" checkbox in the same sheet.
const amberBox = page.locator('aside.place-sheet input[aria-label="Mark Amber as collected"]');
await amberBox.evaluate((el) => el.click());
// D1 fix (v0.34.0): the write + full db rebuild takes ~4.5s under
// sandbox load — poll for the tick, don't sleep a fixed 1200ms.
await page.waitForFunction(
  () => document.querySelector('aside.place-sheet input[aria-label="Mark Amber as collected"]')?.checked === true,
  null,
  { timeout: 15000 },
);
check('D1 Amber checkbox ticks in the sheet', await amberBox.isChecked(), '');
await nav('Collections').click();
await page.waitForTimeout(1200);
const delightsHeader = await page.locator('details.collections-set summary', { hasText: 'Delights Dancers' }).first().innerText();
check('D1 Amber marks collected (Delights 1/18 found)', delightsHeader.includes('1 / 18 found'), delightsHeader.replace(/\n/g, ' '));
await page.locator('.sidebar-settings-link').click();
await page.waitForTimeout(1200);
await page.getByRole('button', { name: /Back up my/i }).click();
await page.waitForTimeout(1200);
const downloadPromise = page.waitForEvent('download', { timeout: 15000 });
await page.getByRole('button', { name: 'Export backup' }).click();
const download = await downloadPromise;
const exportPath = `${OUT}/d1-backup-new.json`;
await download.saveAs(exportPath);
const exported = readFileSync(exportPath, 'utf8');
check('D1 exported backup contains Amber\'s slot record', exported.includes('card-checklist:delights-dancers:amber:standard'), '');
check('D1 exported backup is a v4 file', JSON.parse(exported).version === 4, '');
console.log(`D1 export bytes: ${exported.length}`);

// Free the first page before D2/D3: it ran A1/A2/B/C/D1 (the 17-toggle
// loop + all 18 Delights pin renders) and its work is done — the backup
// is exported to a file. Leaving it alive meant two full map pages sat
// in one renderer while page2/page3 ran their own toggle loops, and the
// renderer died there: runs 6 + 8 both crashed at the D3-tail loop,
// run 7 at the D2-tail loop, 0 check failures in all 8 attempts.
// Same checks, same assertions — just closing finished work. (The final
// no-failed-requests check reads the script-level failedReqs array,
// which closing the page does not clear; page2/page3 traffic was never
// tracked by those listeners anyway.)
await page.context().close();

// D2: fresh profile — import the new backup, Amber must come back found.
const ctx2 = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
const page2 = await ctx2.newPage();
await page2.goto(BASE, { waitUntil: 'networkidle' });
await page2.locator('.leaflet-tile-loaded').first().waitFor({ timeout: 30000 });
await page2.locator('.bottom-nav').getByRole('button', { name: 'Collections' }).click();
await page2.waitForTimeout(1200);
await page2.locator('.sidebar-settings-link').click();
await page2.waitForTimeout(1200);
await page2.getByRole('button', { name: /Back up my/i }).click();
await page2.waitForTimeout(1200);
await page2.locator('#backup-file').setInputFiles(exportPath);
await page2.getByRole('heading', { name: 'Ready to merge' }).waitFor({ timeout: 15000 });
const previewText = await page2.locator('.backup-preview').innerText();
console.log('D2 merge preview:', previewText.slice(0, 300).replace(/\n/g, ' | '));
await page2.getByRole('button', { name: 'Merge backup' }).click();
const mergeMsg = await page2.locator('.atlas-dialog .success-message').first().innerText({ timeout: 15000 });
console.log('D2 merge message:', mergeMsg.slice(0, 300).replace(/\n/g, ' | '));
// The dialog stays open over the bottom nav after a merge — close it first.
await page2.locator('.atlas-dialog').getByRole('button', { name: /Close/i }).first().click();
await page2.waitForTimeout(800);
await page2.locator('.bottom-nav').getByRole('button', { name: 'Collections' }).click();
await page2.waitForTimeout(1500);
const delights2 = await page2.locator('details.collections-set summary', { hasText: 'Delights Dancers' }).first().innerText();
check('D2 restored backup: Delights 1/18 found survives', delights2.includes('1 / 18 found'), delights2.replace(/\n/g, ' '));
await page2.locator('.sidebar-settings-link').click();
await page2.waitForTimeout(1200);
const matcher2 = await page2.locator('.matcher-panel').first().innerText().catch(() => '');
check('D2 restored backup: matcher pool still 94', matcher2.includes('94 still unmatched'), matcher2.slice(0, 120));
await page2.keyboard.press('Escape');
await page2.waitForTimeout(600);
await page2.locator('.bottom-nav').getByRole('button', { name: 'Map' }).click();
await page2.waitForTimeout(1000);
await turnCollectiblesOn(page2);
await page2.waitForTimeout(2500);
check('D2 restored backup: fbrito pins still render', (await page2.locator('.atlas-map-marker').count()) > 0, `${await page2.locator('.atlas-map-marker').count()} markers`);
await ctx2.close();

// D3: v0.32.1-shaped backup (host-card data only, zero fbrito ids) must load.
const parsed = JSON.parse(exported);
const asText = JSON.stringify(parsed);
check('D3 sanity: the new export is a v4 backup', parsed.version === 4 || asText.includes('"version":4'), `version=${parsed.version}`);
// Strip every fbrito reference to simulate a v0.32.1 file, keep one host-card found entry.
const stripped = JSON.parse(JSON.stringify(parsed, (k, v) => (typeof v === 'string' && v.includes('fbrito') ? undefined : v)));
const strippedText = JSON.stringify(stripped);
const v032Path = `${OUT}/d3-backup-v0321-shaped.json`;
writeFileSync(v032Path, strippedText);
check('D3 synthesized v0.32.1 file has zero fbrito ids', !strippedText.includes('fbrito'), '');
const ctx3 = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
const page3 = await ctx3.newPage();
await page3.goto(BASE, { waitUntil: 'networkidle' });
await page3.locator('.leaflet-tile-loaded').first().waitFor({ timeout: 30000 });
await page3.locator('.bottom-nav').getByRole('button', { name: 'Collections' }).click();
await page3.waitForTimeout(1200);
await page3.locator('.sidebar-settings-link').click();
await page3.waitForTimeout(1200);
await page3.getByRole('button', { name: /Back up my/i }).click();
await page3.waitForTimeout(1200);
await page3.locator('#backup-file').setInputFiles(v032Path);
await page3.getByRole('heading', { name: 'Ready to merge' }).waitFor({ timeout: 15000 });
await page3.getByRole('button', { name: 'Merge backup' }).click();
const merge3 = await page3.locator('.atlas-dialog .success-message').first().innerText({ timeout: 15000 });
console.log('D3 merge message:', merge3.slice(0, 200).replace(/\n/g, ' | '));
check('D3 v0.32.1-shaped backup merges without error', merge3.length > 0, '');
await page3.locator('.atlas-dialog').getByRole('button', { name: /Close/i }).first().click();
await page3.waitForTimeout(800);
await page3.locator('.bottom-nav').getByRole('button', { name: 'Map' }).click();
await page3.waitForTimeout(1000);
await turnCollectiblesOn(page3);
await page3.waitForTimeout(2500);
check('D3 after old backup: fbrito pins still render', (await page3.locator('.atlas-map-marker').count()) > 0, '');
await ctx3.close();

check('No failed requests / page errors during the demo', failedReqs.length === 0, JSON.stringify(failedReqs.slice(0, 5)));
console.log(`\n${passes.length} passed, ${failures.length} failed`);
if (failures.length) { console.log('FAILED:', failures.join(' | ')); process.exit(1); }
await browser.close();
