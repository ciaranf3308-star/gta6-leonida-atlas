import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { catalogueFromSnapshot } from '../../src/data/catalogue';
import {
  buildGameDatabase,
  setFoundLabel,
  type CompletionRecord,
  type GameDatabase,
} from '../../src/domain/game-db';
import { DEFAULT_FILTERS } from '../../src/stores/atlas';
import { filterPlaces } from '../../src/domain/filter';
import { completedPlaceIds } from '../../src/features/completion/place-ids';
import { selectHeroPlaces } from '../../src/features/map/spatial';
import {
  fitPaddingFor,
  markerBoxHidden,
  type ChromeGeometry,
} from '../../src/features/map/chrome-geometry';
import {
  itemForPlace,
  nextInSet,
  noNextInSetLabel,
  pinPlaceIdForItem,
  setDriveBounds,
  setDriveLayerIds,
  setDriveMembers,
  setPinnedByCounty,
  setPinnedCount,
} from '../../src/features/map/set-drive';
import { Collections } from '../../src/features/collections/Collections';
import { SetDriveBanner } from '../../src/features/map/SetDriveBanner';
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

const VICKI = 'card-checklist:delights-dancers:vicki:standard';
const JASON = 'card-checklist:delights-dancers:jason:standard';
const KANDI = 'card-checklist:delights-dancers:kandi:standard';
const PERLA = 'card-checklist:delights-dancers:perla:standard';
const HARLEY = 'card-checklist:delights-dancers:harley:standard';
const AMBER = 'card-checklist:delights-dancers:amber:standard';
const LANCE = 'card-checklist:delights-dancers:lance:standard';

function dbWithCollected(...itemIds: string[]): GameDatabase {
  const records: CompletionRecord[] = itemIds.map((id, index) => ({
    id: `rec:test-${index}`,
    target: { type: 'item', id },
    verb: 'collected',
    count: 1,
    at: `2026-11-26T08:41:5${index}Z`,
    source: 'user',
  }));
  return buildGameDatabase({ places, records });
}

describe('v0.33 Lane C — D-5 count hygiene (one shared selector)', () => {
  it('setFoundLabel is the one "x / y found" string for Delights', () => {
    expect(setFoundLabel(buildGameDatabase({ places }), 'delights-dancers')).toBe(
      '0 / 18 found',
    );
    expect(setFoundLabel(dbWithCollected(VICKI), 'delights-dancers')).toBe(
      '1 / 18 found',
    );
    expect(
      setFoundLabel(dbWithCollected(VICKI, JASON, KANDI), 'delights-dancers'),
    ).toBe('3 / 18 found');
  });

  it('the collections set row and the drive banner render the identical string', () => {
    const db = dbWithCollected(VICKI);
    const collections = renderToStaticMarkup(createElement(Collections, { db }));
    const banner = renderToStaticMarkup(
      createElement(SetDriveBanner, {
        db,
        places,
        setId: 'delights-dancers',
        hideFound: false,
        onToggleHideFound: () => {},
        onExit: () => {},
      }),
    );
    for (const [name, html] of [
      ['collections', collections],
      ['banner', banner],
    ] as const) {
      expect(html, `${name} shows the shared label`).toContain('1 / 18 found');
      expect(html, `${name} never shows the old wording`).not.toContain('1 / 18 cards');
    }
    // The collections header is cards, not found — "18 sets · 480 cards
    // · 1 found" is the header; the set row carries the x / y.
    expect(collections).toContain('18 sets · 480 cards · 1 found');
  });

  it('unknown sets throw instead of inventing a count', () => {
    const db = buildGameDatabase({ places });
    expect(() => setFoundLabel(db, 'no-such-set')).toThrow('Unknown collectible set');
    expect(() => setPinnedCount(db, 'no-such-set')).toThrow('Unknown collectible set');
    expect(() => setDriveMembers(db, places, 'no-such-set')).toThrow(
      'Unknown collectible set',
    );
  });

  it('the drive banner + pill carry the same string as journal / album / progress', () => {
    const db = dbWithCollected(VICKI);
    const banner = renderToStaticMarkup(
      createElement(SetDriveBanner, {
        db,
        places,
        setId: 'delights-dancers',
        hideFound: false,
        onToggleHideFound: () => {},
        onExit: () => {},
      }),
    );
    // The pill carries "1 / 18 found" — the identical string the
    // collections set row carries. The title is the set
    // name ONLY: the bar's 280px top row cannot fit name + count
    // + pill (measured 212px + 94px), so a count in the title
    // truncated to "0 …" beside the pill showing the same string.
    // The bar's count IS the pill — header and pill share the one
    // element, and the selector behind it is still shared.
    const occurrences = banner.split('1 / 18 found').length - 1;
    expect(occurrences).toBe(1);
    expect(banner).toContain('Delights Dancers');
    expect(banner).not.toContain('Delights Dancers ·');
    // The pinned count is the separate number, labelled "pinned".
    // v0.33 ship: the fbrito import pinned all 18 Delights cards
    // (was 5 of 18 pre-import), across 5 counties.
    expect(banner).toContain('18 pinned of 18');
    expect(banner).not.toContain('18 / 18 found');
    // Per-county breakdown counts PINNED cards by county.
    expect(banner).toContain('Vice-Dale County 9');
    expect(banner).toContain('Kelly County 3');
    expect(banner).toContain('Mariana County 3');
    expect(banner).toContain('Lummox County 2');
    expect(banner).toContain('Leonard County 1');
    expect(banner).toContain('Hide found');
    expect(banner).toContain('Show all');
  });

  it('the collections set offers "Show on map" with its pinned count', () => {
    const db = buildGameDatabase({ places });
    const collections = renderToStaticMarkup(
      createElement(Collections, {
        db,
        initialOpenSetId: 'delights-dancers',
        onShowSetOnMap: () => {},
      }),
    );
    expect(collections).toContain('Show on map');
    // v0.33 ship: the fbrito import pinned all 18 Delights cards.
    expect(collections).toContain('18 pinned of 18');
  });
});

