// Other-collectibles art probe (v0.34.0) — the 17 bundled pictures at
// 390px DPR 2, against the production build on port 4330:
//   node scripts/serve-dist.mjs 4330   (in another shell first)
//   node scripts/check-v0340-other-collectibles.mjs
//
// Fresh profile on every run. Watches group -> collect the Kingpin
// watch -> its row thumb becomes the bundled pickup shot and its
// detail shows it; Meditation spots -> Jason's House; WAiNK landmark
// scans -> Wonder Whale. Uncollected rows show no <img> at all (kind
// glyph only — the picture is the reveal). Every shown picture must
// have loaded, with no console errors and no horizontal overflow.
// Screenshots land under the probe-out dir (other-collectibles-art/demos/).
import { launch, bodyText, clickTab, waitForText } from './harness.mjs';
import { rmSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { probeOut, probeProfile } from './probe-out.mjs';

const PROFILE = probeProfile('v0340-other-collectibles');
rmSync(PROFILE, { recursive: true, force: true });
mkdirSync(PROFILE, { recursive: true });

// Screenshots land under the goals hidden_files dir, like the
// card-art probe (probeOut base), not the repo's hidden_files.
const demoDir = join(probeOut('other-collectibles-art'), 'demos');
mkdirSync(demoDir, { recursive: true });
const laneShot = (name) => page.screenshot({ path: join(demoDir, `${name}.png`) });

const results = [];
function check(step, ok, detail) {
  results.push({ step, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'} — ${step} — ${detail}`);
}

let { ctx, page } = await launch('v0340-other-collectibles', 'V0340-OC');
const errors = [];
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text());
});
page.on('pageerror', (err) => errors.push(String(err)));

const overflow = () =>
  page.locator('html').evaluate((el) => el.scrollWidth - el.clientWidth);

await clickTab(page, 'Collections');
await waitForText(page, /18 sets · 480 cards/);
await page.waitForTimeout(1200);

async function openOtherGroup(name) {
  const group = page.locator('details.collections-set', { hasText: name }).first();
  await group.locator('summary').first().click();
  await page.waitForTimeout(900);
  return group;
}

async function collectAndOpenDetail(group, checkboxName, openName) {
  await group.getByRole('checkbox', { name: checkboxName }).first().click();
  await page.waitForTimeout(1500);
  await group.getByRole('button', { name: openName }).first().click();
  await page.waitForTimeout(900);
}

async function detailImg() {
  const img = page.locator('.collections-detail-face img').first();
  await img.waitFor({ timeout: 10000 });
  return {
    src: await img.getAttribute('src'),
    loaded: await img.evaluate((el) => el.complete && el.naturalWidth > 0),
  };
}

async function backToList() {
  await page.getByRole('button', { name: /← Collections/ }).first().click();
  await page.waitForTimeout(900);
}

// ---- 1. Watches: uncollected row shows no <img> (kind glyph only). ----
const watches = await openOtherGroup('Watches');
check(
  'Watches row uncollected: no img',
  (await watches.locator('img').count()) === 0,
  'kind glyph only, picture is the reveal',
);
await laneShot('v0340-oc-01-watches-uncollected');

// ---- 2. Collect the Kingpin watch: row thumb + detail show the shot. ----
await collectAndOpenDetail(
  watches,
  /Mark Kingpin luxury watch as collected/i,
  /Kingpin luxury watch.*open watch/i,
);
await laneShot('v0340-oc-02-watch-detail');
const watchImg = await detailImg();
check(
  'watch detail shows the bundled pickup shot',
  !!watchImg.src && watchImg.src.includes('kingpin-watch--front.jpg') && watchImg.loaded,
  watchImg.src ?? 'no img',
);
let text = await bodyText(page);
check('watch detail never says "card"', !/card/i.test(text), 'no card copy on the watch detail');
check('watch detail has no back flip (no back art)', !/Show back of/.test(text), 'no flip');
await backToList();

// ---- 3. Meditation spots: Jason's House. ----
const meditations = await openOtherGroup('Meditation spots');
check(
  'meditation rows uncollected: no img',
  (await meditations.locator('img').count()) === 0,
  'kind glyphs only',
);
await collectAndOpenDetail(
  meditations,
  /Mark Jason.s House meditation as collected/i,
  /Jason.s House meditation.*open meditation spot/i,
);
await laneShot('v0340-oc-03-meditation-detail');
const meditationImg = await detailImg();
check(
  'meditation detail shows the bundled spot shot',
  !!meditationImg.src &&
    meditationImg.src.includes('meditation-jasons-house--front.jpg') &&
    meditationImg.loaded,
  meditationImg.src ?? 'no img',
);
text = await bodyText(page);
check(
  'meditation detail never says "card"',
  !/card/i.test(text),
  'no card copy on the meditation detail',
);
await backToList();

// ---- 4. WAiNK landmark scans: Wonder Whale. ----
const scans = await openOtherGroup('WAiNK landmark scans');
await collectAndOpenDetail(
  scans,
  /Mark Wonder Whale sculpture scan as collected/i,
  /Wonder Whale sculpture scan.*open scan/i,
);
await laneShot('v0340-oc-04-scan-detail');
const scanImg = await detailImg();
check(
  'scan detail shows the bundled sculpture shot',
  !!scanImg.src && scanImg.src.includes('wonder-whale-scan--front.jpg') && scanImg.loaded,
  scanImg.src ?? 'no img',
);
text = await bodyText(page);
check('scan detail never says "card"', !/card/i.test(text), 'no card copy on the scan detail');
await backToList();

// ---- 5. Every shown picture loaded; no overflow; no console errors. ----
const broken = await page.locator('img.collections-thumb-img:visible').evaluateAll((imgs) =>
  imgs.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.getAttribute('src')),
);
check('every shown thumb loaded', broken.length === 0, broken.join(', ') || 'all loaded');
check('no horizontal overflow', (await overflow()) === 0, `${await overflow()}px`);
check('no console errors', errors.length === 0, errors.slice(0, 3).join(' | ') || 'none');

await ctx.close();
const failed = results.filter((r) => !r.ok);
console.log(`OTHER-COLLECTIBLES PROBE: ${results.length - failed.length}/${results.length} passed`);
if (failed.length > 0) {
  for (const f of failed) console.log(`FAILED: ${f.step} — ${f.detail}`);
  process.exit(1);
}
console.log(`OTHER-COLLECTIBLES PROBE DONE — screenshots in ${demoDir}`);
