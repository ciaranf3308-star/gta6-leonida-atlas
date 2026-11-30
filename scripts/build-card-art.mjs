#!/usr/bin/env node
/**
 * Build src/data/card-art.generated.ts from scripts/card-art-manifest.json.
 *
 *   node scripts/build-card-art.mjs
 *
 * The manifest's `resolved` list is the source of truth: one record
 * per bundled image file (slot, view, local asset path, image URL,
 * source site + page, how it was matched, bytes + sha256). The
 * generated file exports:
 *   - CARD_ART_FILES: one record per file (full provenance, for tests
 *     and for the takedown script),
 *   - CARD_ART: per-slot {front, back} ArtworkRefs, the map
 *     game-db.ts overlays onto a slot whose own artwork is null,
 *   - CARD_ART_COVERAGE: the honest counts (front / back-only /
 *     missing of the 480 slots).
 *
 * Provenance note (standing): the art is Rockstar-owned gameplay
 * screenshots bundled in this personal app under the owner's
 * explicit override (2026-11-30, "Yes, scrape and bundle them
 * anyway") — never "licensed", never "verified". The record says so
 * in every ArtworkRef.license. Removal is scripts/remove-card-art.mjs.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST_PATH = resolve(repoRoot, 'scripts', 'card-art-manifest.json');
const OUT_PATH = resolve(repoRoot, 'src', 'data', 'card-art.generated.ts');

// The checklist has 480 slots (src/data/card-checklist.generated.ts);
// the album's own tests assert that number. This builder counts the
// art side only and derives "missing" from it.
const TOTAL_SLOTS = 480;

const manifest = JSON.parse(readFileSync(MANIFEST_PATH, 'utf8'));
const resolved = manifest.resolved ?? [];
// An empty resolved list is valid: a full takedown (--all --yes) leaves
// the album with no bundled art at all, and the generated file must say
// so (empty CARD_ART, all 480 slots missing) rather than failing.

const esc = (s) => JSON.stringify(s);

// Per-file records, sorted for a stable diff.
const files = [...resolved].sort((a, b) =>
  a.slotId === b.slotId
    ? a.view.localeCompare(b.view)
    : a.slotId.localeCompare(b.slotId),
);

// Per-slot map.
const bySlot = new Map();
for (const f of files) {
  if (!bySlot.has(f.slotId)) bySlot.set(f.slotId, { front: null, back: null });
  const ref = {
    kind: 'bundled',
    url: f.localFile.replace(/^public\//, ''),
    sourceTitle: f.sourceSite,
    sourceUrl: f.sourcePage,
    license:
      'Rockstar-owned gameplay screenshot, bundled in this personal app under the owner override; not licensed, not verified',
  };
  bySlot.get(f.slotId)[f.view] = ref;
}

let withFront = 0;
let backOnly = 0;
for (const { front, back } of bySlot.values()) {
  if (front) withFront++;
  else if (back) backOnly++;
}
const coverage = {
  slots: TOTAL_SLOTS,
  withArt: bySlot.size,
  withFront,
  backOnly,
  missing: TOTAL_SLOTS - bySlot.size,
  files: files.length,
};

const header = `/**
 * GENERATED — do not edit by hand. Rebuild with:
 *   node scripts/build-card-art.mjs
 *
 * Bundled trading-card pictures: one record per image file, mapped
 * to its checklist slot by name + tier + set (never guessed — an
 * ambiguous image stays unmapped). Coverage ${coverage.withFront} of
 * ${TOTAL_SLOTS} slots with a front face, ${coverage.backOnly} with a
 * back view only, ${coverage.missing} with no published picture
 * anywhere. Per-set coverage lives in
 * hidden_files/v0337-cardart/COVERAGE.md.
 *
 * Sources: NiaMeowDB (meowdb.com/gta6/collectibles/cards — row
 * images + section figures), GTADB set guides + trading-cards hub
 * (gtadb.net), Push Square dancer guides (pushsquare.com). Every
 * record carries its source site, its source page URL and the
 * image's own URL. The pictures are Rockstar-owned gameplay
 * screenshots bundled in this personal app under the owner's
 * explicit override (2026-11-30) — the ArtworkRef.license on every
 * record says so plainly. They are never "licensed" and never
 * "verified". Takedown: scripts/remove-card-art.mjs (--ids or
 * --all --yes). No AI-generated card faces anywhere: a slot with no
 * published picture stays the honest empty silhouette in the album.
 *
 * The art is lazy-loaded per album view (the <img> loads only when
 * its card renders) and is NOT in the service-worker offline core.
 */
import type { ArtworkRef } from '../domain/album';

/** One bundled image file, with its full provenance. */
export interface BundledCardArtFile {
  slotId: string;
  view: 'front' | 'back';
  /** Asset path under the app root (prefix with import.meta.env.BASE_URL). */
  url: string;
  /** The image's own URL on the source site. */
  imageUrl: string;
  sourceSite: string;
  sourcePage: string;
  /** How this image was matched to this slot. */
  how: string;
  note: string;
  bytes: number;
  sha256: string;
}

export interface BundledCardArt {
  front: ArtworkRef | null;
  back: ArtworkRef | null;
}
`;

const fileLines = files.map(
  (f) =>
    `  {\n` +
    `    slotId: ${esc(f.slotId)},\n` +
    `    view: ${esc(f.view)},\n` +
    `    url: ${esc(f.localFile.replace(/^public\//, ''))},\n` +
    `    imageUrl: ${esc(f.imageUrl)},\n` +
    `    sourceSite: ${esc(f.sourceSite)},\n` +
    `    sourcePage: ${esc(f.sourcePage)},\n` +
    `    how: ${esc(f.how)},\n` +
    `    note: ${esc(f.note ?? '')},\n` +
    `    bytes: ${f.bytes},\n` +
    `    sha256: ${esc(f.sha256)},\n` +
    `  },`,
);

const slotLines = [...bySlot.entries()]
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([slotId, { front, back }]) => {
    const ref = (r) =>
      r === null
        ? 'null'
        : `{\n      kind: 'bundled',\n      url: ${esc(r.url)},\n      sourceTitle: ${esc(r.sourceTitle)},\n      sourceUrl: ${esc(r.sourceUrl)},\n      license: ${esc(r.license)},\n    }`;
    return `  ${esc(slotId)}: { front: ${ref(front)}, back: ${ref(back)} },`;
  });

const out = `${header}
export const CARD_ART_FILES: BundledCardArtFile[] = [
${fileLines.join('\n')}
];

/** Per-slot bundled art, keyed by checklist slot id. */
export const CARD_ART: Readonly<Record<string, BundledCardArt>> = {
${slotLines.join('\n')}
};

export const CARD_ART_COVERAGE = ${JSON.stringify(coverage, null, 2)};
`;

writeFileSync(OUT_PATH, out);
console.log(
  `wrote ${OUT_PATH}: ${files.length} files, ${bySlot.size} slots, ` +
    `${coverage.withFront} front / ${coverage.backOnly} back-only / ${coverage.missing} missing of ${TOTAL_SLOTS}`,
);
