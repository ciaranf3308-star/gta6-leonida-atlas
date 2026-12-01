/* global indexedDB */
// Demo A — one card collected (step-9 re-run).
// Fresh profile -> restore seed v3 -> collect Vicki via Collections ->
// set row + header move per card -> Ask (key-blocked,
// honest-refusal behaviour recorded) -> restart -> export -> wipe ->
// restore with original `at`.
import { launch, shot, bodyText, clickTab, closeDialog, waitForText } from './harness.mjs';
import { readFileSync } from 'node:fs';

const SEED =
  '/home/hatch/workspace/goals/gta-6-leonida-map-spoiler-free-pwa/hidden_files/v032-demos/seed-v3-backup.json';
const EXPORT_PATH =
  '/home/hatch/workspace/goals/gta-6-leonida-map-spoiler-free-pwa/hidden_files/v032-demos/demo-a-export.json';
const EXPORT_PATH2 =
  '/home/hatch/workspace/goals/gta-6-leonida-map-spoiler-free-pwa/hidden_files/v032-demos/demo-a-export2.json';
const results = [];
function check(step, ok, detail) {
  results.push({ step, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'} — ${step} — ${detail}`);
}

async function openBackupDialog(page) {
  await clickTab(page, 'Collections');
  await page.getByRole('button', { name: 'SETTINGS', exact: false }).first().click();
  await page.waitForTimeout(900);
  await page.getByRole('button', { name: /Back up my ViceWire/i }).first().click();
  await page.waitForTimeout(900);
}

async function restoreFile(page, path, shotName) {
  await openBackupDialog(page);
  await shot(page, shotName + '-dialog');
  await page.locator('#backup-file').setInputFiles(path);
  await page.waitForTimeout(1500);
  await shot(page, shotName + '-preview');
  const merge = page.getByRole('button', { name: /Merge backup/i });
  if (await merge.count()) {
    await merge.click();
    await waitForText(page, /Backup merged/, 30000);
    await shot(page, shotName + '-merged');
  } else {
    console.log('NO Merge backup button');
  }
  await closeDialog(page);
}

async function readLogCount(page) {
  return page.evaluate(
    () =>
      new Promise((resolve) => {
        const req = indexedDB.open('leonida-atlas');
        req.onsuccess = () => {
          const tx = req.result.transaction('completionRecords', 'readonly');
          const all = tx.objectStore('completionRecords').getAll();
          all.onsuccess = () => resolve((all.result || []).length);
          all.onerror = () => resolve(-1);
        };
        req.onerror = () => resolve(-1);
      }),
  );
}

async function progressSnapshot(page) {
  // v0.34.0: the Progress dashboard is gone. The log count comes
  // from the app's Dexie table; the per-set count from the
  // Collections set row; the headline from the Collections header.
  const logCount = await readLogCount(page);
  await clickTab(page, 'Collections');
  await waitForText(page, /18 sets · 480 cards/);
  const t = await bodyText(page);
  return {
    header: (t.match(/\d+ sets · \d+ cards · \d+ found/) ?? ['?'])[0],
    log: `${logCount} records in the log`,
    delights: t.match(/Delights Dancers[\s\S]{0,40}?(\d+) \/ 18/)?.[0] ?? '?',
    full: t,
  };
}

async function askLast(page, question) {
  await clickTab(page, 'Ask');
  const input = page.locator('#ask-nylah-input');
  await input.waitFor({ timeout: 15000 });
  await input.click();
  await input.fill(question);
  await page.getByLabel('Send', { exact: true }).click();
  await page.waitForTimeout(3500);
  const panel = page.locator('section.ask-panel');
  await panel.waitFor({ timeout: 15000 });
  const full = await panel.innerText();
  const idx = full.lastIndexOf(question);
  return idx >= 0 ? full.slice(idx) : full;
}

async function openPlace(page, id, shotName) {
  await page.goto(`http://127.0.0.1:4330/gta6-leonida-atlas/?place=${id}`, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2500);
  await waitForText(page, /YOUR PROGRESS HERE|LEONIDA · PLACE/);
  if (shotName) await shot(page, shotName);
}

let { ctx, page } = await launch('demo-a', 'A');
await shot(page, 'a01-fresh-home');
await restoreFile(page, SEED, 'a02-restore-seed');
await clickTab(page, 'Collections');
await waitForText(page, /Delights Dancers/);
const delightsRow = await page
  .locator('.collections-set summary', { hasText: 'Delights Dancers' })
  .innerText();
console.log('Delights row before:', delightsRow.replace(/\n/g, ' | '));
check('A1 restore seed -> Delights 0/18', /0 \/ 18 found/.test(delightsRow), 'set row shows 0/18');
const p0 = await progressSnapshot(page);
console.log('Log BEFORE:', p0.header, '|', p0.log);
check('A1 log 12 records, header 0 found', /12 records in the log/.test(p0.log) && p0.header === '18 sets · 480 cards · 0 found', `${p0.header} | ${p0.log}`);
await shot(page, 'a03-collections-before');

// A2: collect Vicki via the Collections checkbox (the set is a collapsed
// <details> — expand it first, then the checkbox is visible).
await clickTab(page, 'Collections');
await waitForText(page, /Delights Dancers/);
const delightsSet = page.locator('details.collections-set summary', { hasText: 'Delights Dancers' }).first();
await delightsSet.click();
await page.waitForTimeout(900);
await shot(page, 'a04-delights-set');
const vickiBox = page.getByRole('checkbox', { name: /Mark Vicki \(Standard\) as collected/i }).first();
console.log('Vicki checkbox count:', await vickiBox.count());
await vickiBox.click();
await page.waitForTimeout(1500);
await shot(page, 'a05-vicki-collected');
const delightsRowAfter = await page
  .locator('.collections-set summary', { hasText: 'Delights Dancers' })
  .innerText();
console.log('Delights row after:', delightsRowAfter.replace(/\n/g, ' | '));
check('A2/A3 Delights 1/18 after collecting Vicki', /1 \/ 18 found/.test(delightsRowAfter), 'set row shows 1/18');

// A3: Starlet Motel pin/card shows Vicki collected; the set row and the header move together.
await openPlace(page, 'L304', 'a08-starlet-card');
const starlet = await bodyText(page);
check(
  'A3 Starlet card shows Vicki Collected',
  /Vicki\s*Collected ✓/.test(starlet),
  'card shows "VickiCollected ✓" (name + badge adjacent, no space in innerText)',
);
const p1 = await progressSnapshot(page);
console.log('Log AFTER:', p1.header, '|', p1.log, '|', p1.delights);
check('A3 Delights 1/18, header 1 found — set and header agree', /1 \/ 18/.test(p1.delights) && p1.header === '18 sets · 480 cards · 1 found', `header "${p1.header}" | ${p1.delights.replace(/\n/g, ' ')}`);
await shot(page, 'a06-collections-after');

// A4: Ask — key-blocked; record the no-key behaviour honestly.
const askLeft = await askLast(page, "what's left in the Delights Dancers set?");
await shot(page, 'a09-ask-left');
console.log('--- A4 ask: what is left ---');
console.log(askLeft.slice(0, 1800));
check(
  'A4 Ask "what is left" — honest no-key refusal (no invented 17-list)',
  /can't check that without your OpenAI key/i.test(askLeft) && !/Harley/.test(askLeft),
  'refuses honestly instead of a proximity list; full answer on-device-owed',
);
const askVicki = await askLast(page, 'have I found Vicki?');
await shot(page, 'a10-ask-vicki');
console.log('--- A4 ask: have I found Vicki ---');
console.log(askVicki.slice(0, 1200));
check(
  'A4 Ask "have I found Vicki?" — honest no-key refusal (no proximity verdict)',
  /can't check that without your OpenAI key/i.test(askVicki),
  'refuses honestly; yes+date answer on-device-owed',
);

// A5: restart.
await ctx.close();
({ ctx, page } = await launch('demo-a', 'A-restart'));
await shot(page, 'a11-restart-home');
await clickTab(page, 'Collections');
await waitForText(page, /Delights Dancers/);
const delightsRowRestart = await page
  .locator('.collections-set summary', { hasText: 'Delights Dancers' })
  .innerText();
check('A5 restart — still 1/18', /1 \/ 18 found/.test(delightsRowRestart), 'set row still 1/18 after restart');

// A6: export -> wipe -> restore, original `at` preserved.
await openBackupDialog(page);
const dl = page.waitForEvent('download', { timeout: 20000 });
await page.getByRole('button', { name: /Export backup/i }).first().click();
await (await dl).saveAs(EXPORT_PATH);
await page.waitForTimeout(800);
const exported = JSON.parse(readFileSync(EXPORT_PATH, 'utf8'));
const expRec = (exported.completionRecords ?? []).find(
  (r) => r.verb === 'collected' && JSON.stringify(r.target ?? {}).includes('vicki'),
);
console.log('exported Vicki record:', JSON.stringify(expRec));
check('A6 export contains the Vicki collected record', !!expRec, expRec ? `at=${expRec.at}` : 'missing');
const vickiAt = expRec?.at ?? null;
await ctx.close();

({ ctx, page } = await launch('demo-a-wipe', 'A-wipe'));
await shot(page, 'a13-wipe-home');
await restoreFile(page, EXPORT_PATH, 'a14-restore-export');
await clickTab(page, 'Collections');
await waitForText(page, /Delights Dancers/);
const delightsRowRestored = await page
  .locator('.collections-set summary', { hasText: 'Delights Dancers' })
  .innerText();
check('A6 wipe+restore — still 1/18', /1 \/ 18 found/.test(delightsRowRestored), 'set row still 1/18 after wipe+restore');
await openBackupDialog(page);
const dl2 = page.waitForEvent('download', { timeout: 20000 });
await page.getByRole('button', { name: /Export backup/i }).first().click();
await (await dl2).saveAs(EXPORT_PATH2);
const exported2 = JSON.parse(readFileSync(EXPORT_PATH2, 'utf8'));
const expRec2 = (exported2.completionRecords ?? []).find(
  (r) => r.verb === 'collected' && JSON.stringify(r.target ?? {}).includes('vicki'),
);
check(
  'A6 restored record keeps its original `at` on re-export',
  !!expRec2 && expRec2.at === vickiAt,
  `original at=${vickiAt} after-restore at=${expRec2?.at ?? 'missing'}`,
);
await ctx.close();

console.log('\n=== DEMO A SUMMARY ===');
for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'} ${r.step} :: ${r.detail}`);
process.exitCode = results.some((r) => !r.ok) ? 1 : 0;
