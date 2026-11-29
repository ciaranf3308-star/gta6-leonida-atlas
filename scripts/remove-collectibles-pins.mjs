#!/usr/bin/env node
/**
 * Takedown for the fbrito non-card collectibles import — remove pins
 * by pin id (collectible:fbrito-<id> or collectible:gtatown-<slug>).
 *
 *   node scripts/remove-collectibles-pins.mjs --ids <id1,id2,...> [--reason "..."]
 *   node scripts/remove-collectibles-pins.mjs --all --yes [--reason "..."]
 *
 * Moves the matching entries from the manifest's `resolved` list to its
 * `removed` list (with removedAt + reason), then re-runs
 * scripts/apply-fbrito-collectibles-import.mjs, which deletes their pins
 * from src/data/collectibles-fbrito-pins.generated.ts. The pins file is
 * always rewritten from the manifest, so removal is complete by
 * construction. This import touches no checklist slots and no
 * host-pinned places, so there is nothing to restore.
 *
 * `--all` removes the whole import (all pins). It requires `--yes`
 * so an accidental run cannot wipe the import.
 *
 * See hidden_files/v0333-data/IMPORT-OVERRIDE.md §6 for the full
 * takedown procedure.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { isCollectiblePinId } from './apply-fbrito-collectibles-import.mjs';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST_PATH = resolve(repoRoot, 'scripts', 'fbrito-collectibles-manifest.json');

function arg(name) {
  const i = process.argv.indexOf(name);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : null;
}
const idsArg = arg('--ids');
const removeAll = process.argv.includes('--all');
const yes = process.argv.includes('--yes');
const reason = arg('--reason') ?? 'takedown';

if (!idsArg && !removeAll) {
  console.error('Usage: node scripts/remove-collectibles-pins.mjs --ids <id1,id2,...> [--reason "..."]');
  console.error('   or: node scripts/remove-collectibles-pins.mjs --all --yes [--reason "..."]');
  process.exit(2);
}
if (removeAll && !yes) {
  console.error('Refusing to remove the whole import without --yes.');
  process.exit(2);
}

const manifest = JSON.parse(readFileSync(MANIFEST_PATH, 'utf8'));
const wanted = removeAll
  ? manifest.resolved.map((r) => r.pinId)
  : idsArg.split(',').map((s) => s.trim()).filter(Boolean);
for (const id of wanted) {
  if (!isCollectiblePinId(id)) {
    console.error(`not a collectibles pin id: ${id}`);
    process.exit(1);
  }
}
const removedAt = new Date().toISOString();
const moved = [];
for (const id of wanted) {
  const idx = manifest.resolved.findIndex((r) => r.pinId === id);
  if (idx < 0) {
    if ((manifest.removed ?? []).some((r) => r.pinId === id)) {
      console.log(`already removed: ${id} (skipped)`);
      continue;
    }
    console.error(`pin id not in the import's resolved list: ${id}`);
    process.exit(1);
  }
  const entry = manifest.resolved[idx];
  manifest.resolved.splice(idx, 1);
  manifest.removed = manifest.removed ?? [];
  manifest.removed.push({ ...entry, removedAt, reason });
  moved.push(entry);
}
if (moved.length === 0) {
  console.log('Nothing to remove.');
  process.exit(0);
}
writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n');
console.log(`Removed ${moved.length} collectible pin(s) from the manifest (${reason}):`);
for (const m of moved) console.log(`- ${m.pinId} (${m.kind} / ${m.title})`);
console.log('Re-applying the import to remove pins…');
execFileSync(process.execPath, [resolve(repoRoot, 'scripts', 'apply-fbrito-collectibles-import.mjs')], { stdio: 'inherit' });
console.log('Done. Verify with: node scripts/apply-fbrito-collectibles-import.mjs --check');
