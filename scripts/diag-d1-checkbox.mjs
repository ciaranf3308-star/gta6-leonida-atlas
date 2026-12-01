// D1 diagnosis probe — does the place-sheet "Mark Amber as collected"
// checkbox genuinely stay unchecked after the click, or is it a stale
// probe handle? Fresh profile, port 4336 (collections build).
// Polls the checkbox state every 250ms for 5s after the click and logs
// every transition, plus the sheet text and the Collections header.
import { chromium } from 'playwright';

const BASE = 'http://127.0.0.1:4336/gta6-leonida-atlas/';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
page.on('pageerror', (e) => console.log('PAGEERROR:', String(e).slice(0, 300)));

await page.goto(BASE, { waitUntil: 'domcontentloaded' });
await page.locator('.leaflet-tile-loaded').first().waitFor({ timeout: 30000 });
await page.waitForTimeout(1500);

// Collections -> Delights -> Amber card detail -> Show on map (opens the sheet).
await page.locator('.bottom-nav').getByRole('button', { name: 'Collections' }).click();
await page.waitForTimeout(1200);
await page.locator('details.collections-set summary', { hasText: 'Delights Dancers' }).first().click();
await page.waitForTimeout(900);
const amberRow = page.locator('.collections-row', { hasText: 'Amber' }).first();
console.log('amber row count:', await amberRow.count());
await amberRow.getByRole('button', { name: /Amber.*open card/i }).click();
await page.waitForTimeout(900);
await page.locator('.collections-detail-actions').getByRole('button', { name: 'Show on map' }).click();
await page.waitForTimeout(2500);

const box = page.locator('aside.place-sheet input[aria-label="Mark Amber as collected"]');
console.log('sheet checkbox count:', await box.count());
console.log('before click: checked =', await box.isChecked().catch((e) => `ERR ${e.message.slice(0, 120)}`),
  '| disabled =', await box.isDisabled().catch(() => '?'));

await box.evaluate((el) => el.click());

const t0 = Date.now();
let last = '';
for (let i = 0; i < 20; i++) {
  await page.waitForTimeout(250);
  const checked = await box.isChecked().catch(() => 'GONE');
  const disabled = await box.isDisabled().catch(() => '?');
  const count = await box.count();
  const sheetText = await page.locator('aside.place-sheet').innerText().catch(() => '');
  const struck = /Collected ✓/.test(sheetText);
  const state = `checked=${checked} disabled=${disabled} inputs=${count} Collected✓=${struck}`;
  if (state !== last) {
    console.log(`+${Date.now() - t0}ms`, state);
    last = state;
  }
}
console.log('final:', last);

// Does the state agree? Collections header should read 1/18 found.
await page.locator('.bottom-nav').getByRole('button', { name: 'Collections' }).click();
await page.waitForTimeout(1500);
const delights = await page.locator('details.collections-set summary', { hasText: 'Delights Dancers' }).first().innerText().catch(() => 'NOT FOUND');
console.log('delights row:', JSON.stringify(delights));

// Re-open Amber's sheet: is the checkbox checked on a fresh mount?
await page.locator('details.collections-set summary', { hasText: 'Delights Dancers' }).first().click();
await page.waitForTimeout(900);
const amberRow2 = page.locator('.collections-row', { hasText: 'Amber' }).first();
await amberRow2.getByRole('button', { name: /Amber.*open card/i }).click();
await page.waitForTimeout(900);
await page.locator('.collections-detail-actions').getByRole('button', { name: 'Show on map' }).click();
await page.waitForTimeout(2500);
const box2 = page.locator('aside.place-sheet input[aria-label="Mark Amber as collected"]');
console.log('re-opened sheet: checkbox count =', await box2.count(),
  '| checked =', await box2.isChecked().catch((e) => `ERR ${e.message.slice(0, 120)}`),
  '| disabled =', await box2.isDisabled().catch(() => '?'));
await browser.close();
console.log('DONE');
