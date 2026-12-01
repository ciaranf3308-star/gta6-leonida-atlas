/* global document, window */
// CARDS-17 faces probe — Worker C (phone probe), 2026-12-01.
// Proves each of the 16 new bundled card faces, at 390px DPR 2, against
// the cards-17-faces worktree dist served at the real subpath:
//   node scripts/serve-dist.mjs 4331          (from the worktree root)
//   node hidden_files/cards-17-faces/probe/check-cards-17-faces.mjs
// Fresh profile on every run. For each face: uncollected row shows the
// silhouette (no img), mark found, detail shows the card's OWN bundled
// picture (src contains the expected file, naturalWidth > 0), header +
// set counts move by one. Then a Map-tab tile sanity check.
// Screenshots + results.json land in hidden_files/cards-17-faces/probe/.
import { chromium } from 'playwright';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, basename, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = dirname(dirname(dirname(dirname(fileURLToPath(import.meta.url)))));
const OUT = join(repoRoot, 'hidden_files', 'cards-17-faces', 'probe');
const SHOTS = join(OUT, 'shots');
const PROFILE = join(OUT, 'profile-cards-17');
rmSync(PROFILE, { recursive: true, force: true });
mkdirSync(SHOTS, { recursive: true });

const PORT = process.env.CARDS17_PORT ?? '4331';
const BASE = `http://127.0.0.1:${PORT}/gta6-leonida-atlas/`;

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// slotId, set, person, variant, expected bundled file basename
const FACES = [
  ['vice-city-flamingos:angel-cienfuegos:pink', 'Vice City Flamingos', 'Angel Cienfuegos', 'pink', 'vice-city-flamingos--angel-cienfuegos--pink-front.jpg'],
  ['vice-city-flamingos:charlie-spears:standard', 'Vice City Flamingos', 'Charlie Spears', 'standard', 'vice-city-flamingos--charlie-spears--standard-front.webp'],
  ['vice-city-flamingos:jude-flores:standard', 'Vice City Flamingos', 'Jude Flores', 'standard', 'vice-city-flamingos--jude-flores--standard-front.jpg'],
  ['vice-city-flamingos:julian-cruz:bronze', 'Vice City Flamingos', 'Julian Cruz', 'bronze', 'vice-city-flamingos--julian-cruz--bronze-front.jpg'],
  ['vice-city-flamingos:sammy-woodsworth:standard', 'Vice City Flamingos', 'Sammy Woodsworth', 'standard', 'vice-city-flamingos--sammy-woodsworth--standard-front.jpg'],
  ['americas-next-top-hooker:drake:silver', "America's Next Top Hooker", 'Drake', 'silver', 'americas-next-top-hooker--drake--silver-front.jpg'],
  ['right-wing-americas-hero:immigrantasma:red', "Right Wing: America's Hero", 'Immigrantasma', 'red', 'right-wing-americas-hero--immigrantasma--red-front.jpg'],
  ['right-wing-americas-hero:president-blunt:blue', "Right Wing: America's Hero", 'President Blunt', 'blue', 'right-wing-americas-hero--president-blunt--blue-front.jpg'],
  ['right-wing-americas-hero:president-blunt:red', "Right Wing: America's Hero", 'President Blunt', 'red', 'right-wing-americas-hero--president-blunt--red-front.jpg'],
  ['right-wing-americas-hero:right-wing:white', "Right Wing: America's Hero", 'Right Wing', 'white', 'right-wing-americas-hero--right-wing--white-front.jpg'],
  ['liberty-city-penetrators:remy-herbert:bright-orange', 'Liberty City Penetrators', 'Remy Herbert', 'Bright Orange', 'liberty-city-penetrators--remy-herbert--bright-orange-front.jpg'],
  ['ed-comics-universe:right-wing:bronze', 'Ed Comics Universe', 'Right Wing', 'bronze', 'ed-comics-universe--right-wing--bronze-front.jpg'],
  ['ed-comics-universe:side-effect:light-blue', 'Ed Comics Universe', 'Side Effect', 'Light Blue', 'ed-comics-universe--side-effect--light-blue-front.jpg'],
  ['the-legends-of-ratface:diddler:blue', 'The Legends of Ratface', 'Diddler', 'blue', 'the-legends-of-ratface--diddler--blue-front.jpg'],
  ['the-legends-of-ratface:the-ratster:purple', 'The Legends of Ratface', 'The Ratster', 'purple', 'the-legends-of-ratface--the-ratster--purple-front.jpg'],
  ['liberty-city-swingers:ichiro-yamada:silver', 'Liberty City Swingers', 'Ichiro Yamada', 'silver', 'liberty-city-swingers--ichiro-yamada--silver-front.jpg'],
];

