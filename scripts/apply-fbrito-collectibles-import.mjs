#!/usr/bin/env node
/**
 * Apply (reconcile) the fbrito non-card collectibles import onto the
 * generated pins file, or verify it (`--check`), from the manifest.
 *
 *   node scripts/apply-fbrito-collectibles-import.mjs [--check]
 *
 * Reads `scripts/fbrito-collectibles-manifest.json` and renders
 * `src/data/collectibles-fbrito-pins.generated.ts` wholesale from the
 * manifest's `resolved` list minus its `removed` list (1,921 pins:
 * hoops, magazines, vehicles, flamingos, loot boxes, drug stashes,
 * scoop, meteorites, murals, treasure, easter eggs, bottles,
 * underwater, watches, waink, meditations).
 *
 * HARD RULES (violations abort, nothing is written):
 *   1. No pin id may collide with an existing catalogue place id
 *      (checked against src/data/collectables.ts + src/data/loot-map.ts).
 *   2. Every pin carries per-record provenance (source name + URL +
 *      record id) and evidence "approximate" (NEVER "verified").
 *   3. Never move a host-pinned slot — this import touches no
 *      checklist slots at all (it adds standalone pins only).
 *
 * Takedown: `node scripts/remove-collectibles-pins.mjs --ids <...>`
 * moves ids to the manifest's `removed` list; re-running this script
 * then drops their pins from the generated file. The pins file is
 * always rewritten from the manifest, so removal is complete by
 * construction.
 *
 * See hidden_files/v0333-data/IMPORT-OVERRIDE.md (provenance note +
 * takedown procedure) and scripts/fbrito-collectibles-manifest.json
 * (the per-record join: fbrito id, kind, gt cross-reference).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST_PATH = resolve(repoRoot, 'scripts', 'fbrito-collectibles-manifest.json');
const PINS_PATH = resolve(repoRoot, 'src', 'data', 'collectibles-fbrito-pins.generated.ts');

export const FBRITO_PIN_PREFIX = 'collectible:fbrito-';
export const GTATOWN_PIN_PREFIX = 'collectible:gtatown-';
export function pinIdForFbrito(fbritoId) { return `${FBRITO_PIN_PREFIX}${fbritoId}`; }
export function pinIdForGt(gtApiId) { return `${GTATOWN_PIN_PREFIX}${gtApiId}`; }
export function isCollectiblePinId(id) {
  return typeof id === 'string' && (id.startsWith(FBRITO_PIN_PREFIX) || id.startsWith(GTATOWN_PIN_PREFIX));
}

/** Active resolved entries (manifest.resolved minus manifest.removed). */
export function activeResolved(manifest) {
  const removed = new Set((manifest.removed ?? []).map((r) => r.pinId));
  return manifest.resolved.filter((r) => !removed.has(r.pinId));
}

export const KIND_LABEL = {
  hoops: 'Basketball hoop',
  magazines: 'Magazine / book',
  vehicles: 'Standout vehicle',
  flamingos: 'Cocaine Flamingo',
  'loot-box': 'Yellow loot box',
  'drug-stash': 'Drug stash',
  waink: 'WAiNK scan',
  meteorites: 'Meteorite',
  treasure: 'Shipwreck treasure',
  murals: 'Mural / street art',
  bottles: 'Message in a bottle',
  meditations: 'Meditation spot',
  scoop: 'SCOOP container',
  'easter-eggs': 'Easter egg',
  underwater: 'Underwater package',
  watches: 'Luxury watch',
};

/** Generic names that need their area to read in a list / search. */
const GENERIC_NAME = /^(Yellow Loot Box|Luxury Watch|Cocaine Flamingo[s]?|SCOOP Container[s]?(\s\(.*\))?|Meditation Spot)$/i;

export function displayTitle(entry) {
  // The fbrito 'other' records carry no area; the matched gtatown spot
  // does (gtArea) — use it so a generic name still reads in a list.
  const area = entry.area ?? entry.gtArea ?? null;
  if (GENERIC_NAME.test(entry.title) && area) return `${entry.title} · ${area}`;
  return entry.title;
}

export function pinFor(entry) {
  const label = KIND_LABEL[entry.kind] ?? entry.kind;
  const title = displayTitle(entry);
  let description;
  if (entry.method === 'gtatown-api') {
    description = `${label}. Position from gtatown's public API (gtatown.com) — no Open GTA 6 Map record within 100u. Not a verified in-game position.`;
  } else {
    description = `${label}. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.`;
    if (entry.gtUrl && entry.gtAgreementU != null) {
      description += ` Cross-checked against gtatown's public API (position agrees within ${entry.gtAgreementU}u).`;
    }
    if (entry.gtNote) description += ` ${entry.gtNote}`;
  }
  return {
    id: entry.pinId,
    title,
    description,
    category: 'collectibles',
    position: entry.position,
    layerId: 'loot-collectibles',
    tags: ['collectible', entry.tag, entry.method === 'fbrito' ? 'fbrito-import' : 'gtatown-api'],
    region: entry.area ?? entry.gtArea ?? 'Leonida',
    source: entry.method === 'fbrito'
      ? { title: 'Open GTA 6 Map (fbritoferreira) · CC BY 4.0', url: entry.sourceUrl }
      : { title: 'gtatown public API', url: entry.sourceUrl },
    evidence: 'approximate',
  };
}

