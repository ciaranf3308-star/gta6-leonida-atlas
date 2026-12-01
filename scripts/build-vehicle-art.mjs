#!/usr/bin/env node
/**
 * Build src/data/vehicle-art.generated.ts from
 * scripts/vehicle-art-manifest.json.
 *
 *   node scripts/build-vehicle-art.mjs
 *
 * The manifest's `resolved` list is the source of truth: one record
 * per bundled image file (vehicle id, kind, title, view, local asset
 * path, image URL, source site + page, how it was matched, bytes +
 * sha256). The generated file exports:
 *   - VEHICLE_ART_FILES: one record per file (full provenance, for
 *     tests and for the takedown script),
 *   - VEHICLE_ART: per-vehicle ArtworkRef (or null), the map the hub
 *     overlays onto a vehicle whose own artwork is null,
 *   - VEHICLE_ART_COVERAGE: the honest counts (with art / missing of
 *     the 558 vehicles: 277 base models + 281 Standouts).
 *
 * This is deliberately a SEPARATE manifest + builder from the card
 * art lane (scripts/build-card-art.mjs) and the other-collectibles
 * lane (scripts/build-other-collectibles-art.mjs): each lane's
 * builder hardcodes its own total and coverage, so mixing the 277
 * vehicle pictures in would corrupt those counts.
 *
 * Provenance note (standing): the art is Rockstar-owned gameplay
 * screenshots bundled in this personal app under the owner's
 * explicit override (2026-11-30, "Yes, scrape and bundle them
 * anyway") — never "licensed", never "verified". The record says so
 * in every ArtworkRef.license. Removal is
 * scripts/remove-vehicle-art.mjs.
 *
 * PICTURE RULE (decision, see hidden_files/vehicle-art/COVERAGE.md):
 * pictures are ALWAYS visible in the hub — vehicles are a browsable
 * catalogue, not a spoiler set, so there is NO silhouette gate
 * (unlike cards). A player's own photo beats bundled, bundled beats
 * empty, shown as-is.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST_PATH = resolve(repoRoot, 'scripts', 'vehicle-art-manifest.json');
const OUT_PATH = resolve(repoRoot, 'src', 'data', 'vehicle-art.generated.ts');

// The 277 base models of the in-game Progress > Vehicles screen
// (Cars 157, Bikes 29, Watercraft 28, Aircraft 16, Service 47)
// plus the 281 Standout one-off variants in 25 themed groups
// (phase 2, this lane): 558 vehicles with pictures in total.
// The manifest's `kind` separates them: base records carry their
// category ('cars', 'bikes', …), Standout records carry 'standout'.
const TOTAL_BASE = 277;
const TOTAL_STANDOUTS = 281;
const TOTAL_ITEMS = TOTAL_BASE + TOTAL_STANDOUTS;

const manifest = JSON.parse(readFileSync(MANIFEST_PATH, 'utf8'));
const resolved = manifest.resolved ?? [];
// An empty resolved list is valid: a full takedown (--all --yes) leaves
// the vehicles with no bundled art at all, and the generated file must
// say so (empty VEHICLE_ART, all 558 items missing) rather than failing.

const esc = (s) => JSON.stringify(s);

// Per-file records, sorted for a stable diff.
const files = [...resolved].sort((a, b) =>
  a.itemId === b.itemId
    ? a.view.localeCompare(b.view)
    : a.itemId.localeCompare(b.itemId),
);

// Per-item map: one picture per vehicle (view is always 'front').
const byItem = new Map();
for (const f of files) {
  const ref = {
    kind: 'bundled',
    url: f.localFile.replace(/^public\//, ''),
    sourceTitle: f.sourceSite,
    sourceUrl: f.sourcePage,
    license:
      'Rockstar-owned gameplay screenshot, bundled in this personal app under the owner override; not licensed, not verified',
  };
  byItem.set(f.itemId, ref);
}

const baseWithArt = [...byItem.keys()].filter((id) => id.startsWith('vehicle:')).length;
const standoutWithArt = [...byItem.keys()].filter((id) =>
  id.startsWith('standout:'),
).length;
const coverage = {
  items: TOTAL_ITEMS,
  withArt: byItem.size,
  missing: TOTAL_ITEMS - byItem.size,
  files: files.length,
  base: {
    items: TOTAL_BASE,
    withArt: baseWithArt,
    missing: TOTAL_BASE - baseWithArt,
  },
  standouts: {
    items: TOTAL_STANDOUTS,
    withArt: standoutWithArt,
    missing: TOTAL_STANDOUTS - standoutWithArt,
  },
};

const header = `/**
 * GENERATED — do not edit by hand. Rebuild with:
 *   node scripts/build-vehicle-art.mjs
 *
 * Bundled pictures for the 277 base-model vehicles (Cars 157, Bikes
 * 29, Watercraft 28, Aircraft 16, Service 47) plus the 281 Standout
 * one-off variants in 25 themed groups: one record per image file,
 * mapped to its vehicle id (never guessed — the image is the
 * per-vehicle page's own hero/og:image, with the page's alt text
 * naming the vehicle). Coverage ${coverage.withArt} of
 * ${TOTAL_ITEMS} vehicles with a picture, ${coverage.missing} with no
 * published picture anywhere (${coverage.base.withArt} of
 * ${TOTAL_BASE} base models, ${coverage.standouts.withArt} of
 * ${TOTAL_STANDOUTS} Standouts). Per-vehicle coverage lives in
 * hidden_files/vehicle-art/COVERAGE.md (base) and
 * hidden_files/vehicle-art-standouts/COVERAGE.md (Standouts).
 *
 * Source: gameta.gg (https://gameta.gg/gta6/vehicles/) — every record
 * carries its source site, its source page URL and the image's own
 * URL. The pictures are Rockstar-owned gameplay screenshots bundled
 * in this personal app under the owner's explicit override
 * (2026-11-30) — the ArtworkRef.license on every record says so
 * plainly. They are never "licensed" and never "verified". Takedown:
 * scripts/remove-vehicle-art.mjs (--ids or --all --yes).
 * No AI-generated pictures anywhere: a vehicle with no published
 * picture stays the honest empty silhouette in the hub.
 *
 * Every file is the gameta.gg original (512x256 webp, the full-size
 * file the site itself serves — its srcset lists 1536w but the file
 * served at every width is 512x256; verified by downloading the
 * w_1536 render and measuring it). No crop, no recolour, no upscale.
 * Each carries the site's faint "gameta" watermark baked into the
 * source image, bundled as-is.
 *
 * PICTURE RULE: pictures are ALWAYS visible in the hub — vehicles are
 * a browsable catalogue, not a spoiler set, so there is NO silhouette
 * gate (unlike cards). A player's own photo beats bundled art;
 * bundled beats the empty slot; art shown as-is (object-fit: contain,
 * no crop/recolour).
 *
 * The art is lazy-loaded per hub view (the <img> loads only when its
 * vehicle renders) and is NOT in the service-worker offline core:
 * scripts/finalize-build.mjs precaches only js/css/woff2 plus named
 * files, so the webp files under public/assets/vehicles/ never land
 * in CORE. Total staged: ${files.reduce((sum, f) => sum + f.bytes, 0)} bytes for
 * ${files.length} files (same bytes under
 * hidden_files/vehicle-art/staged/ for base models and
 * hidden_files/vehicle-art-standouts/staged/ for Standouts — the
 * pristine originals).
 */
