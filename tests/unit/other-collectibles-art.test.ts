/**
 * Bundled other-collectibles art (v0.34.0 + wider-collectibles lane) —
 * mapping, provenance, coverage, the game-db overlay, the album
 * silhouette line and the per-kind empty-state copy.
 *
 * The 79 in-scope non-card collectibles (the original 17: 1 watch,
 * 10 meditations, 5 magazines, 1 WAiNK scan; plus the 62 distinct
 * Magazines/books/comics items from the fbrito import) each get one
 * bundled picture from a published guide shot where one exists — 61
 * bundled, 18 honestly missing (style magazines with no usable
 * published picture anywhere; see COVERAGE.md). The art is
 * Rockstar-owned gameplay screenshots bundled under the owner's
 * explicit override — never "licensed", never "verified". These tests
 * pin that honesty in: every record carries its source + image URL,
 * every license line says so, and no two items share one image. The
 * watch shot shows Lucia at the table with the WATCH prompt visible —
 * the watch itself is small in frame; that is the best published shot,
 * bundled as-is, and the manifest note says so.
 */
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { catalogueFromSnapshot } from '../../src/data/catalogue';
import {
  OTHER_COLLECTIBLES_ART,
  OTHER_COLLECTIBLES_ART_COVERAGE,
  OTHER_COLLECTIBLES_ART_FILES,
} from '../../src/data/other-collectibles-art.generated';
import { buildGameDatabase } from '../../src/domain/game-db';
import type { Place } from '../../src/domain/types';
import { albumArtwork } from '../../src/features/album/album';
import {
  emptyArtworkCopy,
  kindNoun,
  noSpotCopy,
} from '../../src/features/collections/collections';

const snapshot = JSON.parse(
  readFileSync(
    new URL(
      '../../public/assets/street-leonida/maps/gtadb-landmarks-2e9e194.json',
      import.meta.url,
    ),
    'utf8',
  ),
);
const places: Place[] = catalogueFromSnapshot(snapshot);
const manifest = JSON.parse(
  readFileSync(
    new URL('../../scripts/other-collectibles-art-manifest.json', import.meta.url),
    'utf8',
  ),
) as {
  resolved: Array<{
    itemId: string;
    kind: string;
    view: string;
    imageUrl: string;
    sourceSite: string;
    sourcePage: string;
    bytes: number;
    sha256: string;
  }>;
};