// NOTE (v0.33 Lane C, v0.34.0): the card detail's own render —
// Mark found button, FOUND stamp, location in plain text — IS
// unit-tested now: Collections is a plain React component (no
// Leaflet at module load), so album.test.ts and lane-d-fix-log.test.ts
// render the detail directly. The map-side behaviour (tap the pin,
// footer jumps, unmark works) is asserted end-to-end by the
// Playwright probe (scripts/check-v033-lane-c.mjs, demo b/c/d).
// The pure logic underneath (itemForPlace, nextInSet, setFoundLabel)
// is covered above.

describe('v0.33 Lane C — D-3 set drive members (measured from the data)', () => {
  it('Delights Dancers is 18 pinned of 18 — counted, never hard-coded', () => {
    const db = buildGameDatabase({ places });
    expect(setPinnedCount(db, 'delights-dancers')).toEqual({ pinned: 18, total: 18 });
    const { placeIds, pinnedItems } = setDriveMembers(db, places, 'delights-dancers');
    // Set order is alphabetical by person; the 5 pre-import pins
    // (Harley loot, Jason, Kandi, Perla, Vicki host) sit inside it.
    expect(pinnedItems.map((item) => item.name)).toEqual([
      'Amber',
      'Chip',
      'Cleo',
      'Crystal',
      'Cyrus',
      'Daisy',
      'Harley',
      'Jason',
      'Kandi',
      'Lance',
      'Lucky',
      'Mario',
      'Nevaeh',
      'Nicole',
      'Perla',
      'Thelma',
      'Tracy',
      'Vicki',
    ]);
    expect(placeIds).toEqual([
      'card:fbrito-collectible-card-036',
      'card:fbrito-collectible-card-078',
      'card:fbrito-hidden-package-010',
      'card:fbrito-collectible-card-060',
      'card:fbrito-collectible-card-065',
      'card:fbrito-collectible-card-032',
      'loot:guide-harley-card',
      'card:jason',
      'card:kandi',
      'card:fbrito-collectible-card-064',
      'card:fbrito-collectible-card-035',
      'card:fbrito-collectible-card-074',
      'card:fbrito-collectible-card-001',
      'card:fbrito-collectible-card-080',
      'card:perla',
      'card:fbrito-collectible-card-085',
      'card:fbrito-collectible-card-063',
      'card:vicki',
    ]);
    // No unpinned slots remain — the whole set is drivable.
    expect(db.sets.get('delights-dancers')!.itemIds.length).toBe(18);
  });

  it('the drive rides every layer the set uses — cards:* AND loot-collectibles', () => {
    const db = buildGameDatabase({ places });
    expect(setDriveLayerIds(db, places, 'delights-dancers').sort()).toEqual([
      'cards:delights-dancers',
      'loot-collectibles',
    ]);
    const { placeIds } = setDriveMembers(db, places, 'delights-dancers');
    const byLayer = new Map<string, string[]>();
    for (const id of placeIds) {
      const place = places.find((p) => p.id === id)!;
      byLayer.set(place.layerId, [...(byLayer.get(place.layerId) ?? []), id]);
    }
    expect(byLayer.get('loot-collectibles')).toEqual(['loot:guide-harley-card']);
    // 17 fbrito/host cards:* pins + the 1 loot pin = all 18.
    expect(byLayer.get('cards:delights-dancers')).toHaveLength(17);
  });

  it('per-county breakdown counts PINNED cards by county', () => {
    const db = buildGameDatabase({ places });
    // v0.33 ship: 18 pinned across 5 counties (was kelly 3 +
    // vice-dale 2 pre-import), count desc then name asc.
    expect(setPinnedByCounty(db, places, 'delights-dancers')).toEqual([
      { countyId: 'vice-dale', countyName: 'Vice-Dale County', count: 9 },
      { countyId: 'kelly', countyName: 'Kelly County', count: 3 },
      { countyId: 'mariana', countyName: 'Mariana County', count: 3 },
      { countyId: 'lummox', countyName: 'Lummox County', count: 2 },
      { countyId: 'leonard', countyName: 'Leonard County', count: 1 },
    ]);
  });

  it('itemForPlace resolves a card pin and a loot pin to the same item model', () => {
    const db = buildGameDatabase({ places });
    expect(itemForPlace(db, 'card:jason')?.id).toBe(JASON);
    expect(itemForPlace(db, 'loot:guide-harley-card')?.id).toBe(HARLEY);
    expect(itemForPlace(db, 'card:kandi')?.id).toBe(KANDI);
    // A host location is not an item.
    expect(itemForPlace(db, 'L629')).toBeNull();
    expect(itemForPlace(db, 'L3078')).toBeNull();
    expect(pinPlaceIdForItem(db, places, db.items.get(HARLEY)!)).toBe(
      'loot:guide-harley-card',
    );
    expect(pinPlaceIdForItem(db, places, db.items.get(PERLA)!)).toBe('card:perla');
  });

  it('the other loot-joined sets ride the same rule', () => {
    const db = buildGameDatabase({ places });
    // Marquise (Los Santos Panic) and Aimie (Nine1Nine) are loot pins too.
    expect(itemForPlace(db, 'loot:guide-marquise-card')?.setId).toBe('los-santos-panic');
    expect(itemForPlace(db, 'loot:guide-rusty-anchor-card')?.setId).toBe(
      'nine1nine-dancers',
    );
    expect(setDriveLayerIds(db, places, 'los-santos-panic')).toContain(
      'loot-collectibles',
    );
    expect(setDriveLayerIds(db, places, 'nine1nine-dancers')).toContain(
      'loot-collectibles',
    );
  });
});

