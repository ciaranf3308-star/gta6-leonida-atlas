// ViceWire v0.33 Lane D acceptance demo — 390px, DPR 2.
//
// Serves dist/ on port 4348, fresh profile, no key, no seed.
//   node scripts/check-v033-lane-d-demo.mjs
//
// (a) Area grab list — geo-label district tap opens the grab list
//     (21 rows Port Gellhorn), row tap opens the pin dialog + centres
//     the map; county tap opens the county list (67 Kelly County);
//     the list follows the active filter (Remaining only hides a
//     collected row).
// (b) Pin verify — "Not here" on the thinnest match (Emma Croydon
//     silver) drops the pin to area-known; the report shows on the
//     card itself ("Pin reported — tap to undo"), Undo restores the
//     pin, Not here re-files it.
// (d) Collections/progress logic — collect from the pin: set + map +
//     progress move per card, Ask (Not found yet) drops the card,
//     restart sticks, Remaining filter shows only what's left.
// Output: hidden_files/v033-lane-d-demo/ (lane-d-*.png +
// lane-d-checks.json). Screenshots must be LOOKED AT.
/* global document, localStorage, MouseEvent */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { probeOut } from './probe-out.mjs';

const OUT = probeOut('v033-lane-d-demo');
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

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
});
const page = await context.newPage();
const consoleErrors = [];
page.on('pageerror', (err) => consoleErrors.push(String(err)));
page.on('console', (msg) => {
  if (msg.type() === 'error') consoleErrors.push(msg.text());
});
const shot = (name) => page.screenshot({ path: `${OUT}lane-d-${name}.png` });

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
const navTab = (label) => page.getByRole('button', { name: label, exact: true }).first().click();
const sleep = (ms) => page.waitForTimeout(ms);

const markerState = (prefix) =>
  page.evaluate((prefix) => {
    const markers = [...document.querySelectorAll('.atlas-map-marker')];
    const pin = markers.find((m) => (m.getAttribute('aria-label') ?? '').startsWith(prefix));
    if (!pin) return { present: false };
    return { present: true, isFound: pin.classList.contains('is-found') };
  }, prefix);

/** Wait for a marker with the prefix (camera flights + marker
 * rebuilds take a moment after a select). */
async function waitMarker(prefix, wantFound, timeoutMs = 10000) {
  try {
    await page.waitForFunction(
      ({ prefix, wantFound }) => {
        const pin = [...document.querySelectorAll('.atlas-map-marker')].find((m) =>
          (m.getAttribute('aria-label') ?? '').startsWith(prefix),
        );
        if (!pin) return false;
        return wantFound ? pin.classList.contains('is-found') : true;
      },
      { prefix, wantFound },
      { timeout: timeoutMs },
    );
    return markerState(prefix);
  } catch {
    return markerState(prefix);
  }
}

const savedCamera = () =>
  page.evaluate(() => {
    try {
      return JSON.parse(localStorage.getItem('leonida-map-camera-v1') ?? 'null');
    } catch {
      return null;
    }
  });

async function openAreaBySearch(name) {
  await navTab('Map');
  await sleep(800);
  await page.locator('button[aria-label="Search for an area in Leonida"]').first().click();
  await sleep(800);
  await page.locator('input[aria-label="Search areas"]').fill(name);
  await sleep(800);
  // The result button also carries "Kelly County · N places" in a
  // <small> — match the <strong> name exactly, or "Port Gellhorn"
  // also matches "Port Gellhorn Abandoned Amusement Park".
  await page
    .locator('.area-search-results button', { has: page.locator(`strong:text-is("${name}")`) })
    .first()
    .click();
  await sleep(1200);
}

/** Turn every layer on (the first map chip). Ask name queries only
 * search visible layers, so the (d) Ask checks need the cards layer
 * on; the grab list no longer cares either way. */
/** Flip the "Not found yet" filter. The edge stack (filter button)
 * hides while a place sheet is open, so close the sheet first. */
