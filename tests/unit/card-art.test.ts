/**
 * Bundled card art (v0.33.7) — mapping, provenance, coverage, the
 * game-db overlay and the takedown wiring.
 *
 * The art is Rockstar-owned gameplay screenshots bundled under the
 * owner's explicit override — never "licensed", never "verified". These
 * tests pin that honesty in: every record carries its source + image
 * URL, every license line says so, and no two slots share one image.
 */
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { catalogueFromSnapshot } from '../../src/data/catalogue';
import {
  CARD_ART,
  CARD_ART_COVERAGE,
  CARD_ART_FILES,
} from '../../src/data/card-art.generated';
import { buildGameDatabase } from '../../src/domain/game-db';
import type { Place } from '../../src/domain/types';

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
  readFileSync(new URL('../../scripts/card-art-manifest.json', import.meta.url), 'utf8'),
) as {
  resolved: Array<{
    slotId: string;
    view: string;
    imageUrl: string;
    sourceSite: string;
    sourcePage: string;
    bytes: number;
    sha256: string;
  }>;
};

const VICKI = 'card-checklist:delights-dancers:vicki:standard';
const MALENA_DEEP_RED = 'card-checklist:jack-of-hearts-dancers:malena:deep-red';
const DRAVY_BACK_ONLY = 'card-checklist:los-santos-pounders:dravy-mease:deep-red';
const FLAMINGO_NO_ART = 'card-checklist:vice-city-flamingos:angel-cienfuegos:light-blue';

describe('card art mapping — every file maps to exactly one real slot', () => {
  it('every file record names a real checklist slot', () => {
    const db = buildGameDatabase({ places });
    for (const file of CARD_ART_FILES) {
      const item = db.items.get(file.slotId);
      expect(item, file.slotId).toBeDefined();
      expect(item!.checklistSlot, file.slotId).toBe(true);
    }
  });

  it('no two slots share one image', () => {
    const byUrl = new Map<string, string>();
    for (const file of CARD_ART_FILES) {
      const prev = byUrl.get(file.imageUrl);
      expect(prev, `${file.imageUrl} on ${prev} and ${file.slotId}`).toBeUndefined();
      byUrl.set(file.imageUrl, file.slotId);
    }
  });

  it('no slot takes two fronts or two backs', () => {
    const seen = new Set<string>();
    for (const file of CARD_ART_FILES) {
      const key = `${file.slotId}|${file.view}`;
      expect(seen.has(key), key).toBe(false);
      seen.add(key);
    }
  });
});

