/* global document, getComputedStyle */
// Measure the card-detail hero box: is it the 5:7 portrait the CSS intends?
import { launch } from './harness.mjs';

const { ctx, page } = await launch('v0340-collections', 'V0340');
await page.locator('.bottom-nav').getByRole('button', { name: 'Collections' }).click();
await page.waitForTimeout(1200);
await page.locator('details.collections-set summary', { hasText: 'Delights Dancers' }).first().click();
await page.waitForTimeout(900);
await page.getByRole('button', { name: /Vicki.*open card/i }).first().click();
await page.waitForTimeout(1500);
const boxes = await page.evaluate(() => {
  const pick = (sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return { w: Math.round(r.width), h: Math.round(r.height), aspect: cs.aspectRatio, objectFit: cs.objectFit };
  };
  const img = document.querySelector('.collections-detail-face img');
  return {
    face: pick('.collections-detail-face'),
    figure: pick('.collections-detail-face figure'),
    img: pick('.collections-detail-face img'),
    imgNatural: img ? { w: img.naturalWidth, h: img.naturalHeight } : null,
  };
});
console.log(JSON.stringify(boxes, null, 2));
await ctx.close();
