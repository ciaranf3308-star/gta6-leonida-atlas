import { describe, expect, it } from 'vitest';
import type { Place } from '../../src/domain/types';
import { clusterPlaces, NO_CLUSTER_MIN_ZOOM } from '../../src/features/map/spatial';
import {
  isPlainResidential,
  kindForPlace,
  pinFormForPlace,
} from '../../src/features/map/place-icons';

const place = (id: string, x = 0, y = 0, layerId = 'community', tags: string[] = []): Place => ({
  id, title: id, description: '', category: 'exploration', position: { x, y }, layerId,
  tags, region: '', source: { title: 'Test', url: '' }, evidence: 'approximate',
});

describe('v0.33.1 — gameplay pins never cluster with noise', () => {
  it('a kinded pin coincident with an unkinded place stays its own singleton, on its spot', () => {
    // The user's verdict: a card swallowed into an "Explore N
    // places" badge is a card that does not exist. A card sitting
    // exactly on a bridge (the Kandi/Farmacia case, and every
    // host-pinned card) must still render as its own pin.
    const card = place('card:anthony-ross', 512, 1155, 'cards:delights-dancers', ['collectible', 'trading-card']);
    const bridge = place('bridge', 512, 1155, 'community');
    const groups = clusterPlaces([card, bridge], {
      zoom: -2,
      enabled: true,
      protectedIds: new Set([card.id]),
    });
    expect(groups).toHaveLength(2);
    const cardGroup = groups.find((g) => g.places[0]?.id === card.id)!;
    expect(cardGroup.places).toHaveLength(1);
    // On its spot, never at a cluster centroid.
    expect(cardGroup.position).toEqual({ x: 512, y: 1155 });
  });

  it('a plain-residential dot coincident with a named place never merges with it', () => {
    const house = place('house', 100, 100, 'uncertain', ['residential']);
    const named = place('mansion', 100, 100, 'community');
    const groups = clusterPlaces([house, named], {
      zoom: -2,
      enabled: true,
      protectedIds: new Set([house.id]),
    });
    expect(groups).toHaveLength(2);
    expect(groups.every((g) => g.places.length === 1)).toBe(true);
  });

  it('a protected pin within 48 screen px of an unkinded place is never absorbed by the merge pass', () => {
    // Grid cells put them in different buckets at zoom 0 (cells are
    // 60 units wide), but their centres are 2 units apart — the
    // merge pass would join them if the protected check did not
    // skip the group holding the kinded pin.
    const card = place('card', 59, 2, 'cards:delights-dancers', ['collectible', 'trading-card']);
    const other = place('other', 61, 2, 'community');
    const groups = clusterPlaces([card, other], {
      zoom: 0,
      enabled: true,
      protectedIds: new Set([card.id]),
    });
    expect(groups).toHaveLength(2);
    expect(groups.some((g) => g.places.length === 1 && g.places[0]?.id === card.id)).toBe(true);
  });

  it('protected pins stay singletons over the marker budget while unprotected places still cluster', () => {
    // The over-budget fallback groups only the unprotected places:
    // the budget never eats a gameplay pin or a house dot by
    // folding it into a count badge. (maxMarkers floors at 32 in
    // clusterPlaces, so the over-budget case needs > 32 places.)
    const card = place('card', 2, 2, 'cards:delights-dancers', ['collectible', 'trading-card']);
    const house = place('house', 500, 500, 'uncertain', ['residential']);
    const places = [
      card,
      house,
      ...Array.from({ length: 40 }, (_, i) => place(`u${i}`, 10 + i, 2)),
    ];
    const groups = clusterPlaces(places, {
      zoom: -2,
      enabled: false,
      maxMarkers: 32,
      protectedIds: new Set([card.id, house.id]),
    });
    expect(groups.some((g) => g.places.length === 1 && g.places[0]?.id === card.id)).toBe(true);
    expect(groups.some((g) => g.places.length === 1 && g.places[0]?.id === house.id)).toBe(true);
    expect(groups.some((g) => g.places.length === 40)).toBe(true);
    // No protected place ever appears inside a multi-place group.
    for (const g of groups) {
      if (g.places.length > 1) {
        expect(g.places.map((p) => p.id)).not.toContain(card.id);
        expect(g.places.map((p) => p.id)).not.toContain(house.id);
      }
    }
  });

  it('without protection, the same places still cluster — the fallback is not disabled, only gated', () => {
    const places = [place('a', 2, 2), place('b', 22, 2)];
    expect(clusterPlaces(places, { zoom: -2, enabled: true })).toHaveLength(1);
  });
});

describe('v0.33.1 — the cluster cutoff is the district zoom', () => {
  it('clusters shrink to island zoom only: no clustering at -1.5 and above', () => {
    // The user's island view is ≈ -0.5; MapView bypasses
    // clusterPlaces entirely at this zoom and above. Pin the
    // cutoff so a later "tune" cannot silently reintroduce
    // clusters into his frame.
    expect(NO_CLUSTER_MIN_ZOOM).toBe(-1.5);
  });
});

describe('v0.33.1 — pin forms at the user\'s zoom', () => {
  it('a card is a full pin at the user\'s island zoom (-0.5) and at street zoom, a dot only at island zoom', () => {
    const card = place('card', 512, 1155, 'cards:delights-dancers', ['collectible', 'trading-card']);
    expect(kindForPlace(card)).toBe('cards');
    expect(pinFormForPlace(card, -5)).toBe('dot');
    expect(pinFormForPlace(card, -2.5)).toBe('dot');
    expect(pinFormForPlace(card, -0.5)).toBe('pin');
    expect(pinFormForPlace(card, 0.5)).toBe('pin');
  });

  it('a breakable house keeps the home glyph at every zoom — it is the only house pin', () => {
    const house = place('breakable-house', 302, 1109, 'breakable', ['residential', 'enterable']);
    expect(kindForPlace(house)).toBe('breakable');
    expect(isPlainResidential(house)).toBe(false);
    for (const zoom of [-5, -2.5, -0.5, 0.5, 1]) {
      expect(pinFormForPlace(house, zoom)).toBe('pin');
    }
  });

  it('a plain house is a dot at every zoom, including street zoom', () => {
    const house = place('house', 100, 100, 'uncertain', ['residential']);
    expect(isPlainResidential(house)).toBe(true);
    expect(kindForPlace(house)).toBeNull();
    for (const zoom of [-5, -2.5, -0.5, 0.5, 1]) {
      expect(pinFormForPlace(house, zoom)).toBe('dot');
    }
  });
});
