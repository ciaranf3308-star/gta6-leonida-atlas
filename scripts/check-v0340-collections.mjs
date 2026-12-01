/* global document */
// v0.34.0 collections probe — the one flow, end to end, at 390px DPR 2.
// Fresh profile, port 4330.
//   Collections list -> Delights set -> Vicki card detail:
//   picture + plain-text location + Show on map + Mark found,
//   no confirmation block, no footnote/confidence/citation text
//   anywhere in the flow; Progress tab gone with the counts surviving;
//   Not here -> undo on the card; matcher quiet in Settings;
//   reload persistence.
// Screenshots land in hidden_files/v032-demos/shots (v0340-*.png).
import { launch, shot, bodyText, clickTab, waitForText } from './harness.mjs';
import { rmSync, mkdirSync } from 'node:fs';
import { probeProfile } from './probe-out.mjs';

// Fresh profile on every run: a previous run leaves Vicki collected,
// so the header reads 1 found before any action and the "Mark as
// collected" checkbox does not exist (same failure demo-f-album hit —
// it wipes its profile at start too).
const PROFILE = probeProfile('v0340-collections');
rmSync(PROFILE, { recursive: true, force: true });
mkdirSync(PROFILE, { recursive: true });

const results = [];
function check(step, ok, detail) {
  results.push({ step, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'} — ${step} — ${detail}`);
}

let { ctx, page } = await launch('v0340-collections', 'V0340');
await shot(page, 'v0340-01-home');

// ---- 1. Bottom nav is three tabs; no Progress anywhere. ----
const nav = await page.locator('nav.bottom-nav').innerText();
check('nav is Map / Collections / Ask only', /map/i.test(nav) && /collections/i.test(nav) && /ask/i.test(nav) && !/progress/i.test(nav), nav.replace(/\n/g, ' | '));

// ---- 2. Collections list: header + filters, no block, no footnotes. ----
await clickTab(page, 'Collections');
await waitForText(page, /18 sets · 480 cards/);
await page.waitForTimeout(1200);
await shot(page, 'v0340-02-collections-list');
let text = await bodyText(page);
check('header reads 18 sets · 480 cards · 0 found', /18 sets · 480 cards · 0 found/.test(text), (text.match(/18 sets ·[^\n]*/)?.[0] ?? '?'));
check(
  'filter row: All 2535 / Found 0 / Remaining 2535 / Unpositioned 211',
  /All · 2535/.test(text) && /Found · 0/.test(text) && /Remaining · 2535/.test(text) && /Unpositioned · 211/.test(text),
  'filters present with the reconciled counts',
);
for (const banned of ['Match the unplaced cards', 'waiting for review', '% sure', 'Source:', 'Unmapped —', 'size disputed', '100% completion', 'Progress by layer', 'Show where to look', 'Card photo:']) {
  check(`no "${banned}" anywhere in Collections`, !text.includes(banned), banned);
}

// ---- 3. Set view: Delights row + drive entry, location in plain text. ----
await page.locator('details.collections-set summary', { hasText: 'Delights Dancers' }).first().click();
await page.waitForTimeout(900);
await shot(page, 'v0340-03-delights-set');
text = await bodyText(page);
check('Delights set row: 0 / 18 found + 18 pinned of 18 + Show on map', /0 \/ 18 found/.test(text) && /18 pinned of 18/.test(text) && /Show on map/.test(text), 'set row + drive entry present');
check('Vicki row shows her location in plain text', /Starlet Motel/.test(text), 'row location reads without a tap');

// ---- 4. Collect Vicki via the row checkbox, then open her detail. ----
await page.getByRole('checkbox', { name: /Mark Vicki \(Standard\) as collected/i }).first().click();
await page.waitForTimeout(1500);
text = await bodyText(page);
check('header moves to 1 found after the checkbox', /18 sets · 480 cards · 1 found/.test(text), 'header 1 found');
await page.getByRole('button', { name: /Vicki.*open card/i }).first().click();
await page.waitForTimeout(900);
await shot(page, 'v0340-04-vicki-detail');
text = await bodyText(page);
const detailImg = await page.locator('.collections-detail-face img').first().getAttribute('src').catch(() => null);
check('detail shows the scraped picture', !!detailImg && detailImg.includes('vicki--standard-front.webp'), detailImg ?? 'no img');
check('detail location in plain text', /Starlet Motel, Historic Route 628, Kelly County/.test(text), 'address line present');
check('detail spot line', /Starlet Motel restroom/.test(text), 'spot line present');
check('detail actions: Show on map + Unmark found + Add your photo', /Show on map/.test(text) && /Unmark found/.test(text) && /Add your photo/.test(text), 'actions present');
check('detail shows Collected ✓ with the date', /Collected ✓ · \w+ \d+, \d{4}/.test(text), 'found line present');
check('detail flip to the back', /Show back of card/.test(text), 'flip affordance present');
await page.getByRole('button', { name: 'Show back of card' }).first().click();
// The back is a lazy image swapped in on click — poll for it decoding
// (a fixed 700ms wait caught an empty frame under load; the image
// itself is fine and paints, verified by scripts/diag-flip-back.mjs).
await page.waitForFunction(
  () => {
    const el = document.querySelector('.collections-detail-face img');
    return !!el && el.complete && el.naturalWidth > 0;
  },
  null,
  { timeout: 10000 },
);
const backImg = await page.locator('.collections-detail-face img').first().getAttribute('src').catch(() => null);
check('flipped image is the back file', !!backImg && backImg.includes('back.webp'), backImg ?? 'no img');
await shot(page, 'v0340-05-vicki-back');

// ---- 5. Note on the card, saved. ----
await page.getByRole('button', { name: /Delights Dancers/ }).first().click();
await page.waitForTimeout(700);
await page.getByRole('button', { name: /Vicki.*open card/i }).first().click();
await page.waitForTimeout(900);
await page.locator('.collections-note textarea').fill('Restroom on the left, past the bar.');
await page.getByRole('button', { name: 'Save note' }).click();
// The "Saved" confirmation is a span, not page text — wait for it
// specifically (the footer always says "Local data saved", so a
// body-text wait would pass vacuously).
await page.locator('span.completion-saved', { hasText: 'Saved' }).waitFor({ timeout: 15000 });
check('note saves on the card', true, 'Saved state shows');

// ---- 6. Reload: collected + note persist. ----
await page.reload({ waitUntil: 'domcontentloaded' });
await page.waitForTimeout(2500);
await clickTab(page, 'Collections');
await waitForText(page, /18 sets · 480 cards · 1 found/);
await page.locator('details.collections-set summary', { hasText: 'Delights Dancers' }).first().click();
await page.waitForTimeout(900);
await page.getByRole('button', { name: /Vicki.*open card/i }).first().click();
await page.waitForTimeout(900);
text = await bodyText(page);
// The note lives in the textarea's value — innerText never shows
// it, so read the value directly.
const noteValue = await page.locator('.collections-note textarea').inputValue();
check('reload: still collected with the note', /Collected ✓/.test(text) && noteValue === 'Restroom on the left, past the bar.', 'persistence holds');
await shot(page, 'v0340-06-vicki-reloaded');

// ---- 7. Not here + undo on Emma Croydon's card. ----
await page.getByRole('button', { name: /Delights Dancers/ }).first().click();
await page.waitForTimeout(700);
await page.locator('details.collections-set summary', { hasText: 'Vice City Club De Fútbol' }).first().click();
await page.waitForTimeout(900);
await page.getByRole('button', { name: /Emma Croydon \(silver\) — open card/i }).first().click();
await page.waitForTimeout(900);
await shot(page, 'v0340-07-emma-detail');
text = await bodyText(page);
check('Emma detail offers Not here (candidate pin)', /Not here/.test(text), 'Not here present');
await page.getByRole('button', { name: /Not here/ }).first().click();
await page.waitForTimeout(1500);
text = await bodyText(page);
check('after Not here: "Pin reported — tap to undo" on the card', /Pin reported — tap to undo/.test(text), 'undo on the card, no list');
check('no fix-log section anywhere', !/Reported pins/.test(text), 'no Reported pins');
await page.getByRole('button', { name: /Pin reported — tap to undo/ }).first().click();
await page.waitForTimeout(1500);
text = await bodyText(page);
check('undo restores Not here', /Not here/.test(text) && !/Pin reported/.test(text), 'pin restored');

// ---- 8. Matcher is quiet in Settings. ----
// bodyText() slices to 6000 chars, and Settings renders below the
// fold — read the matcher section's own text instead.
await page.getByRole('button', { name: 'SETTINGS', exact: false }).first().click();
await page.waitForTimeout(1200);
await shot(page, 'v0340-08-settings-suggestions');
const matcherPanel = page.locator('.matcher-panel').first();
await matcherPanel.scrollIntoViewIfNeeded();
await page.waitForTimeout(600);
await shot(page, 'v0340-09-settings-suggestions-scrolled');
const matcherText = await matcherPanel.innerText().catch(() => '');
check('Settings holds Card suggestions', /card suggestions/i.test(matcherText), matcherText.slice(0, 120));
check('Settings suggestions show no percentages', !/% sure/.test(matcherText), 'no % sure in Settings');
await page.keyboard.press('Escape');
await page.waitForTimeout(600);

await ctx.close();
console.log('\n=== V0340 COLLECTIONS SUMMARY ===');
for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'} ${r.step} :: ${r.detail}`);
const failed = results.filter((r) => !r.ok);
console.log(failed.length ? `\n${failed.length} FAILURES` : '\nALL PASS');
process.exitCode = failed.length ? 1 : 0;
