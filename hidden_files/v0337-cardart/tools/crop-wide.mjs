// Crop the 16:9 card photos to the card bounds, so the card fills the
// album face instead of sitting small in a letterboxed frame.
//
//   node hidden_files/v0337-cardart/tools/crop-wide.mjs
//
// The 239 meowdb row shots are 3:4 already and are NOT touched. The 30
// wide files (6 meowdb section figures + 7 GTADB + 17 Push Square) are
// 16:9 held-up shots whose card occupies ~20-25% of the frame. Each
// crop box below was measured from the actual image (contact sheets
// /tmp/wide-fig-gtadb.png and /tmp/wide-ps.png) as fractions of the
// frame; the script adds a 3% margin on every side so an estimation
// error cannot clip the card, and refuses any crop whose aspect
// leaves portrait territory (0.4–0.95). The card art itself is never
// stretched, recoloured or cleaned up — this is a presentation crop
// of the gameplay photo, and the record's note says so.
//
// After cropping, the script recomputes bytes + sha256 for the cropped
// files in MAPPING.json, MANIFEST.json and
// scripts/card-art-manifest.json (with the crop note appended), then
// rebuilds src/data/card-art.generated.ts. Re-run the card-art tests
// after: they verify the new hashes against the files on disk.
//
// Idempotent: a file whose current aspect is already portrait
// (0.4–0.95) is skipped, so a re-run only (re-)crops files still at
// 16:9. The v1 boxes (measured from contact sheets) proved unreliable
// for 11 files — the v2 boxes for those were re-measured from the
// source images directly and are marked RE-MEASURED below.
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
  ['public/assets/cards/delights-dancers/delights-dancers--vicki--standard-front.webp', 0.38, 0.15, 0.62, 0.85],
  ['public/assets/cards/delights-dancers/delights-dancers--vicki--standard-back.webp', 0.42, 0.12, 0.58, 0.85],
  ['public/assets/cards/los-santos-corkers/los-santos-corkers--victor-maravilla--standard-front.webp', 0.41, 0.20, 0.64, 0.87],
  ['public/assets/cards/los-santos-corkers/los-santos-corkers--victor-maravilla--standard-back.webp', 0.42, 0.19, 0.67, 0.87],
  ['public/assets/cards/ed-comics-universe/ed-comics-universe--general-surgeon--pink-back.webp', 0.33, 0.13, 0.57, 0.87],
  ['public/assets/cards/liberty-city-penetrators/liberty-city-penetrators--noah-marcus--gold-front.webp', 0.41, 0.20, 0.64, 0.81],
  ['public/assets/cards/nine1nine-dancers/nine1nine-dancers--jesenia--silver-front.webp', 0.39, 0.20, 0.61, 0.82],
  ['public/assets/cards/los-santos-corkers/los-santos-corkers--miguel-ayala--standard-front.webp', 0.36, 0.08, 0.62, 0.87],
  ['public/assets/cards/vice-city-club-de-futbol/vice-city-club-de-futbol--lupin-juarez--standard-front.webp', 0.40, 0.03, 0.74, 0.97],
  ['public/assets/cards/los-santos-panic/los-santos-panic--marquise-bernard--standard-front.webp', 0.03, 0.03, 0.30, 0.97],
  ['public/assets/cards/liberty-city-penetrators/liberty-city-penetrators--demario-richardson--gold-front.webp', 0.40, 0.23, 0.60, 0.87],
  ['public/assets/cards/right-wing-americas-hero/right-wing-americas-hero--the-educated-woman--white-front.webp', 0.20, 0.03, 0.50, 0.90],
  ['public/assets/cards/vice-city-manatees/vice-city-manatees--tusi-taufua--silver-front.webp', 0.40, 0.15, 0.63, 0.89],
  ['public/assets/cards/delights-dancers/delights-dancers--harley--standard-front.jpg', 0.48, 0.08, 0.72, 0.88],
  ['public/assets/cards/delights-dancers/delights-dancers--thelma--standard-front.jpg', 0.35, 0.05, 0.62, 0.90],
  ['public/assets/cards/delights-dancers/delights-dancers--tracy--standard-front.jpg', 0.25, 0.05, 0.55, 0.95],
  ['public/assets/cards/nine1nine-dancers/nine1nine-dancers--aimie--pink-front.jpg', 0.41, 0.15, 0.67, 0.90],
  ['public/assets/cards/nine1nine-dancers/nine1nine-dancers--braelynn--deep-red-front.jpg', 0.38, 0.08, 0.60, 0.88],
  ['public/assets/cards/nine1nine-dancers/nine1nine-dancers--chrissie--pink-front.jpg', 0.30, 0.05, 0.55, 0.90],
  ['public/assets/cards/nine1nine-dancers/nine1nine-dancers--georgia--purple-front.jpg', 0.40, 0.10, 0.62, 0.90],
  ['public/assets/cards/nine1nine-dancers/nine1nine-dancers--julia--bronze-front.jpg', 0.37, 0.20, 0.64, 0.89],
  ['public/assets/cards/nine1nine-dancers/nine1nine-dancers--serena--gold-front.jpg', 0.37, 0.21, 0.61, 0.89],
  ['public/assets/cards/jack-of-hearts-dancers/jack-of-hearts-dancers--brianna-blue--deep-red-front.jpg', 0.40, 0.08, 0.62, 0.88],
  ['public/assets/cards/jack-of-hearts-dancers/jack-of-hearts-dancers--jada-watts--bronze-front.jpg', 0.38, 0.05, 0.62, 0.90],
  ['public/assets/cards/jack-of-hearts-dancers/jack-of-hearts-dancers--kelly--deep-red-front.jpg', 0.45, 0.10, 0.68, 0.88],
  ['public/assets/cards/jack-of-hearts-dancers/jack-of-hearts-dancers--lexi-campbell--gold-front.jpg', 0.36, 0.20, 0.62, 0.89],
  ['public/assets/cards/jack-of-hearts-dancers/jack-of-hearts-dancers--malena--pink-front.jpg', 0.40, 0.08, 0.62, 0.88],
  ['public/assets/cards/jack-of-hearts-dancers/jack-of-hearts-dancers--monali-a--gold-front.jpg', 0.38, 0.10, 0.60, 0.88],
  ['public/assets/cards/jack-of-hearts-dancers/jack-of-hearts-dancers--pricilla-pace--silver-front.jpg', 0.36, 0.21, 0.63, 0.89],
  ['public/assets/cards/jack-of-hearts-dancers/jack-of-hearts-dancers--zaria-ri-ri-luckett--silver-front.jpg', 0.38, 0.10, 0.60, 0.90],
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

