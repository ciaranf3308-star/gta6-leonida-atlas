import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { catalogueFromSnapshot } from '../../src/data/catalogue';
import { CARD_ART } from '../../src/data/card-art.generated';
import { OTHER_COLLECTIBLES_ART } from '../../src/data/other-collectibles-art.generated';
import { COLLECTABLE_SETS } from '../../src/data/collectables';
import {
  buildGameDatabase,
  setProgress,
  type GameDatabase,
} from '../../src/domain/game-db';

const snapshot = JSON.parse(
  readFileSync(
    new URL(
      '../../public/assets/street-leonida/maps/gtadb-landmarks-2e9e194.json',
      import.meta.url,
    ),
    'utf8',
  ),
);

function buildFullDb(): GameDatabase {
  return buildGameDatabase({ places: catalogueFromSnapshot(snapshot) });
}

describe('game-db ingest — the 480-slot checklist becomes 597 items (26 Nov 2026)', () => {
  it('carries 2,535 items: the 597 checklist items (480 slots + 117 extras) + 17 loot non-card items + 1,921 fbrito collectible pins', () => {
    const db = buildFullDb();
    const items = [...db.items.values()];
    expect(items).toHaveLength(2535); // 614 + 1,921 fbrito collectible pins (29 Nov 2026 import)
    expect(new Set(items.map((item) => item.id)).size).toBe(2535); // 614 + 1,921
    const cards = items.filter((item) => item.kind === 'trading-card');
    expect(cards).toHaveLength(597);
    const slots = cards.filter((item) => item.checklistSlot);
    const extras = cards.filter((item) => !item.checklistSlot);
    expect(slots).toHaveLength(480);
    expect(extras).toHaveLength(117);
  });

  it('reconciles 596 game-text tiers: 479 slot pairs + 117 extras, Crystal Standard filling two slots', () => {
    const db = buildFullDb();
    const slots = [...db.items.values()].filter(
      (item) => item.kind === 'trading-card' && item.checklistSlot,
    );
    expect(slots).toHaveLength(480);
    const slotPairs = new Set(slots.map((item) => `${item.name}\n${item.variant}`));
    expect(slotPairs.size).toBe(479);
    const extras = [...db.items.values()].filter(
      (item) => item.kind === 'trading-card' && !item.checklistSlot,
    );
    expect(extras).toHaveLength(117);
    for (const extra of extras) {
      expect(slotPairs.has(`${extra.name}\n${extra.variant}`)).toBe(false);
    }
    expect(slotPairs.size + extras.length).toBe(596);
    const crystal = slots.filter((item) => item.name === 'Crystal' && item.variant === 'standard');
    expect(crystal.map((item) => item.setId).sort()).toEqual([
      'americas-next-top-hooker',
      'delights-dancers',
    ]);
    // The 11 set-unattributed people (55 tiers) are carried with no
    // set — never guessed into one.
    expect(extras.filter((item) => item.setId === null)).toHaveLength(55);
    expect(
      new Set(extras.filter((item) => item.setId === null).map((item) => item.name)).size,
    ).toBe(11);
  });

  it('per-set sizes are exact, extras never count toward a set, Manatees carries the 24 vs 30 dispute', () => {
    const db = buildFullDb();
    for (const set of COLLECTABLE_SETS) {
      const model = db.sets.get(set.id)!;
      expect(model.size).toBe(set.size);
      expect(model.itemIds).toHaveLength(set.size);
      expect(setProgress(db, set.id).total).toBe(set.size);
      expect(setProgress(db, set.id).found).toBe(0);
      // Every item in the set is a checklist slot of that set.
      for (const itemId of model.itemIds) {
        const item = db.items.get(itemId)!;
        expect(item.checklistSlot).toBe(true);
        expect(item.setId).toBe(set.id);
      }
    }
    const manatees = db.sets.get('vice-city-manatees')!;
    expect(manatees.sizeDisputed).toEqual({
      low: 24,
      high: 30,
      note: expect.stringContaining('24 vs 30'),
    });
    const otherSets = [...db.sets.values()].filter((set) => set.id !== 'vice-city-manatees');
    for (const set of otherSets) expect(set.sizeDisputed).toBeUndefined();
  });

  it('tracks every slot regardless of position: 386 pinned, 94 area-known, 0 unmapped, 490 pickups', () => {
    const db = buildFullDb();
    const slots = [...db.items.values()].filter(
      (item) => item.kind === 'trading-card' && item.checklistSlot,
    );
    const byPlacement = new Map<string, number>();
    for (const slot of slots) {
      byPlacement.set(slot.placement, (byPlacement.get(slot.placement) ?? 0) + 1);
    }
    // 386 = 40 host-pinned + 346 fbrito candidate pins (28 Nov 2026
    // import); 94 area-known = the 83 gap + 11 non-host held.
    expect(byPlacement.get('pinned')).toBe(386);
    expect(byPlacement.get('area-known')).toBe(94);
    expect(byPlacement.get('unmapped') ?? 0).toBe(0);
    const pickups = slots.flatMap((item) => item.pickups);
    expect(pickups).toHaveLength(490);
    expect(slots.filter((item) => item.pickups.length > 1)).toHaveLength(9);
    for (const slot of slots) {
      expect(slot.pickups.length).toBeGreaterThanOrEqual(1);
      expect(slot.spotDescription).not.toBeNull();
      expect(slot.areaLead).not.toBeNull();
      // Every area-known item carries areaId + areaLead for the soft
      // "likely area" region (step 4/5 renders it; this step stores it).
      if (slot.placement === 'area-known') {
        expect(slot.locationId).toBeNull();
        expect(slot.areaId).not.toBeNull();
      }
      for (const pickup of slot.pickups) {
        expect(pickup.areaLead.length).toBeGreaterThan(0);
        expect(pickup.direction.length).toBeGreaterThan(0);
        expect(pickup.sourceTitle).toMatch(/lorenzone\.fr/);
        expect(pickup.sourceUrl).toMatch(/^https:\/\/lorenzone\.fr\//);
        expect(pickup.evidence).toBe('approximate');
        expect(pickup.areaId).not.toBeNull();
      }
    }
    // Extras have no lorenzone direction — game-text tiers only, with
    // no pickup and no position.
    const extras = [...db.items.values()].filter(
      (item) => item.kind === 'trading-card' && !item.checklistSlot,
    );
    for (const extra of extras) {
      expect(extra.pickups).toEqual([]);
      expect(extra.placement).toBe('unmapped');
      expect(extra.locationId).toBeNull();
    }
  });

  it('per-set pinned counts match the checklist release notes (386 pinned of 480)', () => {
    const db = buildFullDb();
    // Host + fbrito candidate pins per set (28 Nov 2026 import).
    // Host counts were 2/2/5/0/0/1/1/2/1/1/2/2/5/3/5/1/5/2 = 40;
    // the fbrito import adds 21/20/14/20/17/21/21/16/15/15/8/18/13/33/31/20/21/22 = 346.
    const expected: Record<string, number> = {
      'vice-city-flamingos': 23,
      'vice-city-narcos': 22,
      'vice-city-manatees': 19,
      'vice-city-club-de-futbol': 20,
      'liberty-city-swingers': 17,
      'liberty-city-penetrators': 22,
      'liberty-city-wrath': 22,
      'los-santos-corkers': 18,
      'los-santos-panic': 16,
      'los-santos-pounders': 16,
      'backyard-wrestling': 10,
      'americas-next-top-hooker': 20,
      'delights-dancers': 18,
      'jack-of-hearts-dancers': 36,
      'nine1nine-dancers': 36,
      'the-legends-of-ratface': 21,
      'right-wing-americas-hero': 26,
      'ed-comics-universe': 24,
    };
    let total = 0;
    for (const [setId, pinned] of Object.entries(expected)) {
      const set = db.sets.get(setId)!;
      const actual = set.itemIds.filter(
        (itemId) => db.items.get(itemId)!.placement === 'pinned',
      ).length;
      expect(actual).toBe(pinned);
      total += actual;
    }
    expect(total).toBe(386);
  });

  it('every pinned slot resolves to a real location; host spot-checks match the checklist lane', () => {
    const db = buildFullDb();
    const pinned = [...db.items.values()].filter(
      (item) => item.kind === 'trading-card' && item.checklistSlot && item.placement === 'pinned',
    );
    expect(pinned).toHaveLength(386);
    for (const item of pinned) {
      expect(item.locationId).not.toBeNull();
      expect(db.locations.has(item.locationId!)).toBe(true);
    }
    const hostOf = (name: string, variant = 'standard') =>
      [...db.items.values()].find(
        (item) => item.name === name && item.variant === variant,
      )!.locationId;
    expect(hostOf('Mateo Caballero', 'gold')).toBe('L544');
    expect(hostOf('Diagnosis', 'orange')).toBe('L625');
    expect(hostOf('Fornicator', 'Light Blue')).toBe('L3785');
    expect(hostOf('Carlos Larios', 'bronze')).toBe('L2608');
    expect(hostOf('Gouwan Marcus')).toBe('L1064');
    // The GPS-pinned exception: Kyle Lewicki (teal) resolves by host
    // name to the Dynamix Fitness gym place, not a GTADB record.
    expect(hostOf('Kyle Lewicki', 'teal')).toBe('gym:dynamix');
    // Vanessa gold is pinned now — not by a host (lorenzone says
    // Bayside, the only Uncle Jack's Liquor (L313) is in Port
    // Gellhorn, so no host pin was ever possible) but by the fbrito
    // import's A-match (collectible-card-042), a candidate pin.
    const vanessa = [...db.items.values()].find(
      (item) => item.name === 'Vanessa' && item.variant === 'gold',
    )!;
    expect(vanessa.placement).toBe('pinned');
    expect(vanessa.locationId).toBe('card:fbrito-collectible-card-042');
  });

  it('bundles no printed text, and artwork only as bundled art under the owner override', () => {
    // Was "no artwork anywhere" (open decision A9). The owner overrode
    // A9 on 2026-11-30 ("Yes, scrape and bundle them anyway") for
    // Rockstar-owned gameplay screenshots in this personal app — so the
    // guard now pins WHAT the art may be, not that it is absent: only
    // kind 'bundled', only the items CARD_ART or
    // OTHER_COLLECTIBLES_ART name, every license line honest
    // (Rockstar-owned, not licensed, not verified). No 'official'
    // art, no AI illustration and no invented face may ever appear here.
    const db = buildFullDb();
    for (const item of db.items.values()) {
      expect(item.printedText).toBeNull();
      for (const ref of [item.artwork.front, item.artwork.back]) {
        if (ref === null) continue;
        expect(ref.kind).toBe('bundled');
        expect(ref.license).toContain('Rockstar-owned');
        expect(ref.license).toContain('not licensed');
        expect(ref.license).toContain('not verified');
      }
    }
    const withArt = [...db.items.values()].filter(
      (item) => item.artwork.front !== null || item.artwork.back !== null,
    );
    // v0.33.7: 264 card slots; CARDS complete-the-set lane: +1 Malena
    // v0.33.7: 264 card slots; CARDS complete-the-set lane: +1 Malena
    // Deep Red — 265. cards-17-faces: +16 card fronts — 281.
    // cards-gta-nexus: +27 front faces, 5 of them back-only slots, so
    // card slots with art 281 → 303. v0.34.0: +17 non-card loot items
    // (1 watch, 10 meditations, 5 magazines, 1 scan). v0.34.3: +27
    // Loot Map watch pins. v0.34.4: +4 more watch pins as noted model
    // matches. Wider-collectibles lane: +44 distinct
    // Magazines/books/comics items — 395 in all.
    expect(withArt).toHaveLength(303 + 92);
    for (const item of withArt) {
      const cardArt = CARD_ART[item.id];
      const otherArt = OTHER_COLLECTIBLES_ART[item.id];
      expect(cardArt ?? otherArt).toBeDefined();
      expect(cardArt && otherArt).toBeUndefined();
      const source = cardArt ?? otherArt;
      expect(item.artwork.front?.url ?? null).toBe(source?.front?.url ?? null);
      expect(item.artwork.back?.url ?? null).toBe(source?.back?.url ?? null);
    }
  });

  it('loot non-card items land as items hosted at their own location (17: 10 meditations, 5 magazines, watch, scan)', () => {
    const db = buildFullDb();
    const lootItems = [...db.items.values()].filter((item) => item.id.startsWith('loot:'));
    expect(lootItems).toHaveLength(17);
    expect(lootItems.filter((item) => item.kind === 'meditation')).toHaveLength(10);
    expect(lootItems.filter((item) => item.kind === 'magazine')).toHaveLength(5);
    expect(lootItems.filter((item) => item.kind === 'watch')).toHaveLength(1);
    expect(lootItems.filter((item) => item.kind === 'waink-scan')).toHaveLength(1);
    for (const item of lootItems) {
      expect(item.locationId).toBe(item.id);
      expect(db.locations.has(item.id)).toBe(true);
      expect(item.setId).toBeNull();
      expect(item.checklistSlot).toBe(false);
    }
  });
});
