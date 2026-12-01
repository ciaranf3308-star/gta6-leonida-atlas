#!/usr/bin/env node
/**
 * Takedown for the bundled other-collectibles art — remove art by item id.
 *
 *   node scripts/remove-other-collectibles-art.mjs --ids <itemId1,itemId2,...> [--reason "..."]
 *   node scripts/remove-other-collectibles-art.mjs --all --yes [--reason "..."]
 *
 * Moves the matching records from the manifest's `resolved` list to
 * its `removed` list (with removedAt + reason), deletes their asset
 * files from public/assets/other-collectibles/, then re-runs
 * scripts/build-other-collectibles-art.mjs, which drops them from
 * src/data/other-collectibles-art.generated.ts. Their items fall back
 * to the honest empty silhouette in the album — nothing else changes:
 * the item, its pin and its completion record are untouched.
 *
 * `--all` removes all bundled other-collectibles art. It requires
 * `--yes` so an accidental run cannot wipe the album art.
 *
 * See hidden_files/other-collectibles-art/COVERAGE.md for the
 * provenance note and the per-item coverage this takedown protects.
 */
import { readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST_PATH = resolve(repoRoot, 'scripts', 'other-collectibles-art-manifest.json');

function arg(name) {
  const i = process.argv.indexOf(name);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : null;
}
const idsArg = arg('--ids');
const removeAll = process.argv.includes('--all');
const yes = process.argv.includes('--yes');
const reason = arg('--reason') ?? 'takedown';

if (!idsArg && !removeAll) {
  console.error('Usage: node scripts/remove-other-collectibles-art.mjs --ids <itemId1,itemId2,...> [--reason "..."]');
  console.error('   or: node scripts/remove-other-collectibles-art.mjs --all --yes [--reason "..."]');
  process.exit(2);
}
if (removeAll && !yes) {
  console.error('Refusing to remove all bundled other-collectibles art without --yes.');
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
    console.error(`item id not in the other-collectibles-art manifest's resolved list: ${itemId}`);
    process.exit(1);
  }
  manifest.resolved = manifest.resolved.filter((r) => r.itemId !== itemId);
  manifest.removed = manifest.removed ?? [];
  for (const entry of hits) {
    manifest.removed.push({ ...entry, removedAt, reason });
    // A shared file stays on disk while another resolved record
    // still points at it (v0.34.4 model matches share one file
    // across pins); delete it only when nothing references it.
    const stillUsed = manifest.resolved.some((r) => r.localFile === entry.localFile);
    const file = resolve(repoRoot, entry.localFile);
    if (stillUsed) {
      console.log(`kept on disk (still used by another pin): ${entry.localFile}`);
    } else if (existsSync(file)) {
      rmSync(file);
    }
    moved.push(entry);
  }
}
if (moved.length === 0) {
  console.log('Nothing to remove.');
  process.exit(0);
}
writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n');
console.log(`Removed ${moved.length} other-collectibles-art file(s) from ${new Set(moved.map((m) => m.itemId)).size} item(s) (${reason}):`);
for (const m of moved) console.log(`- ${m.itemId} (${m.view}, ${m.sourceSite})`);
console.log('Rebuilding the generated art file…');
execFileSync(process.execPath, [resolve(repoRoot, 'scripts', 'build-other-collectibles-art.mjs')], { stdio: 'inherit' });
console.log('Done. The items now show the honest empty silhouette in the album.');
