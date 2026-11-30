#!/usr/bin/env node
/**
 * Takedown for the bundled card art — remove art by slot id.
 *
 *   node scripts/remove-card-art.mjs --ids <slotId1,slotId2,...> [--reason "..."]
 *   node scripts/remove-card-art.mjs --all --yes [--reason "..."]
 *
 * Moves the matching records from the manifest's `resolved` list to
 * its `removed` list (with removedAt + reason), deletes their asset
 * files from public/assets/cards/, then re-runs
 * scripts/build-card-art.mjs, which drops them from
 * src/data/card-art.generated.ts. Their slots fall back to the
 * honest empty silhouette in the album — nothing else changes: the
 * slot, its pin and its completion record are untouched.
 *
 * `--all` removes all bundled art. It requires `--yes` so an
 * accidental run cannot wipe the album art.
 *
 * See hidden_files/v0337-cardart/COVERAGE.md for the provenance note
 * and the per-set coverage this takedown protects.
 */
import { readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST_PATH = resolve(repoRoot, 'scripts', 'card-art-manifest.json');

function arg(name) {
  const i = process.argv.indexOf(name);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : null;
}
const idsArg = arg('--ids');
const removeAll = process.argv.includes('--all');
const yes = process.argv.includes('--yes');
const reason = arg('--reason') ?? 'takedown';

if (!idsArg && !removeAll) {
  console.error('Usage: node scripts/remove-card-art.mjs --ids <slotId1,slotId2,...> [--reason "..."]');
  console.error('   or: node scripts/remove-card-art.mjs --all --yes [--reason "..."]');
  process.exit(2);
}
if (removeAll && !yes) {
  console.error('Refusing to remove all bundled card art without --yes.');
  process.exit(2);
}

const manifest = JSON.parse(readFileSync(MANIFEST_PATH, 'utf8'));
const wanted = removeAll
  ? [...new Set((manifest.resolved ?? []).map((r) => r.slotId))]
  : idsArg.split(',').map((s) => s.trim()).filter(Boolean);
const removedAt = new Date().toISOString();
const moved = [];
for (const slotId of wanted) {
  const hits = (manifest.resolved ?? []).filter((r) => r.slotId === slotId);
  if (hits.length === 0) {
    if ((manifest.removed ?? []).some((r) => r.slotId === slotId)) {
      console.log(`already removed: ${slotId} (skipped)`);
      continue;
    }
    console.error(`slot id not in the card-art manifest's resolved list: ${slotId}`);
    process.exit(1);
  }
  manifest.resolved = manifest.resolved.filter((r) => r.slotId !== slotId);
  manifest.removed = manifest.removed ?? [];
  for (const entry of hits) {
    manifest.removed.push({ ...entry, removedAt, reason });
    const file = resolve(repoRoot, entry.localFile);
    if (existsSync(file)) rmSync(file);
    moved.push(entry);
  }
}
if (moved.length === 0) {
  console.log('Nothing to remove.');
  process.exit(0);
}
writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n');
console.log(`Removed ${moved.length} card-art file(s) from ${new Set(moved.map((m) => m.slotId)).size} slot(s) (${reason}):`);
for (const m of moved) console.log(`- ${m.slotId} (${m.view}, ${m.sourceSite})`);
console.log('Rebuilding the generated art file…');
execFileSync(process.execPath, [resolve(repoRoot, 'scripts', 'build-card-art.mjs')], { stdio: 'inherit' });
console.log('Done. The slots now show the honest empty silhouette in the album.');