const WATCH = 'loot:guide-kingpin-watch';
const MEDITATION = 'loot:guide-meditation-jasons-house';
const MAGAZINE = 'loot:guide-high-rollerz';
const SCAN = 'loot:guide-wonder-whale-scan';
const EXPECTED_IDS = [
  WATCH,
  'loot:guide-meditation-jasons-house',
  'loot:guide-meditation-jutting-cliff',
  'loot:guide-meditation-red-rocks',
  'loot:guide-meditation-seaside',
  'loot:guide-meditation-smooth-sand',
  'loot:guide-meditation-swamp',
  'loot:guide-meditation-water-wheel',
  'loot:guide-meditation-waterfall',
  'loot:guide-meditation-worn-stone',
  'loot:guide-mount-kalaga-meditation',
  'loot:guide-high-rollerz',
  'loot:guide-off-the-hook',
  'loot:guide-remote-strike',
  'loot:guide-rx-men',
  'loot:guide-starlet-motel-book',
  SCAN,
  // Wider-collectibles lane: the 44 newly pictured distinct
  // Magazines/books/comics items (one owning pin per item).
  'collectible:fbrito-magazine-035', // Orca
  'collectible:fbrito-magazine-039', // Dicked Down in Deep Space
  'collectible:fbrito-magazine-011', // ¡BOMBAZO!
  'collectible:fbrito-magazine-010', // Body Copy
  'collectible:fbrito-magazine-065', // Law & Litigation
  'collectible:fbrito-magazine-057', // Two Pricks in the Bush
  'collectible:fbrito-magazine-004', // Driveshaft
  'collectible:fbrito-magazine-016', // PÊCHE
  'collectible:fbrito-magazine-056', // Passion B.C.
  'collectible:fbrito-magazine-105', // Ratface
  'collectible:fbrito-magazine-040', // Ashes of Glory
  'collectible:fbrito-magazine-061', // Lights Camera Affirmative Action
  'collectible:fbrito-book-swap-009', // Children of Wizard Wang
  'collectible:fbrito-magazine-041', // Lethal By Design
  'collectible:fbrito-magazine-007', // Endowed
  'collectible:fbrito-magazine-002', // 11:59
  'collectible:fbrito-magazine-008', // Foiled
  'collectible:fbrito-magazine-003', // Manly Gaze
  'collectible:fbrito-magazine-030', // The Cowboy's Prayer
  'collectible:fbrito-magazine-001', // Trigger Happy
  'collectible:fbrito-book-swap-006', // The Wizard's Ruin
  'collectible:fbrito-book-swap-010', // Killer Prom
  'collectible:fbrito-book-swap-005', // Thighlander
  'collectible:fbrito-book-swap-003', // Goodnight, Dollface, Goodnight
  'collectible:fbrito-book-swap-002', // Outback Gas Junkie
  'collectible:fbrito-book-swap-001', // Humanity vs Space
  'collectible:fbrito-book-swap-004', // Badlands Revenge
  'collectible:fbrito-magazine-050', // Freedom Raft tattoo
  'collectible:fbrito-magazine-051', // Backyard Wrestler tattoo
  'collectible:fbrito-magazine-064', // Mermaid tattoo
  'collectible:fbrito-magazine-111', // Vice City Monster tattoo
  'collectible:fbrito-magazine-086', // Tower Tarot tattoo
  'collectible:fbrito-magazine-047', // Tee'd Off Dino tattoo
  'collectible:fbrito-magazine-062', // Bridge to Enlightenment tattoo
  'collectible:fbrito-magazine-042', // Circle of Hell tattoo
  'collectible:fbrito-magazine-031', // Home Sweet Home tattoo
  'collectible:fbrito-magazine-044', // Hovercraft tattoo
  'collectible:fbrito-magazine-073', // Beached Cargo tattoo
  'collectible:fbrito-magazine-096', // Wandering Cowboy & Cowgirl tattoo
  'collectible:fbrito-magazine-055', // Graffiti Point tattoo
  'collectible:fbrito-magazine-066', // Even Death tattoo
  'collectible:fbrito-magazine-034', // Square Goatee style
  'collectible:fbrito-magazine-053', // Dazzle style
  'collectible:fbrito-magazine-110', // Martha and Lyle's Scrapbook
];

