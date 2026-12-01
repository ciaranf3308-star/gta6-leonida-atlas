#!/usr/bin/env node
/**
 * Build src/data/other-collectibles-art.generated.ts from
 * scripts/other-collectibles-art-manifest.json.
 *
 *   node scripts/build-other-collectibles-art.mjs
 *
 * The manifest's `resolved` list is the source of truth: one record
 * per bundled image file (item id, view, local asset path, image URL,
 * source site + page, how it was matched, bytes + sha256). The
 * generated file exports:
 *   - OTHER_COLLECTIBLES_ART_FILES: one record per file (full
 *     provenance, for tests and for the takedown script),
 *   - OTHER_COLLECTIBLES_ART: per-item {front, back} ArtworkRefs, the
 *     map game-db.ts overlays onto a loot (non-card) item whose own
 *     artwork is null,
 *   - OTHER_COLLECTIBLES_ART_COVERAGE: the honest counts (with art /
 *     missing of the 115 non-card collectibles).
 *
 * This is deliberately a SEPARATE manifest + builder from the card
 * art lane (scripts/build-card-art.mjs): the card builder hardcodes
 * TOTAL_SLOTS=480 and derives card coverage from it, so mixing these
 * 115 non-cards in would corrupt those counts.
 *
 * Provenance note (standing): the art is Rockstar-owned gameplay
 * screenshots bundled in this personal app under the owner's
 * explicit override (2026-11-30, "Yes, scrape and bundle them
 * anyway") — never "licensed", never "verified". The record says so
 * in every ArtworkRef.license. Removal is
 * scripts/remove-other-collectibles-art.mjs.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST_PATH = resolve(repoRoot, 'scripts', 'other-collectibles-art-manifest.json');
const OUT_PATH = resolve(repoRoot, 'src', 'data', 'other-collectibles-art.generated.ts');

// The non-card collectibles in scope: the original 17 (1 watch,
// 10 meditations, 5 magazines, 1 WAiNK scan — lootPlaceToItem in
// src/domain/game-db.ts) PLUS the 36 Loot Map watch pins
// (collectible:fbrito-luxury-watch-* and the gtatown safe watch)
// PLUS the 62 distinct Magazines/books/comics items from the
// fbrito import (20 readable titles, 7 book swaps, 14 magazine
// tattoos, 20 style magazines, 1 scrapbook — see
// hidden_files/other-collectibles-art/COVERAGE.md for the row-by-row
// classification: 62 owning pins, 62 covered-by-tier repeat spots,
// 3 not distinct items). The 17 originals are shared by both
// framings, so the union is 17 + 36 + 62 = 115. The album's own
// tests assert that number. This builder counts the art side only
// and derives "missing" from it.
const TOTAL_ITEMS = 115;

const manifest = JSON.parse(readFileSync(MANIFEST_PATH, 'utf8'));
const resolved = manifest.resolved ?? [];
// An empty resolved list is valid: a full takedown (--all --yes) leaves
// the other collectibles with no bundled art at all, and the generated
// file must say so (empty OTHER_COLLECTIBLES_ART, all 53 items missing)
// rather than failing.

const esc = (s) => JSON.stringify(s);

// Per-file records, sorted for a stable diff.
const files = [...resolved].sort((a, b) =>
  a.itemId === b.itemId
    ? a.view.localeCompare(b.view)
    : a.itemId.localeCompare(b.itemId),
);

// Per-item map.
const byItem = new Map();
for (const f of files) {
  if (!byItem.has(f.itemId)) byItem.set(f.itemId, { front: null, back: null });
  const ref = {
    kind: 'bundled',
    url: f.localFile.replace(/^public\//, ''),
    sourceTitle: f.sourceSite,
    sourceUrl: f.sourcePage,
    license:
      'Rockstar-owned gameplay screenshot, bundled in this personal app under the owner override; not licensed, not verified',
  };
  byItem.get(f.itemId)[f.view] = ref;
}

let withFront = 0;
let backOnly = 0;
for (const { front, back } of byItem.values()) {
  if (front) withFront++;
  else if (back) backOnly++;
}
const coverage = {
  items: TOTAL_ITEMS,
  withArt: byItem.size,
  withFront,
  backOnly,
  missing: TOTAL_ITEMS - byItem.size,
  files: files.length,
};

const header = `/**
 * GENERATED — do not edit by hand. Rebuild with:
 *   node scripts/build-other-collectibles-art.mjs
 *
 * Bundled pictures for the 115 non-card collectibles (the original
 * 17: 1 watch, 10 meditations, 5 magazines, 1 WAiNK scan; plus the
 * 36 Loot Map watch pins; plus the 62 distinct Magazines/books/comics
 * items from the fbrito import): one record per image file, mapped to
 * its loot item id (never guessed — an ambiguous image stays
 * unmapped). Coverage ${coverage.withFront} of
 * ${TOTAL_ITEMS} items with a front picture, ${coverage.backOnly} with
 * a back view only, ${coverage.missing} with no published picture
 * anywhere. Per-item coverage lives in
 * hidden_files/other-collectibles-art/COVERAGE.md.
 *
 * Sources: PowerPyx (powerpyx.com — Hit Kingpin Bowling walkthrough,
 * all-meditation-spot-locations, all-magazines-books-comics-locations,
 * all-luxury-watches-locations, all-book-swap-locations,
 * all-magazine-tattoos-locations), Push Square (pushsquare.com —
 * Key Lento collectibles guide), VicePulse (vicepulse.games —
 * community map screenshots for the Square Goatee and Dazzle style
 * magazines) and Middle East Gamer (middleeastgamer.com — Bonnie
 * and Clyde easter egg, scrapbook). Every record carries its source
 * site, its source page URL and the image's own URL. The pictures
 * are Rockstar-owned gameplay screenshots bundled in this personal
 * app under the owner's explicit override (2026-11-30) — the
 * ArtworkRef.license on every record says so plainly. They are never
 * "licensed" and never "verified". Takedown:
 * scripts/remove-other-collectibles-art.mjs (--ids or --all --yes).
 * No AI-generated pictures anywhere: an item with no published
 * picture stays the honest empty silhouette in the album.
 *
 * The Kingpin watch shot shows Lucia at the table with the WATCH
 * prompt visible — the watch itself is small in frame. That is the
 * best published shot of the pickup; it is bundled as-is, and the
 * manifest note says so.
 *
 * Watch pins: 31 of the 36 Loot Map watches carry a PowerPyx
 * luxury-watches pickup shot. 24 are the pin's own placement; 7 are
 * model matches (003, 034, 035 — same watch model, different
 * placement — plus 007, 014, 015 and the gtatown safe watch, added
 * v0.34.4 under the owner's "all images for all collectables"
 * scope: the same model shot shared across pins, and the manifest
 * note says so on each). 5 pins have no published picture anywhere
 * checked (002, 011, 012, 020, 025) — they stay the honest empty
 * silhouette, and COVERAGE.md records what was checked. A shared
 * image is allowed ONLY as a model match: every record sharing an
 * imageUrl must carry how 'model-pickup' and a note starting
 * 'Model match, not the pin' — an un-noted share is a failure
 * (see tests/unit/other-collectibles-art.test.ts).
 *
 * The art is lazy-loaded per album view (the <img> loads only when
 * its item renders) and is NOT in the service-worker offline core.
 */