const results = [];
function check(step, ok, detail) {
  results.push({ step, ok, detail: String(detail ?? '') });
  console.log(`${ok ? 'PASS' : 'FAIL'} — ${step} — ${detail ?? ''}`);
}

const ctx = await chromium.launchPersistentContext(PROFILE, {
  headless: true,
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});
const page = ctx.pages()[0] ?? (await ctx.newPage());
const errors = [];
const failedReqs = [];
const tileReqs = { ok: 0, failed: 0, failedUrls: [] };
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(String(e)));
page.on('requestfailed', (r) => {
  failedReqs.push(`${r.url()} :: ${r.failure()?.errorText ?? ''}`);
  if (r.url().includes('/tiles/graded/')) { tileReqs.failed++; tileReqs.failedUrls.push(r.url()); }
});
page.on('response', (r) => {
  if (r.url().includes('/tiles/graded/') && r.status() === 200) tileReqs.ok++;
  if (r.url().includes('/tiles/graded/') && r.status() >= 400) { tileReqs.failed++; tileReqs.failedUrls.push(`${r.url()} :: HTTP ${r.status()}`); }
});

const overflow = () => page.locator('html').evaluate((el) => el.scrollWidth - el.clientWidth);
const shot = (name) => page.screenshot({ path: join(SHOTS, name) });
const nav = (label) => page.locator('.bottom-nav').getByRole('button', { name: label, exact: true });
const headerFound = async () => {
  const t = await page.evaluate(() => document.body.innerText);
  return (t.match(/18 sets · 480 cards · (\d+) found/) ?? [])[1] ?? '?';
};