export function renderPinsFile(manifest, pins) {
  const s = manifest.source;
  const byKind = new Map();
  for (const e of activeResolved(manifest)) byKind.set(e.kind, (byKind.get(e.kind) ?? 0) + 1);
  const counts = [...byKind.entries()].sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${n}`).join(', ');
  const gtApiCount = activeResolved(manifest).filter((e) => e.method === 'gtatown-api').length;
  const header = `/**
 * GENERATED — do not edit by hand. Rebuild with:
 *   node scripts/apply-fbrito-collectibles-import.mjs
 *
 * Candidate collectible pins from the Open GTA 6 Map (fbritoferreira/gta6),
 * pinned commit ${s.pinnedCommit} (downloaded ${s.downloadedAt.slice(0, 10)},
 * ${s.byteSize.toLocaleString('en-US')} bytes, SHA-256
 * ${s.sha256.slice(0, 8)}…${s.sha256.slice(-7)}, ${s.records.toLocaleString('en-US')} records,
 * CC BY 4.0), cross-referenced against gtatown's public API
 * (https://gtatown.com/api/v1 — no key). Positions always come from
 * fbrito, never from gtatown's compilation, except the ${gtApiCount}
 * gtatown-API pins (no fbrito record within 100u — see the manifest).
 * See hidden_files/v0333-data/IMPORT-OVERRIDE.md (provenance note +
 * takedown procedure) and scripts/fbrito-collectibles-manifest.json
 * (the per-record join: fbrito id, kind, gt cross-reference).
 *
 * These are CANDIDATE pins, evidence "approximate": the pin sits on the
 * converted coordinate, not on a verified in-game position. Never move
 * a host-pinned slot to match one. No screenshots or printed text are
 * bundled. Counts: ${pins.length} pins — ${counts}.
 */
import type { Place } from '../domain/types';

export const GENERATED_FBRITO_COLLECTIBLE_PLACES: Place[] = ${JSON.stringify(pins, null, 2)};
`;
  return header;
}

/** Collect every existing catalogue place id (collision check). */
export function existingPlaceIds() {
  const ids = new Set();
  for (const rel of ['src/data/collectables.ts', 'src/data/loot-map.ts', 'src/data/card-fbrito-pins.generated.ts']) {
    const text = readFileSync(resolve(repoRoot, rel), 'utf8');
    for (const m of text.matchAll(/"id": "([^"]+)"/g)) ids.add(m[1]);
    for (const m of text.matchAll(/id: '([^']+)'/g)) ids.add(m[1]);
  }
  return ids;
}

/**
 * Compute the pins for the manifest, purely. Throws on any hard-rule
 * violation (id collision, missing kind/tag, non-approximate evidence).
 */
export function computePins(manifest) {
  const entries = activeResolved(manifest);
  const seen = new Set();
  const errors = [];
  for (const e of entries) {
    if (!e.pinId || !isCollectiblePinId(e.pinId)) errors.push(`bad pin id: ${e.pinId ?? '(missing)'}`);
    if (seen.has(e.pinId)) errors.push(`duplicate pin id in manifest: ${e.pinId}`);
    seen.add(e.pinId);
    if (!KIND_LABEL[e.kind]) errors.push(`unknown kind ${e.kind} on ${e.pinId}`);
    if (!e.tag) errors.push(`missing tag on ${e.pinId}`);
    if (!e.sourceUrl) errors.push(`missing sourceUrl on ${e.pinId}`);
  }
  const existing = existingPlaceIds();
  for (const e of entries) {
    if (existing.has(e.pinId)) errors.push(`pin id collides with an existing catalogue place: ${e.pinId}`);
  }
  if (errors.length) throw new Error(`collectibles import aborted:\n- ${errors.join('\n- ')}`);
  return entries.map(pinFor);
}

/** Verify the committed file matches the manifest (no writes). */
export function checkFiles(manifest, pinsText) {
  let pins;
  try {
    pins = computePins(manifest);
  } catch (error) {
    return [`computePins threw: ${error.message}`];
  }
  const expected = renderPinsFile(manifest, pins);
  if (pinsText !== expected) return ['collectibles-fbrito-pins.generated.ts does not match the manifest (re-run node scripts/apply-fbrito-collectibles-import.mjs)'];
  return [];
}

function main() {
  const checkOnly = process.argv.includes('--check');
  const manifest = JSON.parse(readFileSync(MANIFEST_PATH, 'utf8'));
  const pinsText = (() => {
    try { return readFileSync(PINS_PATH, 'utf8'); } catch { return ''; }
  })();
  if (checkOnly) {
    const mismatches = checkFiles(manifest, pinsText);
    if (mismatches.length) {
      console.error(`collectibles import check FAILED (${mismatches.length} mismatches):`);
      for (const m of mismatches) console.error(`- ${m}`);
      process.exit(1);
    }
    console.log('collectibles import check OK: pins match the manifest.');
    return;
  }
  const pins = computePins(manifest);
  writeFileSync(PINS_PATH, renderPinsFile(manifest, pins));
  const byKind = new Map();
  for (const p of manifest.resolved) byKind.set(p.kind, (byKind.get(p.kind) ?? 0) + 1);
  console.log(`collectibles import applied: ${pins.length} pins (${manifest.removed?.length ?? 0} removed).`);
  for (const [k, n] of [...byKind.entries()].sort((a, b) => b[1] - a[1])) console.log(`  ${k}: ${n}`);
}

const isMain = process.argv[1] && import.meta.url === new URL(`file://${resolve(process.argv[1])}`).href;
if (isMain) main();