describe('v0.33 Lane C — Next in set', () => {
  it('walks the set in set order, wrapping from the last pinned card', () => {
    const db = buildGameDatabase({ places });
    // Set order is alphabetical: … Tracy, Vicki (last) → Amber (first).
    // v0.33 ship: all 18 pinned, so Vicki wraps to Amber (pre-import
    // only 5 were pinned and Vicki wrapped to Harley).
    expect(nextInSet(db, places, 'delights-dancers', VICKI)?.item.id).toBe(AMBER);
    expect(nextInSet(db, places, 'delights-dancers', HARLEY)?.item.id).toBe(JASON);
    expect(nextInSet(db, places, 'delights-dancers', KANDI)?.item.id).toBe(LANCE);
    expect(nextInSet(db, places, 'delights-dancers', null)?.item.id).toBe(AMBER);
  });

  it('skips collected cards and lands on the next uncollected pin', () => {
    const db = dbWithCollected(HARLEY, JASON);
    const next = nextInSet(db, places, 'delights-dancers', HARLEY);
    expect(next?.item.id).toBe(KANDI);
    expect(next?.pinPlaceId).toBe('card:kandi');
  });

  it('returns null when every pinned card is found', () => {
    // v0.33 ship: Delights is 18 pinned of 18, so collecting all
    // pinned cards IS the whole set — that case lives in the test
    // below ("reads 'Set complete'"). The honest-remainder footer
    // ("All pinned cards found — N still to find in Collections")
    // needs a set with unpinned slots: Flamingos, 23 pinned of 24
    // (Jude Flores has no pin). Collecting its 23 pinned cards
    // leaves exactly 1 to find in Collections.
    const db0 = buildGameDatabase({ places });
    const flamingosPinned = setDriveMembers(
      db0,
      places,
      'vice-city-flamingos',
    ).pinnedItems.map((item) => item.id);
    expect(flamingosPinned).toHaveLength(23);
    const db = dbWithCollected(...flamingosPinned);
    expect(nextInSet(db, places, 'vice-city-flamingos', flamingosPinned[0]!)).toBeNull();
    expect(noNextInSetLabel(db, 'vice-city-flamingos')).toBe(
      'All pinned cards found — 1 still to find in Collections',
    );
  });

  it('reads "Set complete" only when the whole set is found', () => {
    const all = buildGameDatabase({ places }).sets.get('delights-dancers')!.itemIds;
    const db = dbWithCollected(...all);
    expect(setFoundLabel(db, 'delights-dancers')).toBe('18 / 18 found');
    expect(nextInSet(db, places, 'delights-dancers', VICKI)).toBeNull();
    expect(noNextInSetLabel(db, 'delights-dancers')).toBe('Set complete ✓');
  });
});

