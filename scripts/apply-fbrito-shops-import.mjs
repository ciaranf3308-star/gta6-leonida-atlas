#!/usr/bin/env node
/**
 * Apply (reconcile) the fbrito shops import onto the generated pins
 * file, or verify it (`--check`), from the manifest.
 *
 *   node scripts/apply-fbrito-shops-import.mjs [--check]
 *
 * Reads `scripts/fbrito-shops-manifest.json` and renders
 * `src/data/shops-fbrito-pins.generated.ts` wholesale from the
 * manifest's `resolved` list minus its `removed` list (806 pins:
 * clothes, hair salons, shoe shops, tattoo parlours, Ammu-Nations,
 * gas stations, electronics, car washes, vehicle rentals, mod shops,
 * street food, bars, restaurants, nightclubs, convenience stores,
 * liquor stores, Pay 'n' Spray garages, pawn shops, arcades, pool
 * tables, mini golf).
 *
 * HARD RULES (violations abort, nothing is written):
 *   1. No pin id may collide with an existing catalogue place id
 *      (checked against src/data/collectables.ts + src/data/loot-map.ts
 *      + src/data/card-fbrito-pins.generated.ts +
 *      src/data/collectibles-fbrito-pins.generated.ts).
 *   2. Every pin carries per-record provenance (source name + URL +
 *      record id) and evidence "approximate" (NEVER "verified").
 *   3. Never move a host-pinned slot — this import touches no
 *      checklist slots at all (it adds standalone pins only).
 *   4. No imported pin carries 'enterable': fbrito never states
 *      enterability per shop, so no robbery-shop / interior opportunity
 *      derives from these pins.
 *
 * Category (the Find filing) mirrors src/data/catalogue.ts
 * `categoryFor` + `shopMapIndex` for these layers: shops-weapons ->
 * 'weapons', shops-style -> 'style', shops-vehicles -> 'vehicles',
 * shops-food -> 'food-drink', shops-pawn -> 'food-drink' (generic
 * retail sits with Food & Drink), activities-arcade -> 'activities'.
 * tests/unit/shops-import.test.ts asserts every generated pin's
 * category against the real `categoryFor` (exported for the test), so
 * drift between this script and the app fails the suite.
 *
 * Takedown: `node scripts/remove-shops-pins.mjs --ids <...>` moves ids
 * to the manifest's `removed` list; re-running this script then drops
 * their pins from the generated file. The pins file is always
 * rewritten from the manifest, so removal is complete by construction.
 *
 * See hidden_files/v0335-shops/JOIN-REPORT.md (provenance note +
 * takedown procedure) and scripts/fbrito-shops-manifest.json (the
 * per-record join: fbrito id, kind, gt cross-reference).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST_PATH = resolve(repoRoot, 'scripts', 'fbrito-shops-manifest.json');
const PINS_PATH = resolve(repoRoot, 'src', 'data', 'shops-fbrito-pins.generated.ts');

export const FBRITO_PIN_PREFIX = 'shop:fbrito-';
export const GTATOWN_PIN_PREFIX = 'shop:gtatown-';
export function pinIdForFbrito(fbritoId) { return `${FBRITO_PIN_PREFIX}${fbritoId}`; }
export function pinIdForGt(gtApiId) { return `${GTATOWN_PIN_PREFIX}${gtApiId}`; }
export function isShopPinId(id) {
  return typeof id === 'string' && (id.startsWith(FBRITO_PIN_PREFIX) || id.startsWith(GTATOWN_PIN_PREFIX));
}

/** Active resolved entries (manifest.resolved minus manifest.removed). */
export function activeResolved(manifest) {
  const removed = new Set((manifest.removed ?? []).map((r) => r.pinId));
  return manifest.resolved.filter((r) => !removed.has(r.pinId));
}

export const KIND_LABEL = {
  weapons: 'Ammu-Nation gun shop',
  clothes: 'Clothes shop',
  'hair-salon': 'Hair salon / barber',
  'shoe-shop': 'Shoe shop',
  tattoo: 'Tattoo parlour',
  'gas-station': 'Gas station',
  electronics: 'Electronics shop',
  'car-wash': 'Car wash',
  'vehicle-rental': 'Vehicle rental',
  'mod-shop': 'Vehicle mod shop',
  'street-food': 'Street food vendor',
  bar: 'Bar',
  restaurant: 'Restaurant',
  nightclub: 'Nightclub',
  'convenience-store': 'Convenience store',
  'liquor-store': 'Liquor store',
  'pay-n-spray': "Pay 'n' Spray",
  'pawn-shop': 'Pawn shop',
  arcade: 'Arcade',
  pool: 'Pool table',
  'mini-golf': 'Mini golf',
};

