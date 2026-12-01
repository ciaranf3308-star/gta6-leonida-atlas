/* global document */
// Minimal (d4) probe — the Remaining filter after collecting two cards.
// Lane-d-demo's full run keeps dying on a renderer OOM at the Harley
// AREA-SEARCH step (the known load-dependent crash class); this proves
// the (d4) fix itself — the filter reads .collections, not the deleted
// .journal — without the heavy map panning that kills the renderer.
// Fresh profile, port 4330.
import { launch, clickTab, waitForText } from './harness.mjs';

const { ctx, page } = await launch('v0340-d4', 'V0340D4');
await clickTab(page, 'Collections');
await waitForText(page, /18 sets · 480 cards · 0 found/);

// Collect Emma (silver) + Harley (standard) via the row checkboxes.
async function collectCard(setName, labelRe) {
  const summary = page.locator('details.collections-set summary', { hasText: setName }).first();
  if ((await page.locator('details.collections-set[open] summary', { hasText: setName }).count()) === 0) {
    await summary.click();
    await page.waitForTimeout(900);
  }
  await page.getByRole('checkbox', { name: labelRe }).first().click();
  await page.waitForTimeout(6000);
}
await collectCard('Vice City Club De Fútbol', /Mark Emma Croydon \(silver\) as collected/i);
await collectCard('Delights Dancers', /Mark Harley \(standard\) as collected/i);
await waitForText(page, /18 sets · 480 cards · 2 found/);
console.log('header after collecting Emma + Harley: 2 found');

// Remaining filter: 2533 rows, no Emma/Harley.
await page.locator('.journal-filter', { hasText: 'Remaining' }).click();
await page.waitForTimeout(1000);
const remainingLabel = await page.locator('.journal-filter', { hasText: 'Remaining' }).innerText();
const remainingBody = await page.evaluate(() => document.querySelector('.collections')?.innerText ?? '');
console.log('Remaining label:', JSON.stringify(remainingLabel));
const ok =
  remainingLabel.includes('2533') &&
  !remainingBody.includes('Emma Croydon (silver)') &&
  !remainingBody.includes('Harley');
console.log(ok ? 'D4 PASS — Remaining filter shows only what is left (2533 rows, no Emma/Harley)' : 'D4 FAIL');
await ctx.close();
process.exitCode = ok ? 0 : 1;