describe('v0.33 Lane C — hero exemption by place id (set members, every layer)', () => {
  it('all eighteen Delights pins show at island zoom when the set is driven', () => {
    const db = buildGameDatabase({ places });
    const { placeIds } = setDriveMembers(db, places, 'delights-dancers');
    const memberPlaces = placeIds.map((id) => places.find((p) => p.id === id)!);
    const heroes = selectHeroPlaces(places, 24, undefined, new Set(placeIds));
    const heroIds = new Set(heroes.map((p) => p.id));
    for (const member of memberPlaces) {
      expect(heroIds.has(member.id), `${member.id} is a hero pin`).toBe(true);
    }
    // The exemption is by place, not by layer: a loot-collectibles
    // pin that is NOT in the set does not ride along.
    expect(heroIds.has('loot:guide-marquise-card')).toBe(false);
  });

  it('without the exemption the Vicki/Jason/Harley cell collapses to at most one pin', () => {
    const db = buildGameDatabase({ places });
    const { placeIds } = setDriveMembers(db, places, 'delights-dancers');
    const heroes = selectHeroPlaces(places, 24);
    const heroIds = new Set(heroes.map((p) => p.id));
    const trio = ['card:vicki', 'card:jason', 'loot:guide-harley-card'].filter((id) =>
      heroIds.has(id),
    );
    // One-per-cell, and a region already holds their shared cell in
    // the full catalogue — so the trio shows 0 or 1 pins, never 3.
    // (Lane B's "3" control ran on the soloed set alone, with no
    // regions in the input, so its cell was free.)
    expect(trio.length).toBeLessThanOrEqual(1);
    // v0.33 ship: all 18 Delights cards are pinned.
    expect(placeIds.length).toBe(18);
  });

  it('the layer exemption still works for a soloed cards:* layer (Lane B)', () => {
    const heroes = selectHeroPlaces(
      places,
      24,
      new Set(['cards:delights-dancers']),
    );
    const heroIds = new Set(heroes.map((p) => p.id));
    for (const id of ['card:vicki', 'card:jason', 'card:kandi', 'card:perla']) {
      expect(heroIds.has(id), `${id} is a hero pin`).toBe(true);
    }
    // Harley is not on that layer — the layer exemption does not cover it.
    expect(heroIds.has('loot:guide-harley-card')).toBe(false);
  });
});

