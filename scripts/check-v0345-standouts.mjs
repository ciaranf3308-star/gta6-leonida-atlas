/* global document */
// Standouts probe — the 281-variant Standout section of the Vehicle
// Hub at 390px DPR 2, against the production build on port 4330:
//   node scripts/serve-dist.mjs 4330   (in another shell first)
//   node scripts/check-v0345-standouts.mjs
//
// Fresh profile on every run. Collections -> Vehicles -> the hub
// header reads "277 vehicles · 0 driven · 0 registered"; the
// Standouts section reads "281 standouts · 0 driven · 0 registered";
// every Standout row shows its bundled picture loaded; the
// DriveShaft Banshee detail shows its own picture, "Variant of
// Bravado Banshee", its plain-text where-to-find, and working Driven
// + Registered toggles that move the Standout counts (not the base
// counts) and survive a restart (context close + relaunch on the
// same profile). The Atlantic Volatus (a Volatus variant, derived
// non-registerable from its base) shows "Can't be registered
// in-game" and no Registered toggle. 0 console errors, 0px overflow.
// Screenshots land under the probe-out dir (vehicle-hub/demos/).
import { launch, clickTab, waitForText } from './harness.mjs';
import { rmSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { probeOut, probeProfile } from './probe-out.mjs';

const PROFILE = probeProfile('v0345-standouts');
rmSync(PROFILE, { recursive: true, force: true });
mkdirSync(PROFILE, { recursive: true });

const demoDir = join(probeOut('vehicle-hub'), 'demos');
mkdirSync(demoDir, { recursive: true });

const results = [];
function check(step, ok, detail) {
  results.push({ step, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'} — ${step} — ${detail}`);
}

const errors = [];
let page;
let ctx;
function wire(p) {
  p.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  p.on('pageerror', (err) => errors.push(String(err)));
}

const overflow = () =>
  page.locator('html').evaluate((el) => el.scrollWidth - el.clientWidth);

async function openVehicles() {
  const summary = page
    .locator('details.collections-set > summary', { hasText: '277 vehicles' })
    .first();
  await summary.click();
  await page.waitForTimeout(900);
  const opened = await page
    .locator('details.collections-set', { hasText: '277 vehicles' })
    .first()
    .evaluate((el) => el.open);
  if (!opened) throw new Error('Vehicles section did not open');
}

async function laneShot(name) {
  await page.screenshot({ path: join(demoDir, `${name}.png`) });
}

({ ctx, page } = await launch('v0345-standouts', 'V0345-SO'));
wire(page);

await clickTab(page, 'Collections');
await waitForText(page, /18 sets · 480 cards/);
await page.waitForTimeout(1200);

// ---- 1. Hub opens from Collections with live zero counts. ----
await openVehicles();
await waitForText(page, /277 vehicles · 0 driven · 0 registered/);
check(
  'hub header reads 277 vehicles · 0 driven · 0 registered',
  (await page.getByText(/277 vehicles · 0 driven · 0 registered/).count()) >= 1,
  'header live',
);
await laneShot('v0345-so-01-hub');

// ---- 2. Standouts section: own header, own counts, group chips. ----
await page.getByRole('button', { name: /Standouts · 281/ }).first().click();
await page.waitForTimeout(900);
await waitForText(page, /281 standouts · 0 driven · 0 registered/);
check(
  'Standouts section reads 281 standouts · 0 driven · 0 registered',
  (await page.getByText(/281 standouts · 0 driven · 0 registered/).count()) >= 1,
  'standout header live',
);
check(
  'Ultra-Luxe group chip shows its count',
  (await page.getByRole('button', { name: /Ultra-Luxe · 19/ }).count()) >= 1,
  'group chip present',
);
await laneShot('v0345-so-02-standouts');

// ---- 3. Every Standout row shows its bundled picture, loaded. ----
await page.evaluate(async () => {
  const scroller = document.querySelector('.sidebar-content');
  if (!scroller) return;
  for (let top = 0; top < scroller.scrollHeight; top += 400) {
    scroller.scrollTop = top;
    await new Promise((resolve) => setTimeout(resolve, 120));
  }
  scroller.scrollTop = 0;
});
await page.waitForTimeout(1500);
const thumbs = await page.locator('img.vehicle-thumb-img').evaluateAll((imgs) =>
  imgs.map((img) => ({
    src: img.getAttribute('src'),
    loaded: img.complete && img.naturalWidth > 0,
  })),
);
const brokenThumbs = thumbs.filter((thumb) => !thumb.loaded);
check('281 standout rows, each with a thumb img', thumbs.length === 281, `${thumbs.length} thumbs`);
check(
  'every standout thumb loaded',
  brokenThumbs.length === 0,
  brokenThumbs.map((thumb) => thumb.src).slice(0, 3).join(', ') || 'all loaded',
);
check(
  'thumbs are the bundled vehicle pictures',
  thumbs.every((thumb) => (thumb.src ?? '').includes('assets/vehicles/')),
  thumbs[0]?.src ?? 'no thumbs',
);

// ---- 4. DriveShaft Banshee detail: own picture, base link, toggles. ----
await page.getByRole('button', { name: /DriveShaft Famous · 8/ }).first().click();
await page.waitForTimeout(900);
await page
  .getByRole('button', { name: /DriveShaft Banshee — open vehicle/ })
  .first()
  .click();
await page.waitForTimeout(900);
const detailImg = page.locator('.vehicle-detail-img').first();
await detailImg.waitFor({ timeout: 10000 });
const detailLoaded = await detailImg.evaluate((el) => el.complete && el.naturalWidth > 0);
check(
  'Banshee detail shows its own bundled picture loaded',
  detailLoaded && (await detailImg.getAttribute('src'))?.includes('driveshaft-banshee.webp'),
  (await detailImg.getAttribute('src')) ?? 'no img',
);
const detailInView = await detailImg.evaluate((el) => {
  const rect = el.getBoundingClientRect();
  return rect.top >= 0 && rect.top < 780;
});
check(
  'Banshee detail picture is in view on open',
  detailInView,
  'picture at viewport top — the detail must not sit below the fold',
);
const detailText = await page.evaluate(() => document.body.innerText);
check(
  'Banshee detail names its base model',
  /Variant of Bravado Banshee/.test(detailText),
  'base-model link line',
);
check(
  'Banshee detail shows the plain-text where-to-find',
  /junkyard in Hamlet/.test(detailText),
  'catalogue find line, no pin',
);
check(
  'Banshee detail has Driven + Registered toggles',
  /Mark driven/.test(detailText) && /Mark registered/.test(detailText),
  'both toggles present',
);
await laneShot('v0345-so-03-banshee-detail');

// ---- 5. Mark Driven, then Registered — Standout counts move, base counts do not. ----
await page.getByRole('button', { name: /Mark DriveShaft Banshee as driven/ }).first().click();
await page.waitForTimeout(1200);
await page.getByRole('button', { name: /← Vehicles/ }).first().click();
await page.waitForTimeout(900);
await waitForText(page, /281 standouts · 1 driven · 0 registered/);
check('marking Driven moves the Standout header to 1 driven', true, '1 driven · 0 registered');
check(
  'marking a Standout does not move the base header',
  (await page.getByText(/277 vehicles · 0 driven · 0 registered/).count()) >= 1,
  'base header still 0 · 0',
);
await page.getByRole('button', { name: /Standouts · 281/ }).first().click();
await page.waitForTimeout(900);
await page.getByRole('button', { name: /DriveShaft Famous · 8/ }).first().click();
await page.waitForTimeout(900);
await page
  .getByRole('button', { name: /DriveShaft Banshee — open vehicle/ })
  .first()
  .click();
await page.waitForTimeout(900);
await page.getByRole('button', { name: /Mark DriveShaft Banshee as registered/ }).first().click();
await page.waitForTimeout(1200);
await page.getByRole('button', { name: /← Vehicles/ }).first().click();
await page.waitForTimeout(900);
await waitForText(page, /281 standouts · 1 driven · 1 registered/);
check('marking Registered moves the Standout header to 1 registered', true, '1 driven · 1 registered');
await laneShot('v0345-so-04-counts');

// ---- 6. Non-registerable Standout: no working Registered toggle. ----
await page.getByRole('button', { name: /Ultra-Luxe · 19/ }).first().click();
await page.waitForTimeout(900);
await page
  .getByRole('button', { name: /Atlantic Volatus — open vehicle/ })
  .first()
  .click();
await page.waitForTimeout(900);
const volatusText = await page.evaluate(() => document.body.innerText);
check(
  'Atlantic Volatus says it can\'t be registered',
  /Can't be registered in-game/.test(volatusText),
  'plain copy, no toggle',
);
check(
  'Atlantic Volatus has no Mark registered button',
  (await page.getByRole('button', { name: 'Mark registered' }).count()) === 0,
  'toggle absent',
);
check(
  'Atlantic Volatus can still be marked Driven',
  /Mark driven/.test(volatusText),
  'Driven is a personal mark, not gated',
);
await laneShot('v0345-so-05-nonregisterable');
await page.getByRole('button', { name: /← Vehicles/ }).first().click();
await page.waitForTimeout(900);

// ---- 7. Both marks survive a restart. ----
await ctx.close();
({ ctx, page } = await launch('v0345-standouts', 'V0345-SO-RESTART'));
wire(page);
await clickTab(page, 'Collections');
await waitForText(page, /18 sets · 480 cards/);
await openVehicles();
await page.getByRole('button', { name: /Standouts · 281/ }).first().click();
await page.waitForTimeout(900);
await waitForText(page, /281 standouts · 1 driven · 1 registered/);
check('Driven + Registered survive a restart', true, '1 driven · 1 registered after relaunch');
await laneShot('v0345-so-06-after-restart');

// ---- 8. No overflow, no console errors. ----
check('no horizontal overflow', (await overflow()) === 0, `${await overflow()}px`);
check('no console errors', errors.length === 0, errors.slice(0, 3).join(' | ') || 'none');

await ctx.close();
const failed = results.filter((r) => !r.ok);
console.log(`STANDOUTS PROBE: ${results.length - failed.length}/${results.length} passed`);
if (failed.length > 0) {
  for (const f of failed) console.log(`FAILED: ${f.step} — ${f.detail}`);
  process.exit(1);
}
console.log(`STANDOUTS PROBE DONE — screenshots in ${demoDir}`);
