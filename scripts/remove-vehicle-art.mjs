#!/usr/bin/env node
/**
 * Takedown for the bundled vehicle art — remove art by vehicle id.
 *
 *   node scripts/remove-vehicle-art.mjs --ids <vehicle:id1,vehicle:id2,...> [--reason "..."]
 *   node scripts/remove-vehicle-art.mjs --all --yes [--reason "..."]
 *
 * Moves the matching records from the manifest's `resolved` list to
 * its `removed` list (with removedAt + reason), deletes their asset
 * files from public/assets/vehicles/, then re-runs
 * scripts/build-vehicle-art.mjs, which drops them from
 * src/data/vehicle-art.generated.ts. Their vehicles fall back to the
 * honest empty silhouette in the hub — nothing else changes: the
 * vehicle, its catalogue record and its personal state are untouched.
 * (The pristine originals under hidden_files/vehicle-art/staged/ are
 * kept for audit; deleting them is a separate, deliberate step.)
 *
 * `--all` removes all bundled vehicle art. It requires `--yes` so an
 * accidental run cannot wipe the hub art.
 *
 * See hidden_files/vehicle-art/COVERAGE.md for the provenance note
 * and the per-vehicle coverage this takedown protects.
 */
import { readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST_PATH = resolve(repoRoot, 'scripts', 'vehicle-art-manifest.json');

function arg(name) {
  const i = process.argv.indexOf(name);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : null;
}
const idsArg = arg('--ids');
const removeAll = process.argv.includes('--all');
const yes = process.argv.includes('--yes');
const reason = arg('--reason') ?? 'takedown';

if (!idsArg && !removeAll) {
  console.error('Usage: node scripts/remove-vehicle-art.mjs --ids <vehicle:id1,vehicle:id2,...> [--reason "..."]');
  console.error('   or: node scripts/remove-vehicle-art.mjs --all --yes [--reason "..."]');
  process.exit(2);
}
if (removeAll && !yes) {
  console.error('Refusing to remove all bundled vehicle art without --yes.');
  process.exit(2);
}

const manifest = JSON.parse(readFileSync(MANIFEST_PATH, 'utf8'));
const wanted = removeAll
  ? [...new Set((manifest.resolved ?? []).map((r) => r.itemId))]
  : idsArg.split(',').map((s) => s.trim()).filter(Boolean);
const removedAt = new Date().toISOString();
const moved = [];
for (const itemId of wanted) {
  const hits = (manifest.resolved ?? []).filter((r) => r.itemId === itemId);
  if (hits.length === 0) {
    if ((manifest.removed ?? []).some((r) => r.itemId === itemId)) {
      console.log(`already removed: ${itemId} (skipped)`);
      continue;
    }
    console.error(`item id not in the vehicle-art manifest's resolved list: ${itemId}`);
    process.exit(1);
  }
  manifest.resolved = manifest.resolved.filter((r) => r.itemId !== itemId);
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
console.log(`Removed ${moved.length} vehicle-art file(s) from ${new Set(moved.map((m) => m.itemId)).size} vehicle(s) (${reason}):`);
for (const m of moved) console.log(`- ${m.itemId} (${m.view}, ${m.sourceSite})`);
console.log('Rebuilding the generated art file…');
execFileSync(process.execPath, [resolve(repoRoot, 'scripts', 'build-vehicle-art.mjs')], { stdio: 'inherit' });
console.log('Done. The vehicles now show the honest empty silhouette in the hub.');