/** Generic names that need their area to read in a list / search. */
const GENERIC_NAME = /^(Car Wash|Gas Station|Pawn Shop|Pool|Bar|Restaurant|Liquor Store)$/i;

export function displayTitle(entry) {
  const area = entry.area ?? null;
  if (GENERIC_NAME.test(entry.title) && area) return `${entry.title} · ${area}`;
  return entry.title;
}

// The shop tags per kind (the GTADB-style tag that makes the game-db
// 'shop' opportunity fire + files the pin under the game's Map Index).
// Mirrors scripts/fbrito-shops-join.mjs CLASSIFY. Arcade / pool /
// mini-golf carry NO shop tag: the opportunity model has no 'activity'
// kind, and a wrong 'shop' opportunity would be worse than none.
export const KIND_TAGS = {
  weapons: ['#guns'],
  clothes: ['#clothes'],
  'hair-salon': ['#hair'],
  'shoe-shop': ['#shoes'],
  tattoo: ['#tattoos'],
  'gas-station': ['#gas'],
  electronics: ['#electronics'],
  'car-wash': ['#carwash'],
  'vehicle-rental': ['#rental'],
  'mod-shop': ['#modshop'],
  'street-food': ['#vendor'],
  bar: ['#bar'],
  restaurant: ['restaurant'],
  nightclub: ['#nightclub'],
  'convenience-store': ['#supermarket'],
  'liquor-store': ['#liquor'],
  'pay-n-spray': ["#pay'n'spray"],
  'pawn-shop': ['#fence', 'retail'],
  arcade: [],
  pool: [],
  'mini-golf': [],
};

/**
 * The Find category for a shop pin — mirrors src/data/catalogue.ts
 * `categoryFor` + `shopMapIndex` for these layers. The test suite
 * asserts the generated file against the real function, so a drift
 * here fails the build.
 */
export function categoryForShop(entry) {
  switch (entry.layerId) {
    case 'shops-weapons':
      return 'weapons';
    case 'shops-style':
      return 'style';
    case 'shops-vehicles':
      return 'vehicles';
    case 'shops-food':
    case 'shops-pawn':
      return 'food-drink';
    case 'activities-arcade':
      return 'activities';
    default:
      return 'exploration';
  }
}