describe('other-collectibles art mapping — every file maps to exactly one real loot item', () => {
  it('all 61 items are the expected non-card loot ids', () => {
    expect(OTHER_COLLECTIBLES_ART_FILES.map((f) => f.itemId).sort()).toEqual(
      [...EXPECTED_IDS].sort(),
    );
  });

  it('every file record names a real non-card loot item of the recorded kind', () => {
    const db = buildGameDatabase({ places });
    for (const file of OTHER_COLLECTIBLES_ART_FILES) {
      const item = db.items.get(file.itemId);
      expect(item, file.itemId).toBeDefined();
      expect(item!.checklistSlot, file.itemId).toBe(false);
      expect(item!.kind, file.itemId).toBe(file.kind);
      expect(item!.kind, file.itemId).not.toBe('trading-card');
    }
  });

  it('no two items share one image', () => {
    const byUrl = new Map<string, string>();
    for (const file of OTHER_COLLECTIBLES_ART_FILES) {
      const prev = byUrl.get(file.imageUrl);
      expect(prev, `${file.imageUrl} on ${prev} and ${file.itemId}`).toBeUndefined();
      byUrl.set(file.imageUrl, file.itemId);
    }
  });

  it('no item takes two fronts or two backs', () => {
    const seen = new Set<string>();
    for (const file of OTHER_COLLECTIBLES_ART_FILES) {
      const key = `${file.itemId}|${file.view}`;
      expect(seen.has(key), key).toBe(false);
      seen.add(key);
    }
  });

  it('every bundled file is a front view (no back art for these items)', () => {
    for (const file of OTHER_COLLECTIBLES_ART_FILES) {
      expect(file.view).toBe('front');
    }
  });

  it('repeat spots carry no art of their own (one owning pin per distinct item)', () => {
    // The 62 covered-by-tier pins: repeat spots of an already-pictured
    // item (same title, another copy) — the owning pin carries the
    // picture, these carry none, so no duplicate picture is bundled.
    // The 3 not-distinct pins (two aggregate racks, one easter egg
    // misfiled as a comic) are not items at all. See COVERAGE.md.
    const coveredByTier = [
      'collectible:fbrito-magazine-045',
      'collectible:fbrito-magazine-090', 'collectible:fbrito-magazine-100', 'collectible:fbrito-magazine-104',
      'collectible:fbrito-magazine-017', 'collectible:fbrito-magazine-023', 'collectible:fbrito-magazine-094',
      'collectible:fbrito-magazine-019', 'collectible:fbrito-magazine-026',
      'collectible:fbrito-magazine-088',
      'collectible:fbrito-magazine-095', 'collectible:fbrito-magazine-099',
      'collectible:fbrito-magazine-013', 'collectible:fbrito-magazine-015', 'collectible:fbrito-magazine-093', 'collectible:fbrito-magazine-102', 'collectible:fbrito-magazine-070',
      'collectible:fbrito-magazine-022', 'collectible:fbrito-magazine-025', 'collectible:fbrito-magazine-098', 'collectible:fbrito-magazine-084',
      'collectible:fbrito-magazine-058', 'collectible:fbrito-magazine-092', 'collectible:fbrito-magazine-097',
      'collectible:fbrito-magazine-075', 'collectible:fbrito-magazine-081', 'collectible:fbrito-magazine-106', 'collectible:fbrito-magazine-112', 'collectible:fbrito-magazine-114',
      'collectible:fbrito-magazine-079', 'collectible:fbrito-magazine-108',
      'collectible:fbrito-magazine-109',
      'collectible:fbrito-magazine-009', 'collectible:fbrito-magazine-012',
      'collectible:fbrito-magazine-021', 'collectible:fbrito-magazine-037', 'collectible:fbrito-magazine-087',
      'collectible:fbrito-magazine-024', 'collectible:fbrito-magazine-038', 'collectible:fbrito-magazine-048', 'collectible:fbrito-magazine-077',
      'collectible:fbrito-magazine-054', 'collectible:fbrito-magazine-067', 'collectible:fbrito-magazine-069', 'collectible:fbrito-magazine-107',
      'collectible:fbrito-magazine-006', 'collectible:fbrito-magazine-029',
      'collectible:fbrito-magazine-014', 'collectible:fbrito-magazine-018', 'collectible:fbrito-magazine-020', 'collectible:fbrito-magazine-113',
      'collectible:fbrito-magazine-005', 'collectible:fbrito-magazine-028', 'collectible:fbrito-magazine-068',
      'collectible:fbrito-magazine-032', 'collectible:fbrito-magazine-046', 'collectible:fbrito-magazine-076',
      'collectible:fbrito-magazine-072',
      'collectible:fbrito-book-swap-008',
      'collectible:fbrito-magazine-078',
      'collectible:fbrito-magazine-033',
      'collectible:fbrito-magazine-083',
      'collectible:fbrito-magazine-063',
      'collectible:fbrito-magazine-103',
      'collectible:fbrito-comics-002',
    ];
    expect(coveredByTier).toHaveLength(65);
    for (const itemId of coveredByTier) {
      expect(OTHER_COLLECTIBLES_ART[itemId], itemId).toBeUndefined();
    }
  });

  it('the 18 unpicturable style items honestly have no art', () => {
    const missingStyles = [
      'collectible:fbrito-style-magazine-001',
      'collectible:fbrito-style-magazine-002',
      'collectible:fbrito-style-magazine-003',
      'collectible:fbrito-style-magazine-004',
      'collectible:fbrito-style-magazine-005',
      'collectible:fbrito-style-magazine-006',
      'collectible:fbrito-style-magazine-007',
      'collectible:fbrito-magazine-036',
      'collectible:fbrito-magazine-049',
      'collectible:fbrito-magazine-052',
      'collectible:fbrito-magazine-059',
      'collectible:fbrito-magazine-060',
      'collectible:fbrito-magazine-071',
      'collectible:fbrito-magazine-074',
      'collectible:fbrito-magazine-080',
      'collectible:fbrito-magazine-082',
      'collectible:fbrito-magazine-085',
      'collectible:fbrito-magazine-089',
    ];
    expect(missingStyles).toHaveLength(18);
    for (const itemId of missingStyles) {
      expect(OTHER_COLLECTIBLES_ART[itemId], itemId).toBeUndefined();
    }
  });
});