// Refresh hashes + notes in the three records of the cropped files.
const mapping = JSON.parse(fs.readFileSync(path.join(laneDir, 'MAPPING.json'), 'utf8'));
const dlManifest = JSON.parse(fs.readFileSync(path.join(laneDir, 'MANIFEST.json'), 'utf8'));
const repoManifest = JSON.parse(
  fs.readFileSync(path.join(repoRoot, 'scripts', 'card-art-manifest.json'), 'utf8'),
);
for (const c of cropped) {
  for (const list of [mapping.records, dlManifest.manifest, repoManifest.resolved]) {
    const rec = list.find((r) => r.localFile === c.localFile);
    if (!rec) throw new Error(`no manifest record for cropped file ${c.localFile}`);
    rec.bytes = c.bytes;
    rec.sha256 = c.sha256;
    if (!(rec.note ?? '').includes('Cropped to the card bounds')) rec.note = (rec.note ?? '') + CROP_NOTE;
  }
}
fs.writeFileSync(path.join(laneDir, 'MAPPING.json'), JSON.stringify(mapping, null, 2) + '\n');
fs.writeFileSync(path.join(laneDir, 'MANIFEST.json'), JSON.stringify(dlManifest, null, 2) + '\n');
fs.writeFileSync(
  path.join(repoRoot, 'scripts', 'card-art-manifest.json'),
  JSON.stringify(repoManifest, null, 2) + '\n',
);
console.log(`\nupdated hashes for ${cropped.length} cropped files in all three manifests`);
console.log('rebuilding the generated file…');
execFileSync(process.execPath, [path.join(repoRoot, 'scripts', 'build-card-art.mjs')], { stdio: 'inherit' });
