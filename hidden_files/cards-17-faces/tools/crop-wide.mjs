// Crop the 16:9 card photos to the card bounds, so the card fills the
// album face instead of sitting small in a letterboxed frame.
//
//   node hidden_files/cards-17-faces/tools/crop-wide.mjs
//
// Same method as hidden_files/v0337-cardart/tools/crop-wide.mjs: each
// crop box was measured from the actual staged image — brightness-step
// profiles (column/row means), vertical-edge y-scans, and a direct
// visual read of every file — and the script adds a 3% margin on every
// side so an estimation error cannot clip the card, and refuses any
// crop whose aspect leaves portrait territory (0.4–0.95). The card art
// itself is never stretched, recoloured or cleaned up — this is a
// presentation crop of the gameplay photo, and the record's note says so.
//
// The 15 Push Square shots are 900x506 held-up shots whose card occupies
// ~20-25% of the frame. Charlie Spears (1248x1856 WebP, thedailycheckpoint)
// is already a full-frame portrait face and is NOT cropped.
//
// After cropping, the script recomputes bytes + sha256 for the cropped
// files in the lane MANIFEST.json and in scripts/card-art-manifest.json
// (with the crop note appended), then rebuilds
// src/data/card-art.generated.ts. Re-run the card-art tests after: they
// verify the new hashes against the files on disk.
//
// Idempotent: a file whose current aspect is already portrait
// (0.4–0.95) is skipped, so a re-run only (re-)crops files still at
// 16:9. Crops are applied to the bundled copies under public/assets/cards/
// only — the staged originals in hidden_files/cards-17-faces/staged/
// are never touched, so a bad crop can be re-cut from the original.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execSync, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const laneDir = path.resolve(dir, '..');
const repoRoot = path.resolve(laneDir, '..', '..');

// [localFile, x0, y0, x1, y1] — fractions of the frame, card bounds.
const CROPS = [
  ['public/assets/cards/vice-city-flamingos/vice-city-flamingos--angel-cienfuegos--pink-front.jpg', 0.37, 0.14, 0.62, 0.87],
  ['public/assets/cards/vice-city-flamingos/vice-city-flamingos--jude-flores--standard-front.jpg', 0.356, 0.19, 0.622, 0.86],
  ['public/assets/cards/vice-city-flamingos/vice-city-flamingos--julian-cruz--bronze-front.jpg', 0.36, 0.2, 0.62, 0.84],
  ['public/assets/cards/vice-city-flamingos/vice-city-flamingos--sammy-woodsworth--standard-front.jpg', 0.356, 0.19, 0.622, 0.84],
  ['public/assets/cards/americas-next-top-hooker/americas-next-top-hooker--drake--silver-front.jpg', 0.36, 0.19, 0.61, 0.85],
  ['public/assets/cards/right-wing-americas-hero/right-wing-americas-hero--immigrantasma--red-front.jpg', 0.375, 0.14, 0.62, 0.84],
  ['public/assets/cards/right-wing-americas-hero/right-wing-americas-hero--president-blunt--blue-front.jpg', 0.37, 0.19, 0.62, 0.84],
  ['public/assets/cards/right-wing-americas-hero/right-wing-americas-hero--president-blunt--red-front.jpg', 0.35, 0.19, 0.61, 0.84],
  ['public/assets/cards/right-wing-americas-hero/right-wing-americas-hero--right-wing--white-front.jpg', 0.36, 0.19, 0.62, 0.84],
  ['public/assets/cards/liberty-city-penetrators/liberty-city-penetrators--remy-herbert--bright-orange-front.jpg', 0.37, 0.21, 0.62, 0.83],
  ['public/assets/cards/ed-comics-universe/ed-comics-universe--right-wing--bronze-front.jpg', 0.37, 0.19, 0.62, 0.86],
  ['public/assets/cards/ed-comics-universe/ed-comics-universe--side-effect--light-blue-front.jpg', 0.37, 0.21, 0.62, 0.84],
  ['public/assets/cards/the-legends-of-ratface/the-legends-of-ratface--diddler--blue-front.jpg', 0.36, 0.19, 0.61, 0.86],
  ['public/assets/cards/the-legends-of-ratface/the-legends-of-ratface--the-ratster--purple-front.jpg', 0.34, 0.19, 0.565, 0.83],
  ['public/assets/cards/liberty-city-swingers/liberty-city-swingers--ichiro-yamada--silver-front.jpg', 0.356, 0.19, 0.622, 0.84],
];

