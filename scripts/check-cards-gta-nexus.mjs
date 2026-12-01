/* global document */
/* Card-art acceptance probe (cards-gta-nexus lane): the 27 new gta-nexus
   fronts at 390px DPR 2 — every new face shows on its card detail once
   marked found (silhouette before), every shown photo actually loads,
   no horizontal overflow, no console errors, map tiles render.
   Run with: node scripts/serve-dist.mjs 4330   (in another shell first)
             VICEWIRE_PROBE_OUT=<worktree>/hidden_files node scripts/check-cards-gta-nexus.mjs
   Screenshots land in <probe-out>/cards-gta-nexus/demos/. The 27 records
   come from hidden_files/cards-gta-nexus/MANIFEST.json (source of truth
   for the expected front file of each slot). */
import { chromium } from 'playwright';
import { mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { probeOut } from './probe-out.mjs';

const laneDir = probeOut('cards-gta-nexus');
const demoDir = join(laneDir, 'demos');
mkdirSync(demoDir, { recursive: true });

const manifest = JSON.parse(
  readFileSync(new URL('../hidden_files/cards-gta-nexus/MANIFEST.json', import.meta.url), 'utf8'),
);
const records = manifest.manifest;
if (records.length !== 27) throw new Error(`expected 27 records, got ${records.length}`);

const SET_NAMES = {
  'vice-city-flamingos': 'Vice City Flamingos',
  'liberty-city-penetrators': 'Liberty City Penetrators',
  'delights-dancers': 'Delights Dancers',
  'jack-of-hearts-dancers': 'Jack of Hearts Dancers',
  'los-santos-corkers': 'Los Santos Corkers',
  'ed-comics-universe': 'ED Comics Universe',
  'vice-city-manatees': 'Vice City Manatees',
  'right-wing-americas-hero': "Right Wing: America's Hero",
  'americas-next-top-hooker': "America's Next Top Hooker",
  'vice-city-club-de-futbol': 'Vice City Club De Fútbol',
  'los-santos-panic': 'Los Santos Panic',
  'the-legends-of-ratface': 'The Legends of Ratface',
};

// Group the 27 by set, keeping manifest order inside each set.
const bySet = new Map();
for (const rec of records) {
  if (!bySet.has(rec.setId)) bySet.set(rec.setId, []);
  bySet.get(rec.setId).push(rec);
}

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
const tileUrls = new Set();
page.on('response', (res) => {
  if (res.url().includes('/tiles/graded/') && res.status() === 200) tileUrls.add(res.url());
});

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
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

async function openSet(setName) {
  const set = page.locator('.collections-set', { hasText: setName }).first();
  await set.locator('summary').first().click();
  await page.waitForTimeout(400);
  return set;
}
async function setIsOpen(set) {
  return (await set.locator('.collections-row').count()) > 0;
}

let n = 0;
let detailShots = 0;
for (const [setId, recs] of bySet) {
  const setName = SET_NAMES[setId];
  if (!setName) throw new Error(`no display name for set ${setId}`);
  let set = await openSet(setName);
  for (const rec of recs) {
    n += 1;
    const stem = rec.localFile.split('/').pop().replace(/-front\.webp$/, '');
    const openRe = new RegExp(`^${esc(rec.person)} \\(${esc(rec.variant)}\\) — open card$`);
    if (!(await setIsOpen(set))) set = await openSet(setName);
    // Silhouette before: open the detail uncollected.
    await set.getByRole('button', { name: openRe }).first().click();
    await page.locator('.collections-detail').waitFor({ timeout: 10000 });
    const silhouette = await page.locator('.collections-detail-face .album-silhouette').count();
    console.log(`${String(n).padStart(2, '0')} ${rec.person} (${rec.variant}): silhouette before = ${silhouette}`);
    if (silhouette !== 1) throw new Error(`${rec.slotId}: expected the silhouette before marking found, got ${silhouette}`);
    // Mark found in the detail; the bundled front must appear and load.
    await page.getByRole('button', { name: 'Mark found', exact: true }).click();
    const face = page.locator('.collections-detail-face img.album-photo').first();
    await face.waitFor({ timeout: 10000 });
    const src = (await face.getAttribute('src')) ?? '';
    const loaded = await face.evaluate((img) => img.complete && img.naturalWidth > 0);
    console.log(`   face src: ${src} | loaded: ${loaded}`);
    if (!src.includes(`${stem}-front.webp`)) {
      throw new Error(`${rec.slotId}: detail face src ${src} does not contain ${stem}-front.webp`);
    }
    if (!loaded) throw new Error(`${rec.slotId}: detail face did not load (naturalWidth 0)`);
    await shot(`${String(n).padStart(2, '0')}-${stem}.png`);
    detailShots += 1;
    // Back to the set list.
    await page.locator('.collections-back').click();
    await page.waitForTimeout(500);
  }
  // Every new card in this set now shows a bundled thumb.
  if (!(await setIsOpen(set))) set = await openSet(setName);
  const thumbs = await set.locator('img.collections-thumb-img').count();
  console.log(`${setName}: bundled thumbs ${thumbs} (expected ${recs.length})`);
  if (thumbs !== recs.length) {
    throw new Error(`${setName}: expected ${recs.length} bundled thumbs, got ${thumbs}`);
  }
  await shot(`${String(n).padStart(2, '0')}-set-${setId}.png`);
}

// Collections header counts — 27 found by now.
const headerText = await page.evaluate(() => document.body.innerText);
const headerFound = (headerText.match(/18 sets · 480 cards · (\d+) found/) ?? [])[1] ?? '?';
console.log('Collections header found:', headerFound);
if (headerFound !== '27') throw new Error(`expected 27 found in the header, got ${headerFound}`);

// Every SHOWN card photo must have loaded (naturalWidth > 0). Only
// visible thumbs count: row thumbs are lazy, and a closed set's thumbs
// never load by design (v0.34.0 collapses sets into <details>).
const broken = await page.locator('img.collections-thumb-img:visible').evaluateAll((imgs) =>
  imgs.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.getAttribute('src')),
);
console.log('broken bundled imgs:', broken.length, broken);
if (broken.length > 0) throw new Error(`broken bundled imgs: ${broken.join(', ')}`);

// Map — tiles render (graded tile responses + a screenshot to look at).
await nav('Map').click();
await page.waitForTimeout(4000);
console.log('graded tile responses (200):', tileUrls.size);
await shot('28-map.png');
if (tileUrls.size === 0) throw new Error('no graded tile responses on the map');

console.log('horizontal overflow px:', await overflow());
if ((await overflow()) > 0) throw new Error('horizontal overflow');
console.log('console errors:', errors.length, errors.slice(0, 5));
if (errors.length > 0) throw new Error(`console errors: ${errors.slice(0, 3).join(' | ')}`);
await browser.close();
console.log(`CARDS-GTA-NEXUS PROBE DONE — ${n} faces, ${detailShots} detail shots in ${demoDir}`);
