// Flip check: does the card-back image actually paint after the flip?
// Reuses the v0340 probe profile (Vicki collected). Port 4330.
import { launch, shot } from './harness.mjs';

const { ctx, page } = await launch('v0340-collections', 'V0340');
await page.locator('.bottom-nav').getByRole('button', { name: 'Collections' }).click();
await page.waitForTimeout(1200);
await page.locator('details.collections-set summary', { hasText: 'Delights Dancers' }).first().click();
await page.waitForTimeout(900);
await page.getByRole('button', { name: /Vicki.*open card/i }).first().click();
await page.waitForTimeout(900);
const img = page.locator('.collections-detail-face img').first();
console.log('front naturalWidth:', await img.evaluate((el) => el.naturalWidth).catch(() => 'ERR'));
await page.getByRole('button', { name: 'Show back of card' }).first().click();
await page.waitForTimeout(2500);
const back = page.locator('.collections-detail-face img').first();
const src = await back.getAttribute('src');
const nw = await back.evaluate((el) => el.naturalWidth).catch(() => 'ERR');
const complete = await back.evaluate((el) => el.complete).catch(() => 'ERR');
console.log('back src:', src);
console.log('back naturalWidth:', nw, '| complete:', complete);
await shot(page, 'v0340-10-vicki-back-recheck');
await ctx.close();
console.log(nw > 0 && complete ? 'BACK PAINTS' : 'BACK MISSING');
