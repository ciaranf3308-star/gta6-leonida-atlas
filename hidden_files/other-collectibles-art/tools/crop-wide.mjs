// Crop the 16:9 other-collectibles photos to the subject bounds, so the
// picture fills the 5:7 album face instead of sitting small in a
// letterboxed frame.
//
//   node hidden_files/other-collectibles-art/tools/crop-wide.mjs
//
// ALL 17 bundled files are 16:9 (1920x1080 or 1280x720) — the v0.34.0
// report's "four" was wrong; the audit for this lane re-measured every
// file. 9 of the 17 can be cropped honestly to a portrait window; the
// other 8 stay uncropped (see the per-file table in
// hidden_files/other-collectibles-art/COVERAGE.md — a bad crop is worse
// than a letterbox).
//
// The 5 magazines are held-up covers: each crop is the cover's own
// bounds. The watch crop is the pickup scene (Lucia at the table +
// WATCH prompt), not the tiny watch itself. The 3 cropped meditations
// are the character at the mat + the MEDITATE prompt, with the mat's
// full width and its candles/bowl where they belong to the arrangement.
//
// Every box below was measured from the SOURCE image directly — viewed
// full-size, with zoomed strips to pin the edges the eye gets wrong
// (the RX-Men cover runs off the bottom of the frame below the
// watermark; the swamp/worn-stone mats end ~0.05 further right than a
// downscaled view suggests; the seaside prompt ends at 0.614, not
// 0.63). The visual-grounding boxes were checked the same way and
// corrected where they cut the subject: grounding gave the person
// only for the swamp/worn-stone/smooth-sand shots (mat + prompt
// outside the box), cut the MEDITATE prompt and Lucia's feet on
// seaside, and put the RX-Men cover's bottom edge at the watermark
// line (the cover art continues below it to the frame bottom). The
// script adds a 3% margin on every side so an estimation error cannot
// clip the subject, and refuses any crop whose aspect leaves portrait
// territory (0.4–0.95). The picture itself is never stretched,
// recoloured or cleaned up — this is a presentation crop of the
// gameplay photo, and the record's note says so.
//
// After cropping, the script recomputes bytes + sha256 for the cropped
// files in scripts/other-collectibles-art-manifest.json (with the crop
// note appended), then rebuilds
// src/data/other-collectibles-art.generated.ts. It does NOT touch
// hidden_files/other-collectibles-art/research.json: that file records
// the STAGED originals under staged/ (bytes + sha256 of the
// uncropped downloads, verified byte-identical to the bundled files
// before this lane ran), and the staged files are never cropped.
//
// Idempotent: a file whose current aspect is already portrait
// (0.4–0.95) is skipped, so a re-run only (re-)crops files still at
// 16:9.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execSync, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const laneDir = path.resolve(dir, '..');
const repoRoot = path.resolve(laneDir, '..', '..');

// [localFile, x0, y0, x1, y1] — fractions of the frame, subject bounds.
const CROPS = [
  // Magazines — the held-up cover bounds.
  ['public/assets/other-collectibles/high-rollerz--front.jpg', 0.314, 0.102, 0.675, 0.917],
  ['public/assets/other-collectibles/off-the-hook--front.jpg', 0.318, 0.102, 0.672, 1.0],
  ['public/assets/other-collectibles/remote-strike--front.jpg', 0.362, 0.157, 0.634, 1.0],
  ['public/assets/other-collectibles/rx-men--front.jpg', 0.348, 0.098, 0.652, 1.0],
  ['public/assets/other-collectibles/starlet-motel-book--front.jpg', 0.36, 0.155, 0.652, 0.915],
  // Watch — the pickup scene: Lucia at the table + WATCH prompt.
  ['public/assets/other-collectibles/kingpin-watch--front.jpg', 0.24, 0.32, 0.53, 1.0],
  // Meditations — the character at the mat + MEDITATE prompt.
  ['public/assets/other-collectibles/meditation-smooth-sand--front.jpg', 0.34, 0.36, 0.63, 1.0],
  ['public/assets/other-collectibles/meditation-swamp--front.jpg', 0.3, 0.1, 0.73, 1.0],
  ['public/assets/other-collectibles/meditation-worn-stone--front.jpg', 0.32, 0.1, 0.72, 1.0],
];

const MARGIN = 0.03;
const CROP_NOTE =
  ' Cropped to the subject bounds for the album face (presentation crop of the gameplay photo; the picture itself is untouched — no stretch, recolour or clean-up).';

function dims(file) {
  const out = execSync(`identify -format "%w %h" "${file}"`, { encoding: 'utf8' });
  const [w, h] = out.trim().split(' ').map(Number);
  return [w, h];
}
function isImage(buf) {
  if (buf[0] === 0xff && buf[1] === 0xd8) return 'jpeg';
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

// Refresh hashes + notes in the manifest (the bundled files' record).
// research.json is deliberately NOT touched: it records the staged
// originals, which stay uncropped.
const repoManifest = JSON.parse(
  fs.readFileSync(path.join(repoRoot, 'scripts', 'other-collectibles-art-manifest.json'), 'utf8'),
);
for (const c of cropped) {
  const rec = repoManifest.resolved.find((r) => r.localFile === c.localFile);
  if (!rec) throw new Error(`no manifest record for cropped file ${c.localFile}`);
  rec.bytes = c.bytes;
  rec.sha256 = c.sha256;
  if (!(rec.note ?? '').includes('Cropped to the subject bounds')) rec.note = (rec.note ?? '') + CROP_NOTE;
}
fs.writeFileSync(
  path.join(repoRoot, 'scripts', 'other-collectibles-art-manifest.json'),
  JSON.stringify(repoManifest, null, 2) + '\n',
);
console.log(`\nupdated hashes for ${cropped.length} cropped files in scripts/other-collectibles-art-manifest.json`);
console.log('rebuilding the generated file…');
execFileSync(process.execPath, [path.join(repoRoot, 'scripts', 'build-other-collectibles-art.mjs')], { stdio: 'inherit' });
