// Watches pictures probe (v0.34.3, extended v0.34.4) — the 31 bundled Loot Map watch
// pictures at 390px DPR 2, against the production build on port 4330:
//   node scripts/serve-dist.mjs 4330   (in another shell first)
//   node scripts/check-watches-pictures.mjs
//
// Fresh profile on every run. Watches group -> collect each of the
// 31 bundled pins -> its detail shows its pickup shot (loaded,
// no "card" copy, no overflow); the picture-less pin 002 -> its
// detail shows the honest empty copy and no <img> at all. Every
// shown picture must have loaded, with no console errors and no
// horizontal overflow. Screenshots land under the probe-out dir
// (watches-pictures/demos/). The 4 v0.34.4 model matches (007, 014,
// 015, gtatown-safe) show the shared shot of their model in the
// detail — the probe asserts the shared file loads; the model-match
// note lives on each record in the manifest/generated file (the
// detail UI shows only the picture, no note text — same as the
// v0.34.3 model matches 003/034/035) and is asserted in the unit test.
import { launch, bodyText, clickTab, waitForText } from './harness.mjs';
import { rmSync, mkdirSync, readFileSync } from 'node:fs';
import { join, resolve, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { probeOut, probeProfile } from './probe-out.mjs';

const PROFILE = probeProfile('watches-pictures');
rmSync(PROFILE, { recursive: true, force: true });
mkdirSync(PROFILE, { recursive: true });

const demoDir = join(probeOut('watches-pictures'), 'demos');
mkdirSync(demoDir, { recursive: true });
const laneShot = (name) => page.screenshot({ path: join(demoDir, `${name}.png`) });

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(
  readFileSync(resolve(repoRoot, 'scripts', 'other-collectibles-art-manifest.json'), 'utf8'),
);
// The 31 bundled Loot Map watch pins, in pin order.
const PINS = manifest.resolved
  .filter(
    (r) =>
      r.kind === 'watch' &&
      (r.itemId.startsWith('collectible:fbrito-luxury-watch-') ||
        r.itemId === 'collectible:gtatown-safe-luxury-watch-inside'),
  )
  .sort((a, b) => a.itemId.localeCompare(b.itemId));

const results = [];
function check(step, ok, detail) {
  results.push({ step, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'} — ${step} — ${detail}`);
}

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

let { ctx, page } = await launch('watches-pictures', 'WATCHES');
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

async function watchesGroup() {
  const group = page.locator('details.collections-set', { hasText: 'Watches' }).first();
  const open = await group.evaluate((el) => el.open);
  if (!open) {
    await group.locator('summary').first().click();
    await page.waitForTimeout(900);
  }
  return group;
}

async function collectAndOpenDetail(group, title, idx) {
  // Checkbox aria-label: "Mark <name> as collected"; open button:
  // "<name> — open watch" (loot items carry no variant suffix).
  // Several pins share one name (e.g. three "Luxury Watch (safe)"),
  // so idx is the pin's index among same-name rows in the group
  // order (db insertion order — see the lane's list-watch-order run).
  // The checkbox label flips after collection ("as collected" ->
  // "as not collected"), so match either: the nth index counts all
  // same-name rows, collected or not.
  await group
    .getByRole('checkbox', { name: new RegExp(`^Mark ${esc(title)} as (not )?collected$`) })
    .nth(idx)
    .click();
  await page.waitForTimeout(1500);
  await group
    .getByRole('button', { name: new RegExp(`^${esc(title)} — open watch$`) })
    .nth(idx)
    .click();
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

// ---- 1. Watches group: uncollected rows show no <img>. ----
let group = await watchesGroup();
check(
  'Watches rows uncollected: no img',
  (await group.locator('img').count()) === 0,
  'kind glyphs only, picture is the reveal',
);
await laneShot('watches-00-group-uncollected');

// ---- 2. Each bundled pin: collect -> detail shows its own shot. ----
// Index among same-name rows in the Watches group (db order):
// "Luxury Watch: B&G Ark Royal Ashore": 003=0, 016=1;
// "Luxury Watch (safe)": 008=0, 018=1;
// "Luxury Watch: B&G Ark Royal Quantum": 023=0, 024=1;
// "Luxury Watch: Crowex Ambassador": 004=0, 027=1, 029=2; all others 0.
// (014's name is "B&G Ark Royal Quantum" — no "Luxury Watch:" prefix —
// so it is NOT in 023/024's same-name group; 015 and 007 are unique too.)
const SAME_NAME_INDEX = {
  '016': 1,
  '018': 1,
  '024': 1,
  '027': 1,
  '029': 2,
};
for (const pin of PINS) {
  const nnn =
    pin.itemId === 'collectible:gtatown-safe-luxury-watch-inside'
      ? 'gtatown-safe'
      : pin.itemId.split('-').pop();
  const file = basename(pin.localFile);
  group = await watchesGroup();
  await collectAndOpenDetail(group, pin.title, SAME_NAME_INDEX[nnn] ?? 0);
  await laneShot(`watch-${nnn}-detail`);
  let imgOk = false;
  let imgDetail;
  try {
    const img = await detailImg();
    imgOk = !!img.src && img.src.includes(file) && img.loaded;
    imgDetail = img.src ?? 'no img';
  } catch {
    imgDetail = 'img never appeared';
  }
  check(`pin ${nnn} detail shows its pickup shot`, imgOk, imgDetail);
  const text = await bodyText(page);
  check(`pin ${nnn} detail never says "card"`, !/card/i.test(text), 'no card copy');
  const ov = await overflow();
  check(`pin ${nnn} detail has no overflow`, ov === 0, `${ov}px`);
  await backToList();
}

// ---- 3. Picture-less pin 002: collected detail shows the empty copy, no img. ----
group = await watchesGroup();
await collectAndOpenDetail(group, 'Luxury Watch · Capri', 0);
await laneShot('watch-002-empty-detail');
check(
  'pin 002 detail shows no img',
  (await page.locator('.collections-detail-face img').count()) === 0,
  'honest empty slot, no picture to show',
);
const emptyText = await bodyText(page);
check(
  'pin 002 detail says no published picture for this watch yet',
  /No published picture for this watch yet/.test(emptyText),
  'empty copy, per-kind',
);
check('pin 002 detail never says "card"', !/card/i.test(emptyText), 'no card copy');
await backToList();

// ---- 4. Every shown picture loaded; no overflow; no console errors. ----
const broken = await page.locator('img.collections-thumb-img:visible').evaluateAll((imgs) =>
  imgs.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.getAttribute('src')),
);
check('every shown thumb loaded', broken.length === 0, broken.join(', ') || 'all loaded');
check('no horizontal overflow', (await overflow()) === 0, `${await overflow()}px`);
check('no console errors', errors.length === 0, errors.slice(0, 3).join(' | ') || 'none');

await ctx.close();
const failed = results.filter((r) => !r.ok);
console.log(`WATCHES PICTURES PROBE: ${results.length - failed.length}/${results.length} passed`);
if (failed.length > 0) {
  for (const f of failed) console.log(`FAILED: ${f.step} — ${f.detail}`);
  process.exit(1);
}
console.log(`WATCHES PICTURES PROBE DONE — screenshots in ${demoDir}`);
