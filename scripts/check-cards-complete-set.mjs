/* global document */
/* CARDS lane (complete-the-set): the one new face — Malena (Deep Red),
   Jack of Hearts Dancers — at 390px DPR 2. Silhouette before Mark found,
   bundled picture on the row + card detail after, 0 overflow, 0 console
   errors, every shown photo actually loads.
   Run with: node scripts/check-cards-complete-set.mjs
   (serves dist/ with the base-stripping server on 4330 first:
   node scripts/serve-dist.mjs 4330)
   Screenshots land in <probe-out>/cards-complete-set/demos/. */
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { probeOut } from './probe-out.mjs';

const laneDir = probeOut('cards-complete-set');
const demoDir = join(laneDir, 'demos');
mkdirSync(demoDir, { recursive: true });

const base = `http://127.0.0.1:${process.env.CARDART_PORT ?? '4330'}/gta6-leonida-atlas/`;
const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
});
const errors = [];
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text());
});
page.on('pageerror', (err) => errors.push(String(err)));

const nav = (label) => page.locator('.bottom-nav').getByRole('button', { name: label });
const overflow = () =>
  page.locator('html').evaluate((el) => el.scrollWidth - el.clientWidth);
const shot = (name) => page.screenshot({ path: join(demoDir, name) });

await page.goto(base, { waitUntil: 'networkidle' });
const welcome = page.getByText('Welcome to Leonida');
if (await welcome.isVisible().catch(() => false)) {
  await page
    .locator('.welcome-quick-starts')
    .getByRole('button', { name: /^Show lootable/ })
    .click();
  await page.waitForTimeout(1500);
}
console.log('overflow after entry px:', await overflow());

// Collections — the sets ARE the view now (v0.34.0: no Album toggle).
await nav('Collections').click();
await page.locator('.collections').waitFor({ timeout: 30000 });
console.log('collections open; overflow px:', await overflow());

const set = page.locator('.collections-set', { hasText: 'Jack of Hearts Dancers' }).first();
await set.locator('summary').first().click();
await page.waitForTimeout(400);

// Malena (Deep Red) — the row and its checkbox.
const box = set.getByLabel(/^Mark Malena \(Deep Red\)/);
const row = box.locator('xpath=ancestor::li[contains(@class, "collections-row")]');

// 1. Before Mark found: silhouette only, no <img> in the row.
const beforeImgs = await row.locator('img').count();
console.log('Malena row imgs before Mark found (must be 0):', beforeImgs);
if (beforeImgs !== 0) throw new Error(`Malena shows ${beforeImgs} imgs uncollected`);
await shot('01-malena-uncollected.png');

// 2. Mark found: the row thumb becomes the bundled Malena picture.
await box.click();
await row.locator('img.collections-thumb-img').first().waitFor({ timeout: 10000 });
await page.waitForTimeout(800);
await row.scrollIntoViewIfNeeded();
await page.waitForTimeout(300);
const thumbSrc = await row.locator('img.collections-thumb-img').first().getAttribute('src');
const thumbOk = await row
  .locator('img.collections-thumb-img')
  .first()
  .evaluate((img) => img.complete && img.naturalWidth > 0);
console.log('Malena thumb src:', thumbSrc, '| loaded:', thumbOk);
if (!(thumbSrc ?? '').includes('malena--deep-red-front.jpg')) {
  throw new Error(`Malena thumb is not the Deep Red face: ${thumbSrc}`);
}
if (!thumbOk) throw new Error('Malena thumb did not load');
await shot('02-malena-found.png');

// 3. Card detail: the face shows with the reveal, and the header counts 1 found.
await set.getByRole('button', { name: /Malena \(Deep Red\).*open card/i }).first().click();
await page.waitForTimeout(900);
const detailSrc = await page.locator('.collections-detail-face img').first().getAttribute('src');
const detailOk = await page
  .locator('.collections-detail-face img')
  .first()
  .evaluate((img) => img.complete && img.naturalWidth > 0);
console.log('Malena detail face src:', detailSrc, '| loaded:', detailOk);
if (!(detailSrc ?? '').includes('malena--deep-red-front.jpg')) {
  throw new Error(`Malena detail is not the Deep Red face: ${detailSrc}`);
}
if (!detailOk) throw new Error('Malena detail face did not load');
const detailText = await page.evaluate(() => document.body.innerText);
if (!detailText.includes('Malena')) throw new Error('Malena detail does not name Malena');
// Per-set count is the header now (v0.34.0 dropped the old
// "18 sets · 480 cards · N found" line): 1 of 36 found in this set.
if (!detailText.includes('1 / 36 found')) {
  throw new Error('Malena detail does not show 1 / 36 found');
}
await shot('03-malena-detail.png');

console.log('horizontal overflow px:', await overflow());
if ((await overflow()) > 0) throw new Error('horizontal overflow');
console.log('console errors:', errors.length, errors.slice(0, 5));
if (errors.length > 0) throw new Error(`console errors: ${errors.slice(0, 3).join(' | ')}`);
await browser.close();
console.log('CARDS-COMPLETE-SET PROBE DONE — screenshots in hidden_files/cards-complete-set/demos/');
