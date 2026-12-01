/* global document */
// Demo F probe (v0.32 step 9, Demo F lane; v0.34.0: one Collections
// flow): Collections view + screenshot-match UI at 390px / DPR 2,
// against the production build served from serve-dist.mjs on port 4338
// with ATLAS_BASE_PATH=/gta6-leonida-atlas/.
//
// Steps: Collections -> Delights Dancers set -> collect Vicki via
// the row checkbox (real write, same completion log) -> open her
// card detail -> flip to the back -> "Add from screenshot" sheet ->
// no-key honest state -> upload a real PNG -> preview + "Save photo
// only" (Match stays off with no key; nothing is faked).
// No OpenAI key exists in this sandbox, so the match itself is
// key-blocked by design — the probe proves the honest no-key state,
// not a match.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { probeOut, probeProfile } from './probe-out.mjs';

const BASE = 'http://127.0.0.1:4338/gta6-leonida-atlas/';
const SHOTS = probeOut('v032-demos/shots');
const PROFILE = probeProfile('demo-f-album');
// Fresh profile on every run: a previous run leaves Vicki collected,
// and the probe's click then UN-collects her — the ship lane's
// post-restart re-run failed on exactly this (Delights already 1/18
// before the click, '1 found' never appearing, demo-small F-persist
// failing downstream). demo-small part 1 re-opens this profile AFTER
// this probe runs, so the persistence check still works.
rmSync(PROFILE, { recursive: true, force: true });
mkdirSync(SHOTS, { recursive: true });
mkdirSync(PROFILE, { recursive: true });

// Minimal valid 120x120 PNG (solid teal) — same builder as demo-f-upload.
function crc32(buf) {
  let table = crc32.table;
  if (!table) {
    table = crc32.table = new Int32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      table[n] = c;
    }
  }
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = table[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
const W = 120, H = 120;
const raw = Buffer.alloc(H * (1 + W * 3));
for (let y = 0; y < H; y++) {
  raw[y * (1 + W * 3)] = 0;
  for (let x = 0; x < W; x++) {
    const o = y * (1 + W * 3) + 1 + x * 3;
    raw[o] = 0x2e; raw[o + 1] = 0x7d; raw[o + 2] = 0x5b;
  }
}
const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4);
ihdr[8] = 8; ihdr[9] = 2; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk('IHDR', ihdr),
  chunk('IDAT', deflateSync(raw)),
  chunk('IEND', Buffer.alloc(0)),
]);
const pngPath = `${PROFILE}/test-photo.png`;
writeFileSync(pngPath, png);
console.log('test png bytes:', png.length);

async function shot(page, name) {
  const p = `${SHOTS}/${name}.png`;
  await page.screenshot({ path: p });
  console.log('shot:', p);
}

const ctx = await chromium.launchPersistentContext(PROFILE, {
  headless: true,
  viewport: { width: 390, height: 780 },
  deviceScaleFactor: 2,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});