async function toggleNotFoundYet() {
  await page.keyboard.press('Escape');
  await sleep(800);
  await navTab('Map');
  await sleep(800);
  // v0.33.9: the hero Filters button carries the active count in its
  // aria-label ("Open map filters, 3 active"), so the exact-match
  // locator below would miss whenever a filter is on — the class is
  // the stable handle.
  await page.locator('.map-filters-button').click();
  await sleep(800);
  await page.locator('button:has-text("Not found yet")').first().click();
  await sleep(600);
  await page.locator('button[aria-label="Close map filters"]').click();
  await sleep(600);
}

async function openEmmaSheet() {
  await navTab('Collections');
  await sleep(1500);
  // The set may already be open (its state survives leaving the list
  // — and a re-tap of the Collections tab only drops the card detail,
  // it does not close the set). Clicking the summary then would CLOSE
  // it, so open it only when Emma's row is not already visible.
  const emmaRow = page.locator('.collections-row', {
    has: page.locator('input[aria-label="Mark Emma Croydon (silver) as collected"]'),
  }).first();
  if (!(await emmaRow.isVisible().catch(() => false))) {
    await page.locator('.collections-set summary', { hasText: 'Vice City Club De Fútbol' }).click();
    await sleep(800);
  }
  const row = emmaRow;
  // The row opens the card detail; the detail carries Show on map.
  // The location reads on the row itself in plain text — no
  // "Show where to look" tap any more.
  await row.locator('.collections-row-main').click();
  await sleep(800);
  await page.getByRole('button', { name: 'Show on map', exact: true }).first().click();
  await page.waitForSelector('.place-sheet', { timeout: 10000 });
  await sleep(800);
}

async function openEmmaCard() {
  await navTab('Collections');
  await sleep(1500);
  // Same already-open guard as openEmmaSheet: the summary toggles.
  const emmaRow = page.locator('.collections-row', {
    has: page.locator('input[aria-label^="Mark Emma Croydon (silver)"]'),
  }).first();
  if (!(await emmaRow.isVisible().catch(() => false))) {
    await page.locator('.collections-set summary', { hasText: 'Vice City Club De Fútbol' }).click();
    await sleep(800);
  }
  const row = emmaRow;
  await row.locator('.collections-row-main').click();
  await sleep(800);
}

async function collectionsHeader() {
  await navTab('Collections');
  await sleep(1200);
  const text = await page.evaluate(() => document.body.innerText);
  const header = (text.match(/\d+ sets · \d+ cards · \d+ found/) ?? ['?'])[0];
  return { header, full: text };
}

async function askCards(query) {
  await navTab('Ask');
  await sleep(1200);
  await page.locator('#ask-nylah-input').fill(query);
  await page.locator('button[aria-label="Send"]').click();
  await sleep(2500);
  // Only the LATEST assistant answer — the panel accumulates
  // messages, and the old answers' cards would pollute the check.
  return page.evaluate(() => {
    const messages = [...document.querySelectorAll('.ask-message.is-assistant')];
    const last = messages.at(-1);
    if (!last) return [];
    return [...last.querySelectorAll('.ask-card')].map((c) => (c.textContent ?? '').trim());
  });
}

