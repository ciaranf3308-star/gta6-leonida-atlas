#!/usr/bin/env node
/**
 * Other-collectibles art check (v0.34.0, extended v0.34.3) — static, no browser.
 *
 *   node scripts/check-other-collectibles-art.mjs
 *
 * Asserts the manifest, the generated map and the bundled files
 * agree: every manifest record has a file on disk under
 * public/assets/other-collectibles/ with the recorded bytes + sha256,
 * every generated file record matches its manifest record, and the
 * coverage is the honest one: 92 of the 115 non-card items with art,
 * 23 missing — the 5 watch pins with no published picture anywhere
 * checked (002, 011, 012, 020, 025) plus the 18 unpicturable style
 * magazines (see hidden_files/other-collectibles-art/COVERAGE.md).
 * Sharing rule (v0.34.4, owner's "all images for all collectables"
 * scope): an image may be shared across pins ONLY as a model match —
 * every record sharing an imageUrl must carry how 'model-pickup'
 * and a note starting 'Model match, not the pin'. An un-noted share
 * fails this check. The unit test pins the same rule from the
 * generated file's side.
 * This is the static half of the card-art probe
 * (scripts/check-v0337-cardart.mjs covers the browser half for
 * cards); the browser proof for these items is the collections
 * probe, which collects watches and a meditation and checks their
 * pictures load.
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
  if (Number(coverage[4]) !== 23)
    failures.push(`missing items: ${coverage[4]} (expected 23 — the five picture-less watch pins + the 18 unpicturable style magazines)`);
  if (Number(coverage[1]) !== 92)
    failures.push(`expected 92 items with art, got ${coverage[1]}`);
}
// Sharing rule (v0.34.4): an imageUrl shared across records is
// allowed ONLY when every record sharing it is a noted model match.
const byImage = new Map();
for (const record of resolved) {
  if (!byImage.has(record.imageUrl)) byImage.set(record.imageUrl, []);
  byImage.get(record.imageUrl).push(record);
}
for (const [imageUrl, records] of byImage) {
  if (records.length < 2) continue;
  const placement = records.filter((r) => r.how !== 'model-pickup');
  if (placement.length !== 1) {
    failures.push(
      `shared image ${imageUrl} has ${placement.length} placement record(s) (want exactly 1: ${records.map((r) => r.itemId).join(', ')})`,
    );
  } else {
    for (const r of records) {
      if (r === placement[0]) continue;
      // A record sharing the placement's image must be a noted model match.
      const isNotedModel =
        r.how === 'model-pickup' && (r.note ?? '').startsWith('Model match, not the pin');
      if (!isNotedModel) {
        failures.push(
          `un-noted share of ${imageUrl} on ${r.itemId} (how=${r.how}): a shared image needs how 'model-pickup' + a 'Model match, not the pin' note`,
        );
      }
    }
  }
  console.log(
    `shared image: ${records.map((r) => r.itemId).join(' + ')} share ${imageUrl.split('/').pop()} (1 placement + ${records.length - 1} noted model match(es))`,
  );
}
if (failures.length > 0) {
  console.error('OTHER-COLLECTIBLES-ART CHECK FAILED:');
  for (const f of failures) console.error(`- ${f}`);
  process.exit(1);
}
console.log('OTHER-COLLECTIBLES-ART CHECK PASSED — 92/115 bundled (5 picture-less watch pins + 18 unpicturable style magazines), all files on disk, all referenced.');