const MARGIN = 0.03;
const CROP_NOTE =
  ' Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up).';

function dims(file) {
  const out = execSync(`identify -format "%w %h" "${file}"`, { encoding: 'utf8' });
  const [w, h] = out.trim().split(' ').map(Number);
  return [w, h];
}
function isImage(buf) {
  if (buf[0] === 0xff && buf[1] === 0xd8) return 'jpeg';
  if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  return false;
}

const cropped = [];
for (const [localFile, fx0, fy0, fx1, fy1] of CROPS) {
  const abs = path.join(repoRoot, localFile);
  const [W, H] = dims(abs);
  if (W / H < 1.15) {
    console.log(`skip (already cropped): ${path.basename(localFile)} ${W}x${H}`);
    continue;
  }
  const x0 = Math.max(0, Math.floor((fx0 - MARGIN) * W));
  const y0 = Math.max(0, Math.floor((fy0 - MARGIN) * H));
  const x1 = Math.min(W, Math.ceil((fx1 + MARGIN) * W));
  const y1 = Math.min(H, Math.ceil((fy1 + MARGIN) * H));
  const w = x1 - x0;
  const h = y1 - y0;
  const aspect = w / h;
  if (aspect < 0.4 || aspect > 0.95) {
    throw new Error(`refusing crop for ${localFile}: aspect ${aspect.toFixed(2)} outside 0.4–0.95 (${w}x${h})`);
  }
  const tmp = `${abs}.crop`;
  execSync(`convert "${abs}" -crop ${w}x${h}+${x0}+${y0} +repage -quality 92 "${tmp}"`, { stdio: 'pipe' });
  const buf = fs.readFileSync(tmp);
  if (!isImage(buf)) throw new Error(`cropped file is not an image: ${localFile}`);
  fs.renameSync(tmp, abs);
  cropped.push({ localFile, before: `${W}x${H}`, after: `${w}x${h}`, bytes: buf.length, sha256: crypto.createHash('sha256').update(buf).digest('hex') });
  console.log(`cropped ${path.basename(localFile)}: ${W}x${H} -> ${w}x${h} (${buf.length} bytes)`);
}

// Refresh hashes + notes in the lane manifest and the repo manifest.
const repoManifest = JSON.parse(
  fs.readFileSync(path.join(repoRoot, 'scripts', 'card-art-manifest.json'), 'utf8'),
);
const cropFiles = new Set(CROPS.map(([f]) => f));
const laneRecords = [];
for (const rec of repoManifest.resolved) {
  if (!cropFiles.has(rec.localFile) && rec.slotId !== 'card-checklist:vice-city-flamingos:charlie-spears:standard') continue;
  laneRecords.push(rec);
}
const laneByFile = new Map(laneRecords.map((r) => [r.localFile, r]));
// Refresh hashes from disk for EVERY crop file, not just ones cut this
// run — a re-run skips already-cropped files, but their hashes still
// need to match the (cropped) bytes on disk.
for (const [localFile] of CROPS) {
  const abs = path.join(repoRoot, localFile);
  const buf = fs.readFileSync(abs);
  const rec = laneByFile.get(localFile) ?? repoManifest.resolved.find((r) => r.localFile === localFile);
  if (!rec) throw new Error(`no manifest record for cropped file ${localFile}`);
  rec.bytes = buf.length;
  rec.sha256 = crypto.createHash('sha256').update(buf).digest('hex');
  if (!(rec.note ?? '').includes('Cropped to the card bounds')) rec.note = (rec.note ?? '') + CROP_NOTE;
}
const laneManifest = {
  lane: 'cards-17-faces',
  generated: new Date().toISOString().slice(0, 10),
  manifest: [...laneRecords].sort((a, b) => a.slotId.localeCompare(b.slotId)),
};
fs.writeFileSync(path.join(laneDir, 'MANIFEST.json'), JSON.stringify(laneManifest, null, 2) + '\n');
fs.writeFileSync(
  path.join(repoRoot, 'scripts', 'card-art-manifest.json'),
  JSON.stringify(repoManifest, null, 2) + '\n',
);
console.log(`\nupdated hashes for ${cropped.length} cropped files in the lane + repo manifests`);
console.log('rebuilding the generated file…');
execFileSync(process.execPath, [path.join(repoRoot, 'scripts', 'build-card-art.mjs')], { stdio: 'inherit' });