await page.goto(BASE, { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);
check('app loads at subpath', await page.locator('.bottom-nav').count() === 1, await page.title());
check('no overflow on entry', (await overflow()) === 0, `${await overflow()}px`);
await shot('00-home.png');

await nav('Collections').click();
await page.locator('.collections').waitFor({ timeout: 30000 });
await page.waitForTimeout(1200);
check('collections header 0 found at start', (await headerFound()) === '0', `found=${await headerFound()}`);
check('no overflow on collections', (await overflow()) === 0, `${await overflow()}px`);

async function openSet(setName) {
  const set = page.locator('.collections-set', { hasText: setName }).first();
  const open = await set.evaluate((el) => el.open).catch(() => false);
  if (!open) {
    await set.locator('summary').first().click();
    await page.waitForTimeout(700);
  }
  return set;
}
const setSummaryText = (set) => set.locator('summary').first().innerText().then((t) => t.replace(/\s+/g, ' ').trim());
const setFound = async (set) => {
  const t = await setSummaryText(set);
  return (t.match(/(\d+)\s*\/\s*(\d+)\s*found/) ?? [])[0] ?? t;
};

const bySet = new Map();
for (const f of FACES) {
  if (!bySet.has(f[1])) bySet.set(f[1], []);
  bySet.get(f[1]).push(f);
}

for (const [setName, faces] of bySet) {
  const set = await openSet(setName);
  const before = await setFound(set);
  await shot(`set-${setName.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}-uncollected.png`);
  for (const [slot, , person, variant, file] of faces) {
    const label = `${person} (${variant})`;
    const slug = `${person}-${variant}`.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
    // 1. Uncollected: silhouette, no img in the row.
    const box = set.getByLabel(new RegExp(`^Mark ${esc(label)} as (not )?collected$`));
    const row = box.locator('xpath=ancestor::li[contains(@class, "collections-row")]');
    const rowImgs = await row.locator('img').count();
    const rowSil = await row.locator('.collections-thumb-silhouette').count();
    check(`${label}: silhouette while uncollected`, rowImgs === 0 && rowSil === 1, `imgs=${rowImgs} silhouette=${rowSil}`);
    // 2. Mark found.
    const foundBefore = await headerFound();
    await box.click();
    await page.waitForTimeout(1500);
    const foundAfter = await headerFound();
    check(`${label}: header count moves +1`, Number(foundAfter) === Number(foundBefore) + 1, `${foundBefore} -> ${foundAfter}`);
    // 3. Open detail: own picture, loaded.
    await set.getByRole('button', { name: new RegExp(`^${esc(label)} — open card$`) }).first().click();
    await page.waitForTimeout(1000);
    const img = page.locator('.collections-detail-face img').first();
    let imgOk = false, imgDetail = 'img never appeared';
    try {
      await img.waitFor({ timeout: 10000 });
      const src = await img.getAttribute('src');
      const loaded = await img.evaluate((el) => el.complete && el.naturalWidth > 0);
      const dims = await img.evaluate((el) => `${el.naturalWidth}x${el.naturalHeight}`);
      imgOk = !!src && src.includes(file) && loaded;
      imgDetail = `${src} loaded=${loaded} ${dims}`;
    } catch { /* imgDetail stays */ }
    check(`${label}: detail shows its OWN picture`, imgOk, imgDetail);
    const detailSil = await page.locator('.collections-detail-face .album-silhouette').count();
    check(`${label}: detail is not a silhouette`, detailSil === 0, `silhouette count=${detailSil}`);
    const ov = await overflow();
    check(`${label}: detail has no overflow`, ov === 0, `${ov}px`);
    await shot(`face-${slug}-detail.png`);
    // 4. Back to the set list.
    await page.getByRole('button', { name: new RegExp(`^← ${esc(setName)}$`) }).first().click();
    await page.waitForTimeout(800);
  }
  const after = await setFound(set);
  check(`${setName}: set count moved by ${faces.length}`, after !== before, `${before} -> ${after}`);
}

check('header shows 16 found at end', (await headerFound()) === '16', `found=${await headerFound()}`);
check('no overflow on collections end', (await overflow()) === 0, `${await overflow()}px`);
await shot('99-collections-16-found.png');

// ---- Map tab tile sanity ----
await nav('Map').click();
await page.waitForTimeout(5000);
await shot('map.png');
const mapText = await page.evaluate(() => document.body.innerText);
check('map tab renders', /Leonida|Vice/i.test(mapText), 'map chrome present');
check('map tiles loaded (200s)', tileReqs.ok > 0, `${tileReqs.ok} tile responses OK`);
check('map tiles: 0 failed', tileReqs.failed === 0, tileReqs.failedUrls.slice(0, 3).join(' | ') || 'none failed');
check('no overflow on map', (await overflow()) === 0, `${await overflow()}px`);

// ---- Global gates ----
const broken = await page.locator('img.collections-thumb-img:visible').evaluateAll((imgs) =>
  imgs.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.getAttribute('src')),
).catch(() => []);
check('every shown thumb loaded', broken.length === 0, broken.join(', ') || 'all loaded');
check('no console errors (whole run)', errors.length === 0, errors.slice(0, 5).join(' | ') || 'none');
check('no failed requests (whole run)', failedReqs.length === 0, failedReqs.slice(0, 5).join(' | ') || 'none');

await ctx.close();
const failed = results.filter((r) => !r.ok);
writeFileSync(join(OUT, 'results.json'), JSON.stringify({ results, tileReqs, errors, failedReqs }, null, 2));
console.log(`CARDS-17 PROBE: ${results.length - failed.length}/${results.length} passed`);
if (failed.length > 0) {
  for (const f of failed) console.log(`FAILED: ${f.step} — ${f.detail}`);
  process.exit(1);
}
console.log(`CARDS-17 PROBE DONE — screenshots in ${SHOTS}`);
