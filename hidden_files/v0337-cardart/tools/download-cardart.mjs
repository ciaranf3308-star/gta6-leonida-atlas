// Download every mapped card-art image into the worktree. Resume-aware:
// a file already on disk with valid image magic is kept (bytes + sha256
// recomputed); only missing or corrupt files are fetched. One pass,
// polite rate (~3/s), verify image magic bytes, retry once.
//   node hidden_files/v0337-cardart/tools/download-cardart.mjs
// Writes hidden_files/v0337-cardart/MANIFEST.json
// ({ manifest: [{ slotId, view, localFile, bytes, sha256, format }],
//    failed: ["slotId|view", …] }).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const laneDir = path.resolve(dir, '..');
const repoRoot = path.resolve(laneDir, '..', '..');
const UA =
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';

const { records } = JSON.parse(fs.readFileSync(path.join(laneDir, 'MAPPING.json'), 'utf8'));

function imageKind(buf) {
  if (buf.length < 12) return false;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpeg';
  if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  if (buf.toString('ascii', 1, 4) === 'PNG') return 'png';
  return false;
}

const manifest = [];
const failed = [];
let totalBytes = 0;
let fetched = 0;
let kept = 0;
for (let i = 0; i < records.length; i++) {
  const r = records[i];
  const dest = path.join(repoRoot, r.localFile);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  // Resume: keep a file that is already valid image bytes.
  if (fs.existsSync(dest)) {
    const buf = fs.readFileSync(dest);
    const kind = imageKind(buf);
    if (kind) {
      manifest.push({
        slotId: r.slotId,
        view: r.view,
        localFile: r.localFile,
        bytes: buf.length,
        sha256: crypto.createHash('sha256').update(buf).digest('hex'),
        format: kind,
      });
      totalBytes += buf.length;
      kept++;
      continue;
    }
    console.log(`CORRUPT on disk, re-fetching: ${r.localFile}`);
    fs.rmSync(dest, { force: true });
  }
  let ok = false;
  for (let attempt = 0; attempt < 2 && !ok; attempt++) {
    if (attempt > 0) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 1500);
    try {
      execSync(`curl -sL -A "${UA}" --max-time 60 "${r.imageUrl}" -o "${dest}"`, { stdio: 'pipe' });
      const buf = fs.readFileSync(dest);
      const kind = imageKind(buf);
      if (!kind) {
        console.log(`BAD BYTES ${r.slotId} ${r.view} (${buf.length}B, not an image)`);
        fs.rmSync(dest, { force: true });
        continue;
      }
      manifest.push({
        slotId: r.slotId,
        view: r.view,
        localFile: r.localFile,
        bytes: buf.length,
        sha256: crypto.createHash('sha256').update(buf).digest('hex'),
        format: kind,
      });
      totalBytes += buf.length;
      fetched++;
      ok = true;
    } catch (e) {
      console.log(`FAIL ${r.slotId} ${r.view} attempt ${attempt + 1}: ${String(e).slice(0, 120)}`);
    }
  }
  if (!ok) failed.push(r);
  if ((i + 1) % 50 === 0) console.log(`... ${i + 1}/${records.length} (kept ${kept}, fetched ${fetched})`);
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 300);
}

console.log(
  `\ndownloaded ${manifest.length}/${records.length} (kept ${kept}, fetched ${fetched}), failed ${failed.length}, total ${(totalBytes / 1024 / 1024).toFixed(2)} MB`,
);
if (failed.length) {
  console.log('FAILED:');
  for (const f of failed) console.log(' ', f.slotId, f.view, f.imageUrl);
}
fs.writeFileSync(
  path.join(laneDir, 'MANIFEST.json'),
  JSON.stringify({ manifest, failed: failed.map((f) => `${f.slotId}|${f.view}`) }, null, 2) + '\n',
);
console.log('wrote MANIFEST.json');
if (failed.length > 0) process.exit(1);
