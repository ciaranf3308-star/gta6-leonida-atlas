// Wider-collectibles art probe — the 44 newly bundled pictures at
// 390px DPR 2, against the production build on port 4340 (port 4330
// is held by another lane's server, so this probe serves its own
// dist there and launches against it directly instead of the shared
// harness BASE):
//   node scripts/serve-dist.mjs 4340   (in another shell first)
//   node scripts/check-wider-collectibles.mjs
//
// Fresh profile on every run. Magazines, books & comics group ->
// one pictured item per kind (readable title, book swap, tattoo,
// style, scrapbook) -> its detail shows its own bundled picture
// loaded, never the word "card". Two unpictured rows (one
// covered-by-tier repeat spot, one missing style) -> detail shows
// NO img and the per-kind empty copy "No published picture for this
// magazine yet". Uncollected rows show no <img> at all (kind glyph
// only — the picture is the reveal). Every shown picture must have
// loaded, with no console errors and no horizontal overflow.
// Screenshots land under the probe-out dir (other-collectibles-art/demos/).
import { createRequire } from 'node:module';
import { bodyText, clickTab, waitForText } from './harness.mjs';
import { rmSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { probeOut, probeProfile } from './probe-out.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const BASE = 'http://127.0.0.1:4340/gta6-leonida-atlas/';

const PROFILE = probeProfile('wider-collectibles');
rmSync(PROFILE, { recursive: true, force: true });
mkdirSync(PROFILE, { recursive: true });

const demoDir = join(probeOut('other-collectibles-art'), 'demos');
mkdirSync(demoDir, { recursive: true });

const results = [];
function check(step, ok, detail) {
  results.push({ step, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'} — ${step} — ${detail}`);
}

const ctx = await chromium.launchPersistentContext(PROFILE, {
  headless: true,
  viewport: { width: 390, height: 780 },
  deviceScaleFactor: 2,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});
const page = ctx.pages()[0] ?? (await ctx.newPage());
const errors = [];
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text());
});
page.on('pageerror', (err) => errors.push(String(err)));
const laneShot = (name) => page.screenshot({ path: join(demoDir, `${name}.png`) });

await page.goto(BASE, { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(2500);

const overflow = () =>
  page.locator('html').evaluate((el) => el.scrollWidth - el.clientWidth);

await clickTab(page, 'Collections');
await waitForText(page, /18 sets · 480 cards/);
await page.waitForTimeout(1200);

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

async function openMagazinesGroup() {
  const group = page
    .locator('details.collections-set', { hasText: 'Magazines, books & comics' })
    .first();
  // backToList re-renders Collections with the group closed, so
  // re-open it before every collect — but only if it is closed
  // (clicking an open <summary> would close it again).
  const isOpen = await group.evaluate((el) => el.open);
  if (!isOpen) {
    await group.locator('summary').first().click();
    await page.waitForTimeout(900);
  }
  return group;
}

async function collectByName(group, name) {
  const box = group.getByRole('checkbox', {
    name: new RegExp(`^Mark ${esc(name)} as collected$`, 'i'),
  });
  await box.first().click();
  await page.waitForTimeout(1500);
}

async function openDetailByName(group, name) {
  const btn = group.getByRole('button', {
    name: new RegExp(`^${esc(name)} — open magazine$`, 'i'),
  });
  await btn.first().click();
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

async function detailImgCount() {
  return page.locator('.collections-detail-face img').count();
}

async function backToList() {
  await page.getByRole('button', { name: /← Collections/ }).first().click();
  await page.waitForTimeout(900);
}

async function checkPictured(group, name, file, label) {
  group = await openMagazinesGroup();
  await collectByName(group, name);
  await openDetailByName(group, name);
  await laneShot(`wider-${label}-detail`);
  const img = await detailImg();
  check(
    `${label} detail shows its own bundled picture`,
    !!img.src && img.src.includes(file) && img.loaded,
    img.src ?? 'no img',
  );
  const text = await bodyText(page);
  check(`${label} detail never says "card"`, !/card/i.test(text), 'no card copy');
  check(`${label} detail has no back flip (no back art)`, !/Show back of/.test(text), 'no flip');
  await backToList();
}

async function checkEmpty(group, name, label) {
  group = await openMagazinesGroup();
  await collectByName(group, name);
  await openDetailByName(group, name);
  await laneShot(`wider-${label}-detail`);
  check(`${label} detail shows no img`, (await detailImgCount()) === 0, 'silhouette only');
  const text = await bodyText(page);
  check(
    `${label} detail shows the per-kind empty copy`,
    text.includes('No published picture for this magazine yet'),
    'empty copy present',
  );
  check(`${label} detail never says "card"`, !/card/i.test(text), 'no card copy');
  await backToList();
}

// ---- 1. Magazines group: uncollected rows show no <img>. ----
const magazines = await openMagazinesGroup();
check(
  'Magazines rows uncollected: no img',
  (await magazines.locator('img').count()) === 0,
  'kind glyphs only, picture is the reveal',
);
await laneShot('wider-01-magazines-uncollected');

// ---- 2-6. One pictured item per kind. ----
await checkPictured(
  magazines,
  'Dicked Down in Deep Space',
  'dicked-down-in-deep-space--front.jpg',
  'title-dicked-down',
);
await checkPictured(magazines, 'Book: Killer Prom', 'killer-prom--front.jpg', 'swap-killer-prom');
await checkPictured(
  magazines,
  'Tattoo Magazine: The Freedom Raft',
  'freedom-raft--front.jpg',
  'tattoo-freedom-raft',
);
await checkPictured(
  magazines,
  'Styling Magazine: Square Goatee (Jason)',
  'square-goatee--front.jpg',
  'style-square-goatee',
);
await checkPictured(
  magazines,
  "Book: Martha and Lyle's Scrapbook",
  'martha-and-lyles-scrapbook--front.jpg',
  'scrapbook',
);

// ---- 7. Covered-by-tier repeat spot: no picture, empty copy. ----
await checkEmpty(
  magazines,
  'Book: Dicked Down in Deep Space',
  'tier-dicked-down-repeat',
);

// ---- 8. Missing style: no picture, empty copy. ----
await checkEmpty(magazines, 'Styling Magazine: Mutton Chops', 'missing-mutton-chops');

// ---- 9. Every shown picture loaded; no overflow; no console errors. ----
const broken = await page.locator('img.collections-thumb-img:visible').evaluateAll((imgs) =>
  imgs.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.getAttribute('src')),
);
check('every shown thumb loaded', broken.length === 0, broken.join(', ') || 'all loaded');
check('no horizontal overflow', (await overflow()) === 0, `${await overflow()}px`);
check('no console errors', errors.length === 0, errors.slice(0, 3).join(' | ') || 'none');

await ctx.close();
const failed = results.filter((r) => !r.ok);
console.log(`WIDER-COLLECTIBLES PROBE: ${results.length - failed.length}/${results.length} passed`);
if (failed.length > 0) {
  for (const f of failed) console.log(`FAILED: ${f.step} — ${f.detail}`);
  process.exit(1);
}
console.log(`WIDER-COLLECTIBLES PROBE DONE — screenshots in ${demoDir}`);