export function pinFor(entry) {
  const label = KIND_LABEL[entry.kind] ?? entry.kind;
  const title = displayTitle(entry);
  let description;
  if (entry.method === 'gtatown-api') {
    description = `${label}. Position from gtatown's public API (gtatown.com) — ${entry.note ?? 'no Open GTA 6 Map record within 100u.'} Not a verified in-game position.`;
  } else {
    description = `${label}. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.`;
    if (entry.gtUrl && entry.gtAgreementU != null) {
      description += ` Cross-checked against gtatown's public API (position agrees within ${entry.gtAgreementU}u).`;
    }
    if (entry.note) description += ` ${entry.note}`;
  }
  return {
    id: entry.pinId,
    title,
    description,
    category: categoryForShop(entry),
    position: entry.position,
    layerId: entry.layerId,
    tags: [
      entry.tag,
      ...KIND_TAGS[entry.kind],
      entry.method === 'fbrito' ? 'fbrito-import' : 'gtatown-api',
    ],
    region: entry.area ?? 'Leonida',
    source: entry.method === 'fbrito'
      ? {
          title: 'Open GTA 6 Map (fbritoferreira) · CC BY 4.0',
          // The per-record viewer page, same as the card/collectible
          // pins — the manifest keeps the pinned-file blob URL as the
          // audit-trail sourceUrl; the sheet links the record itself.
          url: `https://fbritoferreira.github.io/gta6/?id=${entry.fbritoId}`,
        }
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
 *   node scripts/apply-fbrito-shops-import.mjs
 *
 * Candidate shop pins from the Open GTA 6 Map (fbritoferreira/gta6),
 * pinned commit ${s.pinnedCommit} (downloaded ${s.downloadedAt.slice(0, 10)},
 * ${s.byteSize.toLocaleString('en-US')} bytes, SHA-256
 * ${s.sha256.slice(0, 8)}…${s.sha256.slice(-7)}, ${s.records.toLocaleString('en-US')} records,
 * CC BY 4.0), cross-referenced against gtatown's public API
 * (https://gtatown.com/api/v1 — no key). Positions always come from
 * fbrito, never from gtatown's compilation, except the ${gtApiCount}
 * gtatown-API pins (no fbrito record within 100u — see the manifest).
 * See hidden_files/v0335-shops/JOIN-REPORT.md (provenance note +
 * takedown procedure) and scripts/fbrito-shops-manifest.json
 * (the per-record join: fbrito id, kind, gt cross-reference).
 *
 * These are CANDIDATE pins, evidence "approximate": the pin sits on the
 * converted coordinate, not on a verified in-game position. Never move
 * a host-pinned slot to match one. No pin carries 'enterable': fbrito
 * never states enterability per shop, so no robbery-shop / interior
 * opportunity derives from these pins. No screenshots or printed text
 * are bundled. Counts: ${pins.length} pins — ${counts}.
 */
import type { Place } from '../domain/types';

export const GENERATED_FBRITO_SHOP_PLACES: Place[] = ${JSON.stringify(pins, null, 2)};
`;
  return header;
}

/** Collect every existing catalogue place id (collision check). */
export function existingPlaceIds() {
  const ids = new Set();
  for (const rel of [
    'src/data/collectables.ts',
    'src/data/loot-map.ts',
    'src/data/card-fbrito-pins.generated.ts',
    'src/data/collectibles-fbrito-pins.generated.ts',
  ]) {
    const text = readFileSync(resolve(repoRoot, rel), 'utf8');
    for (const m of text.matchAll(/"id": "([^"]+)"/g)) ids.add(m[1]);
    for (const m of text.matchAll(/id: '([^']+)'/g)) ids.add(m[1]);
  }
  return ids;
}

/**
 * Compute the pins for the manifest, purely. Throws on any hard-rule
 * violation (id collision, missing kind/tag, non-approximate evidence,
 * an 'enterable' tag on an imported pin).
 */
export function computePins(manifest) {
  const entries = activeResolved(manifest);
  const seen = new Set();
  const errors = [];
  for (const e of entries) {
    if (!e.pinId || !isShopPinId(e.pinId)) errors.push(`bad pin id: ${e.pinId ?? '(missing)'}`);
    if (seen.has(e.pinId)) errors.push(`duplicate pin id in manifest: ${e.pinId}`);
    seen.add(e.pinId);
    if (!KIND_LABEL[e.kind]) errors.push(`unknown kind ${e.kind} on ${e.pinId}`);
    if (!e.tag) errors.push(`missing tag on ${e.pinId}`);
    if (!e.sourceUrl) errors.push(`missing sourceUrl on ${e.pinId}`);
    if (!e.layerId) errors.push(`missing layerId on ${e.pinId}`);
  }
  const existing = existingPlaceIds();
  for (const e of entries) {
    if (existing.has(e.pinId)) errors.push(`pin id collides with an existing catalogue place: ${e.pinId}`);
  }
  if (errors.length) throw new Error(`shops import aborted:\n- ${errors.join('\n- ')}`);
  const pins = entries.map(pinFor);
  for (const p of pins) {
    if (p.tags.includes('enterable')) {
      throw new Error(`shops import aborted: ${p.id} carries 'enterable' — fbrito never states enterability per shop`);
    }
    if (p.evidence !== 'approximate') {
      throw new Error(`shops import aborted: ${p.id} evidence is not "approximate"`);
    }
  }
  return pins;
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
  if (pinsText !== expected) return ['shops-fbrito-pins.generated.ts does not match the manifest (re-run node scripts/apply-fbrito-shops-import.mjs)'];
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
      console.error(`shops import check FAILED (${mismatches.length} mismatches):`);
      for (const m of mismatches) console.error(`- ${m}`);
      process.exit(1);
    }
    console.log('shops import check OK: pins match the manifest.');
    return;
  }
  const pins = computePins(manifest);
  writeFileSync(PINS_PATH, renderPinsFile(manifest, pins));
  const byKind = new Map();
  for (const p of manifest.resolved) byKind.set(p.kind, (byKind.get(p.kind) ?? 0) + 1);
  console.log(`shops import applied: ${pins.length} pins (${manifest.removed?.length ?? 0} removed).`);
  for (const [k, n] of [...byKind.entries()].sort((a, b) => b[1] - a[1])) console.log(`  ${k}: ${n}`);
}

const isMain = process.argv[1] && import.meta.url === new URL(`file://${resolve(process.argv[1])}`).href;
if (isMain) main();