describe('other-collectibles art provenance — source + image URL + honesty on every record', () => {
  it('every file has source site, source page, image URL, method and size', () => {
    for (const file of OTHER_COLLECTIBLES_ART_FILES) {
      expect(file.sourceSite.length, file.itemId).toBeGreaterThan(0);
      expect(file.sourcePage, file.itemId).toMatch(/^https:\/\//);
      expect(file.imageUrl, file.itemId).toMatch(/^https:\/\//);
      expect(file.how.length, file.itemId).toBeGreaterThan(0);
      expect(file.bytes, file.itemId).toBeGreaterThan(0);
      expect(file.sha256, file.itemId).toMatch(/^[0-9a-f]{64}$/);
      expect(file.url, file.itemId).toMatch(/^assets\/other-collectibles\/.+-front\.jpg$/);
    }
  });

  it('every bundled ArtworkRef is honest: Rockstar-owned, not licensed, not verified', () => {
    for (const [itemId, art] of Object.entries(OTHER_COLLECTIBLES_ART)) {
      for (const ref of [art.front, art.back]) {
        if (!ref) continue;
        expect(ref.kind, itemId).toBe('bundled');
        expect(ref.license, itemId).toContain('Rockstar-owned');
        expect(ref.license, itemId).toContain('not licensed');
        expect(ref.license, itemId).toContain('not verified');
        expect(ref.license, itemId).not.toMatch(/licensed artwork|officially licensed/i);
        expect(ref.sourceTitle.length, itemId).toBeGreaterThan(0);
        expect(ref.sourceUrl, itemId).toMatch(/^https:\/\//);
      }
    }
  });

  it('the watch note says plainly the watch is small in frame', () => {
    const watch = OTHER_COLLECTIBLES_ART_FILES.find((f) => f.itemId === WATCH)!;
    expect(watch.note).toContain('small in frame');
    expect(watch.note).toContain('best published shot');
  });

  it('the generated file is exactly the manifest (the takedown rebuilds it from there)', () => {
    expect(OTHER_COLLECTIBLES_ART_FILES).toHaveLength(manifest.resolved.length);
    const byKey = new Map<string, (typeof manifest.resolved)[number]>(
      manifest.resolved.map((r) => [`${r.itemId}|${r.view}`, r] as const),
    );
    for (const file of OTHER_COLLECTIBLES_ART_FILES) {
      const m = byKey.get(`${file.itemId}|${file.view}`);
      expect(m, file.itemId).toBeDefined();
      if (!m) continue;
      expect(file.imageUrl).toBe(m.imageUrl);
      expect(file.sourceSite).toBe(m.sourceSite);
      expect(file.sourcePage).toBe(m.sourcePage);
      expect(file.bytes).toBe(m.bytes);
      expect(file.sha256).toBe(m.sha256);
    }
  });

  it('the bundled asset files exist on disk with the recorded bytes + sha256', () => {
    for (const file of OTHER_COLLECTIBLES_ART_FILES) {
      const disk = new URL(`../../public/${file.url}`, import.meta.url);
      expect(existsSync(disk), file.url).toBe(true);
      const buf = readFileSync(disk);
      expect(buf.length, file.url).toBe(file.bytes);
      expect(createHash('sha256').update(buf).digest('hex'), file.url).toBe(file.sha256);
    }
  });
});

describe('other-collectibles art coverage — the honest counts', () => {
  it('61 front / 0 back-only / 18 missing of 79, 61 files, 61 items', () => {
    expect(OTHER_COLLECTIBLES_ART_COVERAGE).toEqual({
      items: 79,
      withArt: 61,
      withFront: 61,
      backOnly: 0,
      missing: 18,
      files: 61,
    });
    const recomputed = { withFront: 0, backOnly: 0 };
    for (const art of Object.values(OTHER_COLLECTIBLES_ART)) {
      if (art.front) recomputed.withFront++;
      else if (art.back) recomputed.backOnly++;
    }
    expect(recomputed.withFront).toBe(OTHER_COLLECTIBLES_ART_COVERAGE.withFront);
    expect(recomputed.backOnly).toBe(OTHER_COLLECTIBLES_ART_COVERAGE.backOnly);
    expect(Object.keys(OTHER_COLLECTIBLES_ART)).toHaveLength(
      OTHER_COLLECTIBLES_ART_COVERAGE.withArt,
    );
    expect(OTHER_COLLECTIBLES_ART_FILES).toHaveLength(OTHER_COLLECTIBLES_ART_COVERAGE.files);
  });

  it('no card slot is in the other-collectibles map', () => {
    for (const itemId of Object.keys(OTHER_COLLECTIBLES_ART)) {
      expect(itemId.startsWith('card-checklist:'), itemId).toBe(false);
    }
  });
});

describe('other-collectibles art in the database — the overlay fills only null artwork', () => {
  it('all 61 items carry bundled artwork from the map', () => {
    const db = buildGameDatabase({ places });
    for (const itemId of EXPECTED_IDS) {
      const item = db.items.get(itemId)!;
      expect(item, itemId).toBeDefined();
      expect(item.artwork.front?.kind, itemId).toBe('bundled');
      expect(item.artwork.front?.url, itemId).toContain('assets/other-collectibles/');
      expect(item.artwork.front?.url, itemId).toMatch(/-front\.jpg$/);
      expect(item.artwork.back, itemId).toBeNull();
    }
  });

  it('the watch carries its pickup shot', () => {
    const db = buildGameDatabase({ places });
    const watch = db.items.get(WATCH)!;
    expect(watch.artwork.front?.url).toContain('kingpin-watch--front.jpg');
    expect(watch.artwork.front?.sourceTitle).toBe('PowerPyx');
  });

  it('the scan carries its Push Square sculpture shot', () => {
    const db = buildGameDatabase({ places });
    const scan = db.items.get(SCAN)!;
    expect(scan.artwork.front?.url).toContain('wonder-whale-scan--front.jpg');
    expect(scan.artwork.front?.sourceTitle).toBe('Push Square');
  });
});

describe('other-collectibles art in the album — the silhouette line holds for a watch', () => {
  it('albumArtwork returns bundled art for a collected watch', () => {
    const db = buildGameDatabase({ places });
    const watch = db.items.get(WATCH)!;
    const art = albumArtwork(watch, true, null);
    expect(art.kind).toBe('bundled');
    if (art.kind !== 'bundled') return;
    expect(art.url).toContain('kingpin-watch--front.jpg');
    expect(art.backOnly).toBe(false);
    expect(art.backUrl).toBeNull();
  });

  it('albumArtwork returns a silhouette for an uncollected watch, even with bundled art', () => {
    const db = buildGameDatabase({ places });
    const watch = db.items.get(WATCH)!;
    expect(watch.artwork.front?.kind).toBe('bundled');
    expect(albumArtwork(watch, false, null)).toEqual({ kind: 'silhouette' });
  });

  it('albumArtwork returns bundled art for a collected meditation', () => {
    const db = buildGameDatabase({ places });
    const spot = db.items.get(MEDITATION)!;
    const art = albumArtwork(spot, true, null);
    expect(art.kind).toBe('bundled');
    if (art.kind !== 'bundled') return;
    expect(art.url).toContain('meditation-jasons-house--front.jpg');
  });

  it("the player's own photo still beats bundled art for a watch", () => {
    const db = buildGameDatabase({ places });
    const watch = db.items.get(WATCH)!;
    expect(albumArtwork(watch, true, 'blob:own-photo')).toEqual({
      kind: 'photo',
      url: 'blob:own-photo',
    });
  });
});

describe('other-collectibles copy — the empty state never says "card" for a watch', () => {
  it('kindNoun names each kind in its own word', () => {
    const db = buildGameDatabase({ places });
    expect(kindNoun(db.items.get(WATCH)!)).toBe('watch');
    expect(kindNoun(db.items.get(MEDITATION)!)).toBe('meditation spot');
    expect(kindNoun(db.items.get(MAGAZINE)!)).toBe('magazine');
    expect(kindNoun(db.items.get(SCAN)!)).toBe('scan');
    expect(kindNoun(db.items.get('card-checklist:delights-dancers:vicki:standard')!)).toBe(
      'card',
    );
  });

  it('the empty-state copy is per-kind (watch ≠ card)', () => {
    const db = buildGameDatabase({ places });
    const watch = emptyArtworkCopy(db.items.get(WATCH)!);
    expect(watch.title).toBe('No published picture for this watch yet');
    expect(watch.hint).toBe('Add your own photo of the watch instead.');
    expect(watch.title).not.toContain('card');
    expect(watch.hint).not.toContain('card');

    const meditation = emptyArtworkCopy(db.items.get(MEDITATION)!);
    expect(meditation.title).toBe('No published picture for this meditation spot yet');
    expect(meditation.hint).toBe('Add your own photo of the meditation spot instead.');

    const magazine = emptyArtworkCopy(db.items.get(MAGAZINE)!);
    expect(magazine.title).toBe('No published picture for this magazine yet');

    const scan = emptyArtworkCopy(db.items.get(SCAN)!);
    expect(scan.title).toBe('No published picture for this scan yet');

    const card = emptyArtworkCopy(
      db.items.get('card-checklist:delights-dancers:vicki:standard')!,
    );
    expect(card.title).toBe('No published picture for this card yet');
    expect(card.hint).toBe('Add your own photo of the card instead.');
  });

  it('the no-spot line is per-kind too', () => {
    const db = buildGameDatabase({ places });
    expect(noSpotCopy(db.items.get(WATCH)!)).toBe('No spot published for this watch yet.');
    expect(noSpotCopy(db.items.get(MEDITATION)!)).toBe(
      'No spot published for this meditation spot yet.',
    );
    expect(noSpotCopy(db.items.get(SCAN)!)).toBe('No spot published for this scan yet.');
    expect(noSpotCopy(db.items.get('card-checklist:delights-dancers:vicki:standard')!)).toBe(
      'No spot published for this card yet.',
    );
  });
});

function runTakedown(args: string[]): { status: number | null; stderr: string } {
  const script = new URL('../../scripts/remove-other-collectibles-art.mjs', import.meta.url);
  try {
    execFileSync(process.execPath, [script.pathname, ...args], { stdio: 'pipe' });
    return { status: 0, stderr: '' };
  } catch (error) {
    const e = error as { status?: number | null; stderr?: Buffer };
    return { status: e.status ?? null, stderr: e.stderr?.toString() ?? '' };
  }
}

describe('other-collectibles art takedown — the script refuses unsafe runs', () => {
  it('no args prints usage and exits 2 (nothing touched)', () => {
    const run = runTakedown([]);
    expect(run.status).toBe(2);
    expect(run.stderr).toContain('Usage:');
  });

  it('--all without --yes refuses (nothing touched)', () => {
    const run = runTakedown(['--all']);
    expect(run.status).toBe(2);
    expect(run.stderr).toContain('without --yes');
  });

  it('an unknown item id is rejected, not silently skipped', () => {
    const run = runTakedown(['--ids', 'loot:guide-nope']);
    expect(run.status).toBe(1);
    expect(run.stderr).toContain('not in the other-collectibles-art manifest');
  });
});