import type { ArtworkRef } from '../domain/album';

/** One bundled image file, with its full provenance. */
export interface BundledOtherCollectiblesArtFile {
  itemId: string;
  kind: string;
  title: string;
  view: 'front' | 'back';
  /** Asset path under the app root (prefix with import.meta.env.BASE_URL). */
  url: string;
  /** The image's own URL on the source site. */
  imageUrl: string;
  sourceSite: string;
  sourcePage: string;
  /** How this image was matched to this item. */
  how: string;
  note: string;
  bytes: number;
  sha256: string;
}

export interface BundledOtherCollectiblesArt {
  front: ArtworkRef | null;
  back: ArtworkRef | null;
}
`;

const fileLines = files.map(
  (f) =>
    `  {\n` +
    `    itemId: ${esc(f.itemId)},\n` +
    `    kind: ${esc(f.kind)},\n` +
    `    title: ${esc(f.title)},\n` +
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

const itemLines = [...byItem.entries()]
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([itemId, { front, back }]) => {
    const ref = (r) =>
      r === null
        ? 'null'
        : `{\n      kind: 'bundled',\n      url: ${esc(r.url)},\n      sourceTitle: ${esc(r.sourceTitle)},\n      sourceUrl: ${esc(r.sourceUrl)},\n      license: ${esc(r.license)},\n    }`;
    return `  ${esc(itemId)}: { front: ${ref(front)}, back: ${ref(back)} },`;
  });

const out = `${header}
export const OTHER_COLLECTIBLES_ART_FILES: BundledOtherCollectiblesArtFile[] = [
${fileLines.join('\n')}
];

/** Per-item bundled art, keyed by loot item id. */
export const OTHER_COLLECTIBLES_ART: Readonly<Record<string, BundledOtherCollectiblesArt>> = {
${itemLines.join('\n')}
};

export const OTHER_COLLECTIBLES_ART_COVERAGE = ${JSON.stringify(coverage, null, 2)};
`;

writeFileSync(OUT_PATH, out);
console.log(
  `wrote ${OUT_PATH}: ${files.length} files, ${byItem.size} items, ` +
    `${coverage.withFront} front / ${coverage.backOnly} back-only / ${coverage.missing} missing of ${TOTAL_ITEMS}`,
);