import type { ArtworkRef } from '../domain/album';

/** One bundled image file, with its full provenance. */
export interface BundledVehicleArtFile {
  itemId: string;
  kind: string;
  title: string;
  view: 'front';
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
  .map(([itemId, r]) => {
    const ref =
      `{\n      kind: 'bundled',\n      url: ${esc(r.url)},\n      sourceTitle: ${esc(r.sourceTitle)},\n      sourceUrl: ${esc(r.sourceUrl)},\n      license: ${esc(r.license)},\n    }`;
    return `  ${esc(itemId)}: ${ref},`;
  });

const out = `${header}
/** One bundled image file per vehicle, with its full provenance. */
export const VEHICLE_ART_FILES: BundledVehicleArtFile[] = [
${fileLines.join('\n')}
];

/** Per-vehicle bundled art, keyed by vehicle id. */
export const VEHICLE_ART: Readonly<Record<string, ArtworkRef>> = {
${itemLines.join('\n')}
};

export const VEHICLE_ART_COVERAGE = ${JSON.stringify(coverage, null, 2)};
`;

writeFileSync(OUT_PATH, out);
console.log(
  `wrote ${OUT_PATH}: ${files.length} files, ${byItem.size} vehicles ` +
    `(${baseWithArt} base + ${standoutWithArt} standouts), ` +
    `${coverage.missing} missing of ${TOTAL_ITEMS}`,
);