try {
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForSelector('.atlas-map-canvas', { timeout: 15000 });
  await sleep(2500);

  // ---- (d0) baseline: everything zero -------------------------------
  const baseHeader = await collectionsHeader();
  check(
    'd0 collections baseline 18 sets · 480 cards · 0 found',
    baseHeader.header === '18 sets · 480 cards · 0 found',
    baseHeader.header,
  );
  const clubSummary = await page
    .locator('.collections-set summary', { hasText: 'Vice City Club De Fútbol' })
    .innerText();
  check('d0 Club De Fútbol 0 / 30 found in Collections', clubSummary.includes('0 / 30 found'), clubSummary);
  await shot('00-baseline-collections');

  // ---- (a) area grab list: district tap on the map ------------------
  // Town labels live at -2.5 < zoom <= -0.5, but the default island
  // fit is zoom -5 (counties only) and blind pan/zoom overshoots —
  // so fly there first with the area search, tap a grab row (that
  // closes the page but keeps the isolation + camera), close the
  // sheet, and then tap the district name on the map. The label tap
  // itself is the assertion. (Closing the page with its X would
  // reset the camera to the island — the row-tap route keeps it.)
  await navTab('Map');
  await sleep(800);
  await openAreaBySearch('Port Gellhorn');
  let areaPage = await page.locator('.area-page').count();
  check('a district search opens the area page', areaPage > 0, 'page open');
  const grabHeader = await page.locator('.area-page-grabbable h3').innerText().catch(() => '');
  const grabRows = await page.locator('.grabbable-row').count();
  check('a Port Gellhorn grab list: 85 rows', grabHeader.includes('(85)') && grabRows === 85, `${grabHeader} · rows=${grabRows}`); // 21 + 64 v0333-data pins in Port Gellhorn = 85 (measured 2026-11-29)
  const harleyRow = page.locator('.grabbable-row', { hasText: 'Harley' }).first();
  check('a Harley row: Delights Dancers (standard), pinned', (await harleyRow.innerText()).includes('Delights Dancers (standard)'), await harleyRow.innerText().then((t) => t.replace(/\n/g, ' ')));
  await shot('a-district-grab-list');
  // Row tap → pin dialog + centred map. L629 Delights sits at
  // (-6373, 3577); the camera must land near it (the sheet offset
  // puts the pin ~480u north of the raw centre, so the check is
  // |dx| small and the pin north of centre). The sheet + camera are
  // the assertion — the pin itself may cluster with its neighbours
  // at this zoom, so its marker state is logged, not gated.
  await harleyRow.locator('button[aria-label="Show Harley on the map"]').click();
  await page.waitForSelector('.place-sheet', { timeout: 10000 });
  const harleyMarker = await markerState('Delights');
  const cam = await savedCamera();
  const camNear =
    !!cam?.center &&
    Math.abs(cam.center.x - -6373) < 300 &&
    cam.center.y - 3577 > -800 &&
    cam.center.y - 3577 < -200;
  const sheetTitle = await page.locator('.place-sheet h2').innerText();
  check(
    'a row tap opens the host pin dialog, map centred on it',
    sheetTitle.toLowerCase().includes('delights') && camNear,
    `sheet="${sheetTitle}" marker=${JSON.stringify(harleyMarker)} camera=${JSON.stringify(cam?.center)}`,
  );
  await shot('a-row-tap-sheet');
  await page.keyboard.press('Escape');
  await sleep(1500);
  // Now the district name itself, on the map, with the camera
  // still in the district.
  const labelTapped = await page.evaluate(() => {
    const label = [...document.querySelectorAll('.atlas-geo-label')].find((b) =>
      (b.getAttribute('aria-label') ?? '').includes('Port Gellhorn'),
    );
    if (!label) return false;
    label.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    return true;
  });
  await sleep(1200);
  areaPage = await page.locator('.area-page').count();
  check('a district-name tap on the map reopens the area page', labelTapped && areaPage > 0, `label tapped=${labelTapped} page open=${areaPage > 0}`);

  // ---- (a) county tap opens the county list -------------------------
  await openAreaBySearch('Kelly County');
  const countyHeader = await page.locator('.area-page-grabbable h3').innerText().catch(() => '');
  const countyRows = await page.locator('.grabbable-row').count();
  check('a county tap opens the county grab list: 264 rows', countyHeader.includes('(264)') && countyRows === 264, `${countyHeader} · rows=${countyRows}`); // 67 + 197 v0333-data grabbable pins in Kelly County = 264 (measured 2026-11-29)
  await shot('a-county-grab-list');
  // Leave the county isolation: it would hide Emma's pin (Leonard
  // County) from the map feed for the (b)/(d) checks below.
  await page.locator('.area-page-all').first().click();
  await sleep(1200);

  // ---- filter on: Not found yet + all layers (for the Ask checks) ---
  await toggleNotFoundYet();
  await turnAllOn();

  // ---- (d0) Ask before collecting: Emma present ----------------------
  // Full card name WITH tier: the anchor matcher needs the title
  // as printed ("Emma Croydon" alone never anchors — a finding
  // flagged in the lane report, not changed here).
  const cardsBefore = await askCards('Emma Croydon (silver)');
  check(
    'd0 Ask (Not found yet) lists Emma Croydon silver before collecting',
    cardsBefore.some((c) => c.includes('Emma Croydon (silver)')),
    `${cardsBefore.length} cards: ${cardsBefore.slice(0, 3).join(' | ')}`,
  );

  // ---- (b) pin verify: Not here --------------------------------------
  await openEmmaSheet();
  const notHere = page.locator('.place-sheet button:has-text("Not here")');
  check('b "Not here" button on the candidate pin sheet', (await notHere.count()) === 1, 'button present');
  await shot('b-pin-sheet');
  await notHere.click();
  // The sheet closes and the pin must vanish — wait for both (the
  // sheet has a close transition; the write + rebuild take a moment).
  await page.waitForFunction(
    () =>
      document.querySelectorAll('.place-sheet').length === 0 &&
      ![...document.querySelectorAll('.atlas-map-marker')].some((m) =>
        (m.getAttribute('aria-label') ?? '').startsWith('Emma Croydon (silver)'),
      ),
    { timeout: 10000 },
  ).catch(() => {});
  const sheetGone = (await page.locator('.place-sheet').count()) === 0;
  const emmaGone = await markerState('Emma Croydon (silver)');
  check('b Not here closes the sheet and drops the pin', sheetGone && !emmaGone.present, `sheet gone=${sheetGone} marker present=${emmaGone.present}`);
  await shot('b-pin-dropped');
  // The report lives on the card now — no fix log anywhere.
  await openEmmaCard();
  const detailAfterReport = await page.locator('.collections-detail').innerText();
  check(
    'b card detail shows the report: "Pin reported — tap to undo", no fix log',
    detailAfterReport.includes('Pin reported — tap to undo') &&
      !(await page.evaluate(() => document.body.innerText)).includes('Reported pins'),
    detailAfterReport.replace(/\n/g, ' | ').slice(0, 220),
  );
  await shot('b-card-reported');
  // Undo → pin back, then Not here again → reported again.
  await page.locator('.collections-detail button:has-text("Pin reported — tap to undo")').first().click();
  await sleep(1500);
  const detailAfterUndo = await page.locator('.collections-detail').innerText();
  check(
    'b Undo withdraws the report: the card offers "Not here" again',
    detailAfterUndo.includes('Not here'),
    detailAfterUndo.replace(/\n/g, ' | ').slice(0, 160),
  );
  await page.locator('.collections-detail button:has-text("Not here")').first().click();
  await sleep(1500);
  const detailAfterReReport = await page.locator('.collections-detail').innerText();
  check(
    'b Not here re-files it: "Pin reported — tap to undo" again, still one report',
    detailAfterReReport.includes('Pin reported — tap to undo'),
    detailAfterReReport.replace(/\n/g, ' | ').slice(0, 160),
  );
  // Undo once more so the pin is back for the collect step.
  await page.locator('.collections-detail button:has-text("Pin reported — tap to undo")').first().click();
  await sleep(1500);

  // ---- (d1) collect Emma from the pin ("Got it") ---------------------
  await openEmmaSheet();
  await page.locator('.place-sheet button:has-text("Mark found")').click();
  await sleep(1500);
  const foundLabel = await page.locator('.place-sheet').innerText();
  check('d Got it: sheet shows Found', foundLabel.includes('✓ Found — tap to unmark'), 'mark-found flipped');
  // The "Not found yet" filter hides found pins from the map feed,
  // so the tick is checked with it OFF — then it goes back ON for
  // the Ask check below. With every layer on, the pin can cluster
  // with its neighbours, so zoom to street level first to split it.
  await toggleNotFoundYet();
  for (let i = 0; i < 3; i++) {
    await page.locator('.atlas-edge-zoom button[aria-label="Zoom in"]').click().catch(() => {});
    await sleep(600);
  }
  const emmaFound = await waitMarker('Emma Croydon (silver)', true);
  check('d map pin shows the found tick immediately', emmaFound.present && emmaFound.isFound, JSON.stringify(emmaFound));
  await toggleNotFoundYet();
  await shot('d-collected-pin');
  const progress1 = await collectionsHeader();
  check('d header moves per card: 18 sets · 480 cards · 1 found', progress1.header === '18 sets · 480 cards · 1 found', progress1.header);
  const clubSummary1 = await page
    .locator('.collections-set summary', { hasText: 'Vice City Club De Fútbol' })
    .innerText();
  check('d collections set count moves: 1 / 30 found', clubSummary1.includes('1 / 30 found'), clubSummary1);
  // Collect Harley too (host sheet checkbox) → 2 of 1,790.
  await openAreaBySearch('Port Gellhorn');
  await page.locator('.grabbable-row', { hasText: 'Harley' }).first().locator('button[aria-label="Show Harley on the map"]').click();
  await page.waitForSelector('.place-sheet', { timeout: 10000 });
  await sleep(1000);
  await page.locator('input[aria-label="Mark Harley as collected"]').click();
  await sleep(1500);
  const progress2 = await collectionsHeader();
  check('d second card moves it again: 18 sets · 480 cards · 2 found', progress2.header === '18 sets · 480 cards · 2 found', progress2.header);

  // ---- (d2) Ask after collecting: Emma gone, others still answer ----
  const cardsAfter = await askCards('Emma Croydon (silver)');
  const gerryCards = await askCards('Gerry Northgate (standard)');
  check(
    'd Ask (Not found yet) drops Emma after collecting, keeps other cards',
    !cardsAfter.some((c) => c.includes('Emma Croydon (silver)')) &&
      gerryCards.some((c) => c.includes('Gerry Northgate')),
    `emma cards=${cardsAfter.length} gerry cards=${gerryCards.length}: ${gerryCards.slice(0, 2).join(' | ')}`,
  );
  await shot('d-ask-after');

  // ---- (a-filter) grab list follows the filter -----------------------
  await openAreaBySearch('Port Gellhorn');
  const remainingToggle = page.locator('.area-page-remaining-toggle input');
  await remainingToggle.check();
  await sleep(800);
  const grabHeader2 = await page.locator('.area-page-grabbable h3').innerText().catch(() => '');
  const grabRows2 = await page.locator('.grabbable-row').count();
  const harleyGone = (await page.locator('.grabbable-row', { hasText: 'Harley' }).count()) === 0;
  check('a Remaining only hides the collected Harley: 84 rows', grabHeader2.includes('(84)') && grabRows2 === 84 && harleyGone, `${grabHeader2} · rows=${grabRows2} harley present=${!harleyGone}`); // 85 - 1 collected Harley = 84
  await shot('a-grab-list-remaining-only');

  // ---- (d3) restart sticks -------------------------------------------
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForSelector('.atlas-map-canvas', { timeout: 15000 });
  await sleep(2500);
  const progress3 = await collectionsHeader();
  check('d restart: header still 18 sets · 480 cards · 2 found', progress3.header === '18 sets · 480 cards · 2 found', progress3.header);

  // ---- (d4) Remaining filter -----------------------------------------
  await navTab('Collections');
  await sleep(1500);
  await page.locator('.journal-filter', { hasText: 'Remaining' }).click();
  await sleep(1000);
  const remainingLabel = await page.locator('.journal-filter', { hasText: 'Remaining' }).innerText();
  const remainingBody = await page.evaluate(() => document.querySelector('.collections')?.innerText ?? '');
  check(
    'd Remaining filter shows only what is left (2533 rows, no Emma/Harley)',
    remainingLabel.includes('2533') && !remainingBody.includes('Emma Croydon (silver)') && !remainingBody.includes('Harley'), // 2535 items - 2 collected (Emma + Harley) = 2533
    remainingLabel,
  );
  await shot('d-remaining-filter');
} catch (error) {
  console.log(`ERROR ${error}`);
  results.push({ name: 'probe crashed', pass: false, evidence: String(error) });
}

const passed = results.filter((r) => r.pass).length;
writeFileSync(
  `${OUT}lane-d-checks.json`,
  JSON.stringify({ passed, total: results.length, consoleErrors: consoleErrors.slice(0, 10), results }, null, 2),
);
console.log(`\n${passed}/${results.length} checks passed`);
await browser.close();
server.close();