describe('v0.33 Lane C — Hide found drops found set pins (never the count)', () => {
  it('a collected card pin is hidden by hideFound while the header count stands', () => {
    const db = dbWithCollected(JASON, HARLEY);
    const found = [...completedPlaceIds(db)];
    expect(found).toContain('card:jason');
    expect(found).toContain('loot:guide-harley-card');
    const hidden = filterPlaces(
      places,
      { ...DEFAULT_FILTERS, hideFound: true },
      [],
      [],
      [],
      found,
    );
    expect(hidden.some((place) => place.id === 'card:jason')).toBe(false);
    expect(hidden.some((place) => place.id === 'loot:guide-harley-card')).toBe(false);
    // The other Delights pins still show.
    expect(hidden.some((place) => place.id === 'card:kandi')).toBe(true);
    // And the count is from the log, not from what is shown.
    expect(setFoundLabel(db, 'delights-dancers')).toBe('2 / 18 found');
  });
});

describe('v0.33 drive fix — setDriveBounds (the drive fits the set, not the island)', () => {
  it('Delights pin bounds are the min/max of its 18 member pins', () => {
    const db = buildGameDatabase({ places });
    const bounds = setDriveBounds(db, places, 'delights-dancers');
    expect(bounds).not.toBeNull();
    // Jason (west), Lance (east), Thelma (south), Nevaeh (north).
    expect(bounds!.west).toBeCloseTo(-6373.04, 1);
    expect(bounds!.east).toBeCloseTo(2188.8, 1);
    expect(bounds!.south).toBeCloseTo(-6032, 1);
    expect(bounds!.north).toBeCloseTo(8339.2, 1);
  });

  it('an unknown set throws, like the other set-drive selectors', () => {
    const db = buildGameDatabase({ places });
    expect(() => setDriveBounds(db, places, 'no-such-set')).toThrow(
      'Unknown collectible set: no-such-set.',
    );
  });

  it('a set with no positioned pin returns null (caller falls back to INITIAL_BOUNDS)', () => {
    const db = syntheticDb(
      [
        {
          id: 'card-checklist:synthetic:ghost:standard',
          placement: 'pinned',
          locationId: null,
        },
      ],
      'synthetic',
    );
    expect(setDriveBounds(db, places, 'synthetic')).toBeNull();
  });

  it('a degenerate bounds (every pin on one spot) widens to a 2,000u box', () => {
    const db = syntheticDb(
      [
        {
          id: 'card-checklist:synthetic:solo:standard',
          placement: 'pinned',
          locationId: 'L629',
        },
      ],
      'synthetic',
    );
    const host = places.find((place) => place.id === 'L629')!;
    const bounds = setDriveBounds(db, places, 'synthetic');
    expect(bounds).not.toBeNull();
    expect(bounds!.west).toBeCloseTo(host.position!.x - 1000, 1);
    expect(bounds!.east).toBeCloseTo(host.position!.x + 1000, 1);
    expect(bounds!.south).toBeCloseTo(host.position!.y - 1000, 1);
    expect(bounds!.north).toBeCloseTo(host.position!.y + 1000, 1);
  });
});

/** A minimal GameDatabase for bounds edge cases — the real sets all
 * have many positioned pins, so the null/degenerate paths can only
 * be reached synthetically. */
function syntheticDb(
  items: { id: string; placement: 'pinned'; locationId: string | null }[],
  setId: string,
): GameDatabase {
  const set = {
    id: setId,
    name: 'Synthetic',
    kind: 'card',
    size: items.length,
    itemIds: items.map((item) => item.id),
  };
  const itemMap = new Map(
    items.map((item) => [
      item.id,
      {
        ...item,
        name: item.id,
        kind: 'card',
        setId,
        spotDescription: null,
        areaLead: null,
      },
    ]),
  );
  return {
    locations: new Map(),
    opportunities: new Map(),
    opportunitiesByLocation: new Map(),
    items: itemMap,
    itemsByLocation: new Map(),
    sets: new Map([[setId, set]]),
    areas: new Map(),
    records: [],
    reconciliation: [],
    matches: [],
    staleMatches: [],
    completedItemIds: new Set(),
    completedOpportunityIds: new Map(),
    discoveredLocationIds: new Set(),
    exploredLocationIds: new Set(),
    legacyItemIds: new Map(),
  } as unknown as GameDatabase;
}

