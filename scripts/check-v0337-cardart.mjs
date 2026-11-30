/* global document */
/* Card-art acceptance demos (v0.33.7): the album at 390px DPR 2 with
   bundled art on collected cards — a set with front art, a set with
   mixed front/back/missing, a dancer set, Progress, and the
   uncollected silhouette still holding. Also asserts: no horizontal
   overflow, no console errors, every shown card photo actually loads.
   Run with: ./node_modules/.bin/tsx scripts/check-v0337-cardart.mjs
   (serves dist/ with the base-stripping preview server on 4330 first:
   node scripts/serve-v0336-preview.mjs)
   Screenshots land in hidden_files/v0337-cardart/demos/. */
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const laneDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'hidden_files', 'v0337-cardart');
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
// First launch shows the welcome sheet; take the quick start to get in.
const welcome = page.getByText('Welcome to Leonida');
if (await welcome.isVisible().catch(() => false)) {
  await page
    .locator('.welcome-quick-starts')
    .getByRole('button', { name: /^Show lootable/ })
    .click();
  await page.waitForTimeout(1500);
}
console.log('overflow after entry px:', await overflow());

// Collections → Album view.
await nav('Collections').click();
await page.getByRole('button', { name: 'Album', exact: true }).click();
await page.locator('.album').waitFor({ timeout: 30000 });
console.log('album open; overflow px:', await overflow());

async function openSet(setName) {
  const set = page.locator('.album-set', { hasText: setName }).first();
  await set.locator('summary').first().click();
  await page.waitForTimeout(400);
  return set;
}
async function collect(set, name) {
  const box = set.getByLabel(new RegExp(`^Mark ${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`));
  await box.click();
  await set
    .locator('article.album-card', { hasText: name })
    .locator('img.album-bundled-img, .album-art-empty')
    .first()
    .waitFor({ timeout: 10000 });
}

// 1. Delights — Vicki (front+back), Harley, Thelma, Tracy (fronts).
const delights = await openSet('Delights Dancers');
for (const name of ['Vicki', 'Harley', 'Thelma', 'Tracy']) await collect(delights, name);
await page.waitForTimeout(800);
const delightsImgs = await delights.locator('img.album-bundled-img').count();
console.log('Delights bundled imgs:', delightsImgs);
if (delightsImgs !== 4) throw new Error(`expected 4 Delights imgs, got ${delightsImgs}`);
await shot('01-delights-collected.png');

// 2. Los Santos Panic — mixed: Marquise (front+back), Lloyd Robinson
// (back-only), leave the rest uncollected (missing art + silhouettes).
const panic = await openSet('Los Santos Panic');
await collect(panic, 'Marquise Bernard');
await collect(panic, 'Lloyd Robinson');
await page.waitForTimeout(800);
console.log('Panic bundled imgs:', await panic.locator('img.album-bundled-img').count());
console.log('Panic back badges:', await panic.locator('.album-back-badge').count());
await shot('02-panic-mixed.png');

// 3. Nine1Nine — dancer set with found art (Jesenia Silver + Serena Gold).
const nine = await openSet('NINE1NINE Dancers');
await collect(nine, 'Jesenia (silver)');
await collect(nine, 'Serena (gold)');
await page.waitForTimeout(800);
console.log('Nine1Nine bundled imgs:', await nine.locator('img.album-bundled-img').count());
await shot('03-nine1nine-dancers.png');

// 4. Progress page.
await nav('Progress').click();
await page.waitForTimeout(1000);
console.log('Progress overflow px:', await overflow());
await shot('04-progress.png');

// 5. Flamingos — nothing collected: silhouettes only, no <img> at all.
await nav('Collections').click();
await page.getByRole('button', { name: 'Album', exact: true }).click();
const flamingos = await openSet('Vice City Flamingos');
await page.waitForTimeout(500);
const flamingoImgs = await flamingos.locator('img').count();
console.log('Flamingos imgs (must be 0):', flamingoImgs);
if (flamingoImgs !== 0) throw new Error(`Flamingos shows ${flamingoImgs} imgs uncollected`);
await shot('05-flamingos-uncollected.png');

// Every shown card photo must have loaded (naturalWidth > 0).
const broken = await page.evaluate(() =>
  [...document.querySelectorAll('img.album-bundled-img')]
    .filter((img) => !img.complete || img.naturalWidth === 0)
    .map((img) => img.getAttribute('src')),
);
console.log('broken bundled imgs:', broken.length, broken);
if (broken.length > 0) throw new Error(`broken bundled imgs: ${broken.join(', ')}`);

console.log('horizontal overflow px:', await overflow());
if ((await overflow()) > 0) throw new Error('horizontal overflow');
console.log('console errors:', errors.length, errors.slice(0, 5));
if (errors.length > 0) throw new Error(`console errors: ${errors.slice(0, 3).join(' | ')}`);
await browser.close();
console.log('CARD-ART DEMOS DONE — screenshots in hidden_files/v0337-cardart/demos/');