const page = ctx.pages()[0] ?? (await ctx.newPage());
page.on('console', (m) => {
  if (m.type() === 'error') console.log('[F] console.error:', m.text().slice(0, 300));
});
page.on('pageerror', (e) => console.log('[F] pageerror:', String(e).slice(0, 300)));
await page.goto(BASE, { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(3000);
await shot(page, 'f10-home');

// Collections tab — the sets ARE the view now (v0.34.0: no Album toggle).
await page.getByRole('button', { name: 'Collections', exact: true }).first().click();
await page.waitForTimeout(1200);
await shot(page, 'f11-collections');
const collectionsText = await page.evaluate(() => document.body.innerText);
console.log('Collections header present:', collectionsText.includes('18 sets · 480 cards'));
console.log('Collections filters present:', ['All · 2535', 'Found · 0', 'Remaining · 2535', 'Unpositioned · 211'].every((s) => collectionsText.includes(s)));

// Open the Delights Dancers set.
const delights = page.locator('details.collections-set summary', { hasText: 'Delights Dancers' }).first();
console.log('Delights set present:', await delights.count());
await delights.click();
await page.waitForTimeout(800);
await shot(page, 'f12-collections-delights');
const delightsText = await page.evaluate(() => document.body.innerText);
console.log('Delights cover 0/18:', delightsText.includes('0 / 18 found'));

// Collect Vicki via the row checkbox (real write, same completion log).
// The profile persists across runs, so she may already be collected —
// the checkbox name says which way it goes; only click to collect.
const vickiBox = page.getByRole('checkbox', { name: /Mark Vicki \(Standard\) as collected/i }).first();
const vickiUnmark = page.getByRole('checkbox', { name: /Mark Vicki \(Standard\) as not collected/i }).first();
console.log('Vicki checkbox present:', await vickiBox.count(), 'already collected:', await vickiUnmark.count());
if (await vickiBox.count()) {
  await vickiBox.click();
  // Poll for the write to land (don't sleep): recordCompletion rebuilds the
  // whole GameDatabase x2-3, which takes ~4.5s under sandbox load (the
  // collections lane proved this for D1) — the old fixed 1500ms flaked.
  await page.waitForFunction(
    () => document.body.innerText.includes('Vicki') && document.body.innerText.includes('✓'),
    null,
    { timeout: 15000 },
  ).catch(() => {});
}
await shot(page, 'f13-collections-vicki-collected');
const afterText = await page.evaluate(() => document.body.innerText);
console.log('Collections now 1 found:', afterText.includes('1 found'));
console.log('Vicki row tick:', afterText.includes('Vicki') && afterText.includes('✓'));

// Open Vicki's card detail — picture, plain-text location, flip to the back.
await page.getByRole('button', { name: /Vicki.*open card/i }).first().click();
await page.waitForTimeout(900);
await shot(page, 'f14-vicki-detail');
const detailText = await page.evaluate(() => document.body.innerText);
console.log('Vicki Collected line:', detailText.includes('Collected ✓'));
console.log('Vicki location in plain text:', detailText.includes('Starlet Motel, Historic Route 628'));
console.log('Show back affordance:', detailText.includes('Show back of card'));
const flipBtn = page.getByRole('button', { name: 'Show back of card' }).first();
console.log('Flip button present:', await flipBtn.count());
await flipBtn.click();
await page.waitForTimeout(700);
await shot(page, 'f14b-vicki-flipped');
const flippedImg = await page.locator('.collections-detail-face img').first().getAttribute('src');
console.log('Back image shown:', flippedImg);
console.log('Back is the back file:', (flippedImg ?? '').includes('back.webp'));

// Screenshot-match sheet: no-key honest state. (Back to the list
// first — the detail view has no header button.)
await page.getByRole('button', { name: /Delights Dancers/ }).first().click();
await page.waitForTimeout(700);
const addShot = page.getByRole('button', { name: 'Add from screenshot' }).first();
await addShot.click();
await page.waitForTimeout(800);
await shot(page, 'f15-screenshot-sheet-nokey');
const sheetText = await page.evaluate(() => document.body.innerText);
console.log('No-key honest note:', sheetText.includes('Matching needs your OpenAI key'));
console.log('Match button disabled (no key):', await page.getByRole('button', { name: 'Match this screenshot' }).isDisabled().catch(() => 'no-button-yet'));

// Upload a real photo -> preview + Save photo only (Match stays off).
const fileInput = page.locator('input.screenshot-match-file');
await fileInput.setInputFiles(pngPath);
await page.waitForTimeout(1200);
await shot(page, 'f16-screenshot-uploaded');
const uploadedText = await page.evaluate(() => document.body.innerText);
console.log('Preview rendered:', (await page.locator('img.screenshot-match-preview').count()) === 1);
console.log('Save photo only offered:', uploadedText.includes('Save photo only'));
const matchBtn = page.getByRole('button', { name: 'Match this screenshot' });
console.log('Match button present after upload:', await matchBtn.count());
console.log('Match button disabled after upload (no key):', await matchBtn.isDisabled());

// Save the photo on-device (no key needed for that).
await page.getByRole('button', { name: 'Save photo only' }).click();
await page.waitForTimeout(1000);
const savedText = await page.evaluate(() => document.body.innerText);
console.log('Photo saved note:', savedText.includes('Saved on this device') || savedText.includes('Saved as your photo'));
await shot(page, 'f17-screenshot-saved');

// Close the sheet; the album still shows Vicki collected (same log).
await page.getByRole('button', { name: 'Close' }).first().click();
await page.waitForTimeout(700);
const finalText = await page.evaluate(() => document.body.innerText);
console.log('Still 1 found after sheet close:', finalText.includes('1 found'));
await ctx.close();
console.log('PROBE DONE');