describe('card art provenance — source + image URL + honesty on every record', () => {
  it('every file has source site, source page, image URL, method and size', () => {
    for (const file of CARD_ART_FILES) {
      expect(file.sourceSite.length, file.slotId).toBeGreaterThan(0);
      expect(file.sourcePage, file.slotId).toMatch(/^https:\/\//);
      expect(file.imageUrl, file.slotId).toMatch(/^https:\/\//);
      expect(file.how.length, file.slotId).toBeGreaterThan(0);
      expect(file.bytes, file.slotId).toBeGreaterThan(0);
      expect(file.sha256, file.slotId).toMatch(/^[0-9a-f]{64}$/);
      expect(file.url, file.slotId).toMatch(/^assets\/cards\/.+\.(webp|jpg)$/);
    }
  });

  it('every bundled ArtworkRef is honest: Rockstar-owned, not licensed, not verified', () => {
    for (const [slotId, art] of Object.entries(CARD_ART)) {
      for (const ref of [art.front, art.back]) {
        if (!ref) continue;
        expect(ref.kind, slotId).toBe('bundled');
        expect(ref.license, slotId).toContain('Rockstar-owned');
        expect(ref.license, slotId).toContain('not licensed');
        expect(ref.license, slotId).toContain('not verified');
        expect(ref.license, slotId).not.toMatch(/licensed artwork|officially licensed/i);
        expect(ref.sourceTitle.length, slotId).toBeGreaterThan(0);
        expect(ref.sourceUrl, slotId).toMatch(/^https:\/\//);
      }
    }
  });

  it('the generated file is exactly the manifest (the takedown rebuilds it from there)', () => {
    expect(CARD_ART_FILES).toHaveLength(manifest.resolved.length);
    const byKey = new Map<string, (typeof manifest.resolved)[number]>(
      manifest.resolved.map((r) => [`${r.slotId}|${r.view}`, r] as const),
    );
    for (const file of CARD_ART_FILES) {
      const m = byKey.get(`${file.slotId}|${file.view}`);
      expect(m, file.slotId).toBeDefined();
      if (!m) continue;
      expect(file.imageUrl).toBe(m.imageUrl);
      expect(file.sourceSite).toBe(m.sourceSite);
      expect(file.sourcePage).toBe(m.sourcePage);
      expect(file.bytes).toBe(m.bytes);
      expect(file.sha256).toBe(m.sha256);
    }
  });

  it('the bundled asset files exist on disk with the recorded bytes + sha256', () => {
    for (const file of CARD_ART_FILES) {
      const disk = new URL(`../../public/${file.url}`, import.meta.url);
      expect(existsSync(disk), file.url).toBe(true);
      const buf = readFileSync(disk);
      expect(buf.length, file.url).toBe(file.bytes);
      expect(createHash('sha256').update(buf).digest('hex'), file.url).toBe(file.sha256);
    }
  });
});

describe('card art coverage — the honest counts', () => {
  it('282 front / 21 back-only / 177 missing of 480, 313 files, 303 slots', () => {
    expect(CARD_ART_COVERAGE).toEqual({
      slots: 480,
      withArt: 303,
      withFront: 282,
      backOnly: 21,
      missing: 177,
      files: 313,    });
    const recomputed = { withFront: 0, backOnly: 0 };
    for (const art of Object.values(CARD_ART)) {
      if (art.front) recomputed.withFront++;
      else if (art.back) recomputed.backOnly++;
    }
    expect(recomputed.withFront).toBe(CARD_ART_COVERAGE.withFront);
    expect(recomputed.backOnly).toBe(CARD_ART_COVERAGE.backOnly);
    expect(Object.keys(CARD_ART)).toHaveLength(CARD_ART_COVERAGE.withArt);
    expect(CARD_ART_FILES).toHaveLength(CARD_ART_COVERAGE.files);
  });

  it('the Flamingos and ANTH sets are no longer empty (cards-17-faces + cards-gta-nexus lanes)', () => {
    // v0.33.7 shipped Flamingos and ANTH at 0/24 each — no published
    // picture anywhere checked. The cards-17-faces lane found Push Square
    // faces for both: Flamingos 5 (Angel Pink, Charlie Spears, Jude
    // Flores, Julian Cruz Bronze, Sammy Woodsworth) and ANTH 1 (Drake
    // Silver). The cards-gta-nexus lane added Flamingos 2 (Elias Delgado
    // Light Blue, Julian Hall) and ANTH 4 (Bambi, Drake Bronze, Kalvyn,
    // Sapphire Bronze). Every set now has at least one front.
    const flamingos = Object.keys(CARD_ART).filter((slotId) =>
      slotId.startsWith('card-checklist:vice-city-flamingos:'),
    );
    expect(flamingos).toHaveLength(7);
    const anth = Object.keys(CARD_ART).filter((slotId) =>
      slotId.startsWith('card-checklist:americas-next-top-hooker:'),
    );
    expect(anth).toEqual([
      'card-checklist:americas-next-top-hooker:bambi:standard',
      'card-checklist:americas-next-top-hooker:drake:bronze',
      'card-checklist:americas-next-top-hooker:drake:silver',
      'card-checklist:americas-next-top-hooker:kalvyn:standard',
      'card-checklist:americas-next-top-hooker:sapphire:bronze',
    ]);
  });
});

describe('card art in the database — the overlay fills only null artwork', () => {
  it('a slot with bundled art carries it (Vicki: GTADB front + back)', () => {
    const db = buildGameDatabase({ places });
    const vicki = db.items.get(VICKI)!;
    expect(vicki.artwork.front?.kind).toBe('bundled');
    expect(vicki.artwork.front?.url).toContain('assets/cards/delights-dancers/');
    expect(vicki.artwork.front?.url).toContain('vicki--standard-front.webp');
    expect(vicki.artwork.front?.sourceTitle).toBe('GTADB');
    expect(vicki.artwork.back?.kind).toBe('bundled');
    expect(vicki.artwork.back?.url).toContain('vicki--standard-back.webp');
  });

  it('a back-only slot has a bundled back and no front (Dravy Mease Deep Red)', () => {
    const db = buildGameDatabase({ places });
    const dravy = db.items.get(DRAVY_BACK_ONLY)!;
    expect(dravy.artwork.front).toBeNull();
    expect(dravy.artwork.back?.kind).toBe('bundled');
    expect(dravy.artwork.back?.url).toContain('dravy-mease--deep-red-back.webp');
  });

  it('a slot with no published picture keeps null artwork (Flamingos)', () => {
    const db = buildGameDatabase({ places });
    const angel = db.items.get(FLAMINGO_NO_ART)!;
    expect(angel.artwork.front).toBeNull();
    expect(angel.artwork.back).toBeNull();
  });

  it('a newly found face shows once the slot has art (Malena Deep Red, Push Square)', () => {
    const db = buildGameDatabase({ places });
    const malena = db.items.get(MALENA_DEEP_RED)!;
    expect(malena.artwork.front?.kind).toBe('bundled');
    expect(malena.artwork.front?.url).toContain('assets/cards/jack-of-hearts-dancers/');
    expect(malena.artwork.front?.url).toContain('malena--deep-red-front.jpg');
    expect(malena.artwork.front?.sourceTitle).toBe('Push Square');
    expect(malena.artwork.back).toBeNull();
  });
});

function runTakedown(args: string[]): { status: number | null; stderr: string } {
  const script = new URL('../../scripts/remove-card-art.mjs', import.meta.url);
  try {
    execFileSync(process.execPath, [script.pathname, ...args], { stdio: 'pipe' });
    return { status: 0, stderr: '' };
  } catch (error) {
    const e = error as { status?: number | null; stderr?: Buffer };
    return { status: e.status ?? null, stderr: e.stderr?.toString() ?? '' };
  }
}

describe('card art takedown — the script refuses unsafe runs', () => {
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

  it('an unknown slot id is rejected, not silently skipped', () => {
    const run = runTakedown(['--ids', 'card-checklist:nope:nope:standard']);
    expect(run.status).toBe(1);
    expect(run.stderr).toContain('not in the card-art manifest');
  });
});
