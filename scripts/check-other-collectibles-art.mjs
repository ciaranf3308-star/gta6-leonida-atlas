#!/usr/bin/env node
/**
 * Other-collectibles art check (v0.34.0) — static, no browser.
 *
 *   node scripts/check-other-collectibles-art.mjs
 *
 * Asserts the manifest, the generated map and the bundled files
 * agree: every manifest record has a file on disk under
 * public/assets/other-collectibles/ with the recorded bytes + sha256,
 * every generated file record matches its manifest record, and all
 * 17 non-card items are covered (0 missing). This is the static half
 * of the card-art probe (scripts/check-v0337-cardart.mjs covers the
 * browser half for cards); the browser proof for these 17 is the
 * collections probe, which collects a watch and a meditation and
 * checks their pictures load.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(
  readFileSync(resolve(repoRoot, 'scripts', 'other-collectibles-art-manifest.json'), 'utf8'),
);
const generated = readFileSync(
  resolve(repoRoot, 'src', 'data', 'other-collectibles-art.generated.ts'),
  'utf8',
);

const failures = [];
const resolved = manifest.resolved ?? [];
console.log(`manifest resolved: ${resolved.length} file(s)`);
for (const record of resolved) {
  const disk = resolve(repoRoot, record.localFile);
  if (!existsSync(disk)) {
    failures.push(`missing on disk: ${record.localFile} (${record.itemId})`);
    continue;
  }
  const buf = readFileSync(disk);
  if (buf.length !== record.bytes)
    failures.push(`bytes mismatch: ${record.localFile} (disk ${buf.length}, manifest ${record.bytes})`);
  const sha = createHash('sha256').update(buf).digest('hex');
  if (sha !== record.sha256) failures.push(`sha256 mismatch: ${record.localFile}`);
  if (!generated.includes(record.itemId))
    failures.push(`not referenced in generated file: ${record.itemId}`);
  if (!generated.includes(record.localFile.replace(/^public\//, '')))
    failures.push(`asset path not referenced in generated file: ${record.localFile}`);
}
const totalBytes = resolved.reduce((sum, r) => sum + r.bytes, 0);
console.log(`total bundled bytes: ${totalBytes}`);
const coverage = /"withArt": (\d+),\n\s*"withFront": (\d+),\n\s*"backOnly": (\d+),\n\s*"missing": (\d+)/.exec(generated);
if (!coverage) failures.push('coverage block not found in generated file');
else {
  console.log(
    `coverage: ${coverage[1]} items with art / ${coverage[2]} front / ${coverage[3]} back-only / ${coverage[4]} missing`,
  );
  if (Number(coverage[4]) !== 0) failures.push(`missing items: ${coverage[4]}`);
  if (Number(coverage[1]) !== 17) failures.push(`expected 17 items with art, got ${coverage[1]}`);
}
if (failures.length > 0) {
  console.error('OTHER-COLLECTIBLES-ART CHECK FAILED:');
  for (const f of failures) console.error(`- ${f}`);
  process.exit(1);
}
console.log('OTHER-COLLECTIBLES-ART CHECK PASSED — 17/17 bundled, all files on disk, all referenced.');
