/* global document */
// Vehicle Hub probe (v0.34.4) — the 277-vehicle catalogue at 390px
// DPR 2, against the production build on port 4330:
//   node scripts/serve-dist.mjs 4330   (in another shell first)
//   node scripts/check-v0344-vehicle-hub.mjs
//
// Fresh profile on every run. Collections -> Vehicles -> the hub
// header reads "277 vehicles · 0 driven · 0 registered"; every car
// row shows its bundled picture loaded; Bikes chip + Muscle sub-chip
// filter; the '19 Bravado Buffalo detail shows its picture, its
// plain-text where-to-find, and working Driven + Registered toggles
// that move the header counts and survive a restart (context close +
// relaunch on the same profile). The Reynolds Kit Car shows "Can't be
// registered in-game" and no Registered toggle. 0 console errors,
// 0px overflow. Screenshots land under the probe-out dir
// (vehicle-hub/demos/).
import { launch, clickTab, waitForText } from './harness.mjs';
import { rmSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { probeOut, probeProfile } from './probe-out.mjs';

const PROFILE = probeProfile('v0344-vehicle-hub');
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
  // Match the summary itself, on the count phrase that lives in one
  // text node: hasText 'Vehicles' alone also matches the "Other
  // collectibles" group (one of its 1,757 rows contains the word),
  // which sits before the hub in the DOM — .first() would open the
  // wrong group and the hub would stay closed. And a phrase spanning
  // the name span and the count span never matches: the JSX newline
  // between the spans breaks the substring.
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

({ ctx, page } = await launch('v0344-vehicle-hub', 'V0344-VH'));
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
check(
  'hub counts line appears once (no doubled header)',
  (await page.getByText(/277 vehicles · 0 driven · 0 registered/).count()) === 1,
  'summary only — the hub list does not repeat it',
);
await laneShot('v0344-vh-01-hub');

// ---- 2. Every car row shows its bundled picture, loaded. ----
// Lazy <img>s below the fold only load once scrolled into view, so
// walk the list down in steps (a jump to the last row would skip the
// middle pictures) and back to the top before checking.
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
check('157 car rows, each with a thumb img', thumbs.length === 157, `${thumbs.length} thumbs`);
check(
  'every car thumb loaded',
  brokenThumbs.length === 0,
  brokenThumbs.map((thumb) => thumb.src).slice(0, 3).join(', ') || 'all loaded',
);
check(
  'thumbs are the bundled vehicle pictures',
  thumbs.every((thumb) => (thumb.src ?? '').includes('assets/vehicles/')),
  thumbs[0]?.src ?? 'no thumbs',
);

// ---- 3. Category + sub-class chips filter. ----
await page.getByRole('button', { name: /Bikes · 29/ }).first().click();
await page.waitForTimeout(900);
await waitForText(page, /'72 Dinka Enduro/);
check('Bikes chip shows bikes', true, "'72 Dinka Enduro in view");
await page.getByRole('button', { name: /Cars · 157/ }).first().click();
await page.waitForTimeout(900);
await page.getByRole('button', { name: /Muscle · 26/ }).first().click();
await page.waitForTimeout(900);
await waitForText(page, /Vapid Dominator/);
check('Muscle sub-chip shows muscle cars', true, 'Vapid Dominator in view');
await page.getByRole('button', { name: /All cars/ }).first().click();
await page.waitForTimeout(900);

// ---- 4. Buffalo detail: picture, plain-text location, toggles. ----
await page
  .getByRole('button', { name: /'19 Bravado Buffalo — open vehicle/ })
  .first()
  .click();
await page.waitForTimeout(900);
const detailImg = page.locator('.vehicle-detail-img').first();
await detailImg.waitFor({ timeout: 10000 });
const detailLoaded = await detailImg.evaluate((el) => el.complete && el.naturalWidth > 0);
check(
  'Buffalo detail shows its bundled picture loaded',
  detailLoaded && (await detailImg.getAttribute('src'))?.includes('19-bravado-buffalo.webp'),
  (await detailImg.getAttribute('src')) ?? 'no img',
);
const detailInView = await detailImg.evaluate((el) => {
  const rect = el.getBoundingClientRect();
  return rect.top >= 0 && rect.top < 780;
});
check(
  'Buffalo detail picture is in view on open',
  detailInView,
  'picture at viewport top — the detail must not sit below the fold',
);
const detailText = await page.evaluate(() => document.body.innerText);
check(
  'Buffalo detail shows the plain-text where-to-find',
  /parked mostly around Ocean Beach/.test(detailText),
  'catalogue intro paragraph, no pin',
);
check(
  'Buffalo detail has Driven + Registered toggles',
  /Mark driven/.test(detailText) && /Mark registered/.test(detailText),
  'both toggles present',
);
await laneShot('v0344-vh-02-buffalo-detail');

// ---- 5. Mark Driven, then Registered — header counts move. ----
await page.getByRole('button', { name: /Mark '19 Bravado Buffalo as driven/ }).first().click();
await page.waitForTimeout(1200);
await page.getByRole('button', { name: /← Vehicles/ }).first().click();
await page.waitForTimeout(900);
await waitForText(page, /277 vehicles · 1 driven · 0 registered/);
check('marking Driven moves the header to 1 driven', true, '1 driven · 0 registered');
await page
  .getByRole('button', { name: /'19 Bravado Buffalo — open vehicle/ })
  .first()
  .click();
await page.waitForTimeout(900);
await page.getByRole('button', { name: /Mark '19 Bravado Buffalo as registered/ }).first().click();
await page.waitForTimeout(1200);
await page.getByRole('button', { name: /← Vehicles/ }).first().click();
await page.waitForTimeout(900);
await waitForText(page, /277 vehicles · 1 driven · 1 registered/);
check('marking Registered moves the header to 1 registered', true, '1 driven · 1 registered');
await laneShot('v0344-vh-03-counts');

// ---- 6. Non-registerable model: no working Registered toggle. ----
await page.getByRole('button', { name: /Sports · 13/ }).first().click();
await page.waitForTimeout(900);
await page
  .getByRole('button', { name: /Reynolds Kit Car — open vehicle/ })
  .first()
  .click();
await page.waitForTimeout(900);
const kitText = await page.evaluate(() => document.body.innerText);
check(
  'Reynolds Kit Car says it can\'t be registered',
  /Can't be registered in-game/.test(kitText),
  'plain copy, no toggle',
);
check(
  'Reynolds Kit Car has no Mark registered button',
  (await page.getByRole('button', { name: 'Mark registered' }).count()) === 0,
  'toggle absent',
);
check(
  'Reynolds Kit Car can still be marked Driven',
  /Mark driven/.test(kitText),
  'Driven is a personal mark, not gated',
);
await laneShot('v0344-vh-04-nonregisterable');
await page.getByRole('button', { name: /← Vehicles/ }).first().click();
await page.waitForTimeout(900);

// ---- 7. Both marks survive a restart. ----
await ctx.close();
({ ctx, page } = await launch('v0344-vehicle-hub', 'V0344-VH-RESTART'));
wire(page);
await clickTab(page, 'Collections');
await waitForText(page, /18 sets · 480 cards/);
await openVehicles();
await waitForText(page, /277 vehicles · 1 driven · 1 registered/);
check('Driven + Registered survive a restart', true, '1 driven · 1 registered after relaunch');
await laneShot('v0344-vh-05-after-restart');

// ---- 8. No overflow, no console errors. ----
check('no horizontal overflow', (await overflow()) === 0, `${await overflow()}px`);
check('no console errors', errors.length === 0, errors.slice(0, 3).join(' | ') || 'none');

await ctx.close();
const failed = results.filter((r) => !r.ok);
console.log(`VEHICLE-HUB PROBE: ${results.length - failed.length}/${results.length} passed`);
if (failed.length > 0) {
  for (const f of failed) console.log(`FAILED: ${f.step} — ${f.detail}`);
  process.exit(1);
}
console.log(`VEHICLE-HUB PROBE DONE — screenshots in ${demoDir}`);