describe('v0.33 drive fix — the pin-fit padding clears all four extreme Delights pins', () => {
  it('Nevaeh (north), Thelma (south), Jason (west), Lance (east) all render at the live drive geometry', () => {
    const db = buildGameDatabase({ places });
    const bounds = setDriveBounds(db, places, 'delights-dancers');
    expect(bounds).not.toBeNull();
    // Live drive geometry from the 27/31 gate diagnostic (390x771
    // canvas, bar bottom 213 after the counties wrap, attribution
    // hidden) — v0.34.4: the bar sits at the top now (top 12, so
    // the same 149px bar ends at 161), and the edge stack moved
    // up with the button (top 72). The fit must follow the bar as
    // measured, not as assumed.
    const live: ChromeGeometry = {
      width: 390,
      height: 771,
      filterButton: null,
      topChromeBottom: 161,
      topBand: 173,
      edgeStack: { left: 330, top: 72, right: 378, bottom: 178 },
      zoomControls: { left: 328, top: 596, right: 378, bottom: 695 },
      attributionTop: null,
      promptHeight: null,
      navHeight: 73,
      driveBar: { left: 12, top: 12, right: 318, bottom: 161 },
    };
    const padding = fitPaddingFor(live, false, true);
    expect(padding).toEqual({ top: 197, bottom: 64 });
    // The Leaflet fit at the MIN_ZOOM-clamped zoom −5: scale 2^-5
    // px per game unit; the bounds centre lands on the padded
    // area's centre (horizontal padding 12px each side, as
    // fitAllOptions passes). Game north is up: screen y falls as
    // game y rises.
    const scale = 2 ** -5;
    const bcx = (bounds!.west + bounds!.east) / 2;
    const bcy = (bounds!.south + bounds!.north) / 2;
    const scx = (12 + (live.width - 12)) / 2;
    const scy = (padding.top + (live.height - padding.bottom)) / 2;
    const screenPoint = (position: { x: number; y: number }) => ({
      x: scx + (position.x - bcx) * scale,
      y: scy - (position.y - bcy) * scale,
    });
    const { placeIds, pinnedItems } = setDriveMembers(db, places, 'delights-dancers');
    const placeById = new Map(places.map((place) => [place.id, place]));
    for (const name of ['Nevaeh', 'Thelma', 'Jason', 'Lance']) {
      const index = pinnedItems.findIndex((item) => item.name === name);
      expect(index, `${name} is a Delights member`).toBeGreaterThanOrEqual(0);
      const place = placeById.get(placeIds[index]!);
      expect(place?.position, `${name} has a position`).toBeDefined();
      const point = screenPoint(place!.position!);
      expect(
        markerBoxHidden(point, 24, live),
        `${name} box at ${JSON.stringify(point)} clears the clamp`,
      ).toBe(false);
    }
    // The gate regression: at the 27/31 gate geometry (bar bottom
    // 213 after the counties wrap, band 225) the top-only clearance
    // (bar bottom + 42 = 255 top, 84 bottom) hid Nevaeh — her box
    // top landed 222.5 against the 225 band. This test must fail if
    // the padding ever goes back to a top-only rule. The gate
    // geometry is frozen at those values: the live bar is shorter
    // now (bottom 161, band 173), so the same top-only rule would
    // clear her by 23px and the regression would go vacuous.
    const gate: ChromeGeometry = {
      ...live,
      topChromeBottom: 213,
      topBand: 225,
      edgeStack: { left: 330, top: 240, right: 378, bottom: 346 },
      driveBar: { left: 12, top: 64, right: 318, bottom: 213 },
    };
    const oldScy = (255 + (gate.height - 84)) / 2;
    const oldNevaeh = {
      x: scx + (-3894.4 - bcx) * scale,
      y: oldScy - (8339.2 - bcy) * scale,
    };
    expect(
      markerBoxHidden(oldNevaeh, 24, gate),
      'Nevaeh was hidden by the top-only clearance',
    ).toBe(true);
  });
});
