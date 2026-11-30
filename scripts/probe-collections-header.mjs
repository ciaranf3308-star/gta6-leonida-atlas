/* global document */
// Collections header reconciliation (v0.34.0: the journal is gone —
// the header IS the accounting). Reads the Collections header live
// on the final build and checks the numbers reconcile: "18 sets ·
// 480 cards · N found" + filter row "All · 2535 / Found · N /
// Remaining · 2535−N / Unpositioned · 211", with no reveal gate,
// no "Unmapped —" reason line and no footnote anywhere in the flow.
// Profile `demo-small` (seed restored by demo-small.mjs). Port 4330.
import { createRequire } from 'node:module';
const require = createRequire('/home/hatch/workspace/gta6-leonida-atlas/package.json');
const { chromium } = require('playwright');
const BASE = 'http://127.0.0.1:4330/gta6-leonida-atlas/';
const SHOTS =
  '/home/hatch/workspace/goals/gta-6-leonida-map-spoiler-free-pwa/hidden_files/v032-demos/shots';

const ctx = await chromium.launchPersistentContext('/home/hatch/.v032-profiles/demo-small', {
  headless: true, viewport: { width: 390, height: 780 }, deviceScaleFactor: 2,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});
const page = ctx.pages()[0] ?? (await ctx.newPage());
page.on('pageerror', (e) => console.log('[collections] pageerror:', String(e).slice(0, 300)));
await page.goto(BASE, { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(3000);
await page.getByRole('button', { name: 'Collections', exact: true }).click();
await page.waitForTimeout(1500);
const text = await page.evaluate(() => document.body.innerText);
const header = (text.match(/\d+ sets · \d+ cards · \d+ found/)?.[0] ?? 'MISSING header');
const allFilter = (text.match(/All · \d+[^\n]*/)?.[0] ?? 'MISSING All filter');
const foundFilter = (text.match(/Found · \d+[^\n]*/)?.[0] ?? 'MISSING Found filter');
const remainingFilter = (text.match(/Remaining · \d+[^\n]*/)?.[0] ?? 'MISSING Remaining filter');
const unpositionedFilter = (text.match(/Unpositioned · \d+[^\n]*/)?.[0] ?? 'MISSING Unpositioned filter');
console.log('header:', header);
console.log('filters:', allFilter, '|', foundFilter, '|', remainingFilter, '|', unpositionedFilter);
await page.screenshot({ path: `${SHOTS}/j01-collections-header.png` });
const found = Number((foundFilter.match(/Found · (\d+)/) ?? [])[1] ?? NaN);
const remaining = Number((remainingFilter.match(/Remaining · (\d+)/) ?? [])[1] ?? NaN);
const ok =
  /18 sets · 480 cards · \d+ found/.test(text) &&
  /All · 2535/.test(text) &&
  /Unpositioned · 211/.test(text) &&
  found + remaining === 2535 &&
  !/Show where to look/.test(text) &&
  !/Unmapped —/.test(text) &&
  !/% sure/.test(text) &&
  !/Match the unplaced cards/.test(text);
console.log(`${ok ? 'PASS' : 'FAIL'} — collections header reconciles (18 sets · 480 cards, All 2535 = Found + Remaining, Unpositioned 211, no gate, no footnote)`);
await ctx.close();
process.exitCode = ok ? 0 : 1;
