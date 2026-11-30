import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { Place } from '../../src/domain/types';
import { catalogueFromSnapshot } from '../../src/data/catalogue';
import { BASEMAP_BOUNDS, fromMapCoordinate, toMapCoordinate, isValidPosition, getFocusCenter } from '../../src/features/map/coordinates';
import { DEFAULT_LAYERS, collectiblesChipLayerIds, getVisiblePlaces, layersWithCategoryEnabled } from '../../src/features/map/layers';
import { kindForPlace } from '../../src/features/map/place-icons';
import { buildSpatialIndex, capRank, clusterPlaces, compareCapOrder, querySpatialIndex } from '../../src/features/map/spatial';

const place = (id: string, x = 0, y = 0, layerId = 'community'): Place => ({
  id, title: id, description: '', category: 'exploration', position: { x, y }, layerId,
  tags: [], region: '', source: { title: 'Test', url: '' }, evidence: 'approximate',
});

describe('Atlas game coordinates', () => {
  it('retains raw GTADB values through Leaflet ordering without an Earth projection', () => {
    const raw = { x: -9832.096534490327, y: 8896.53 };
    expect(toMapCoordinate(raw)).toEqual([8896.53, -9832.096534490327]);
    expect(fromMapCoordinate({ lat: raw.y, lng: raw.x })).toEqual(raw);
  });
  it('uses the exact SVG calibration and validates finite positions within it', () => {
    expect(BASEMAP_BOUNDS).toEqual({ west: -16000, east: 4000, south: -8000, north: 12000 });
    expect(isValidPosition({ x: -16000, y: 12000 })).toBe(true);
    expect(isValidPosition({ x: 4001, y: 0 })).toBe(false);
    expect(isValidPosition({ x: Number.NaN, y: 0 })).toBe(false);
  });
  it('keeps a mobile selected point in the visible top area above a bottom detail panel', () => {
    const target = { x: 800, y: 2600 };
    const center = getFocusCenter(target, -1, 800, true);
    expect(center.x).toBe(target.x);
    expect(400 - (target.y - center.y) * Math.pow(2, -1)).toBeCloseTo(224);
    expect(getFocusCenter(target, -1, 800, false)).toEqual(target);
  });
});

describe('Atlas layer visibility', () => {
  it('honors visibility, zoom limits and stable layer order without mutating input', () => {
    const layers = DEFAULT_LAYERS.map(layer => ({ ...layer, visible: layer.id !== 'uncertain', ...(layer.id === 'community' ? { minZoom: -3, maxZoom: 0 } : {}) }));
    const places = [place('a'), place('b', 0, 0, 'uncertain'), place('c', 0, 0, 'regions'), place('d', 0, 0, 'my-markers')];
    expect(getVisiblePlaces(places, layers, -4).map(p => p.id)).toEqual(['c', 'd']);
    expect(getVisiblePlaces(places, layers, -3).map(p => p.id)).toEqual(['c', 'a', 'd']);
    expect(getVisiblePlaces(places, layers, 1).map(p => p.id)).toEqual(['c', 'd']);
    expect(places.map(p => p.id)).toEqual(['a', 'b', 'c', 'd']);
  });
  it('keeps unpositioned records available for catalogue filters', () => {
    const visibleCommunity = DEFAULT_LAYERS.map((layer) =>
      layer.id === 'community' ? { ...layer, visible: true } : layer,
    );
    expect(getVisiblePlaces([{ ...place('unplaced'), position: null }], visibleCommunity)).toHaveLength(1);
    // Spoiler-free defaults hide public layers, so nothing is visible until opted in.
    expect(getVisiblePlaces([{ ...place('unplaced'), position: null }], DEFAULT_LAYERS)).toHaveLength(0);
  });
  it('turns on a kind’s layers when Find picks it — the pick is the request to see them', () => {
    // Reported 2026-11-25: Kind → Style showed "0 places showing"
    // with every layer off and no hint why. Picking a kind now
    // enables its layers, so the list and the map both show them.
    const styled = layersWithCategoryEnabled(DEFAULT_LAYERS, 'style');
    expect(styled.find((l) => l.id === 'shops-style')?.visible).toBe(true);
    expect(styled.filter((l) => l.visible).map((l) => l.id)).toEqual([
      'shops-style',
      'my-markers',
    ]);
    const robberies = layersWithCategoryEnabled(DEFAULT_LAYERS, 'robberies');
    expect(
      robberies.filter((l) => l.visible).map((l) => l.id).sort(),
    ).toEqual(['breakable', 'gang-op', 'loot-heists', 'lootable', 'my-markers']);
    // 'all' and kinds with no layers change nothing; the input is untouched.
    expect(layersWithCategoryEnabled(DEFAULT_LAYERS, 'all')).toEqual(DEFAULT_LAYERS);
    expect(layersWithCategoryEnabled(DEFAULT_LAYERS, 'story')).toEqual(DEFAULT_LAYERS);
    expect(DEFAULT_LAYERS.find((l) => l.id === 'shops-style')?.visible).toBe(false);
  });
  it('collectibles chip turns on the card sets AND the Loot Map collectibles', () => {
    // Reported 2026-11-26: tapping Collectibles showed only 3 entries
    // on the whole map — the chip turned on the cards:* layers but left
    // out loot-collectibles (20 places: meditations + guide
    // collectibles), so they never appeared.
    const ids = collectiblesChipLayerIds(DEFAULT_LAYERS);
    expect(ids).toContain('loot-collectibles');
    expect(ids.filter((id) => id.startsWith('cards:'))).toHaveLength(18);
    expect(ids).toHaveLength(19);
    expect(
      ids.every((id) => id.startsWith('cards:') || id === 'loot-collectibles'),
    ).toBe(true);
    // The predicate itself: card sets and loot-collectibles in, everything else out.
    const base = DEFAULT_LAYERS.find((l) => l.id === 'regions')!;
    const fake = [
      { ...base, id: 'cards:delights-dancers' },
      { ...base, id: 'loot-collectibles' },
      { ...base, id: 'loot-heists' },
      { ...base, id: 'regions' },
    ];
    expect(collectiblesChipLayerIds(fake)).toEqual([
      'cards:delights-dancers',
      'loot-collectibles',
    ]);
  });
});

describe('Atlas viewport grid', () => {
  it('excludes unpositioned and invalid records and queries exact viewport boundaries', () => {
    const index = buildSpatialIndex([place('west', -512, 20), place('edge', 100, 100), place('outside', 101, 100), { ...place('unplaced'), position: null }, place('invalid', Infinity, 5)]);
    expect(querySpatialIndex(index, { west: -512, east: 100, south: 0, north: 100 }).map(p => p.id).sort()).toEqual(['edge', 'west']);
  });
  it('groups nearby markers, preserves their identities and separates at a closer zoom', () => {
    const places = [place('a', 2, 2), place('b', 22, 2)];
    const far = clusterPlaces(places, { zoom: -2, enabled: true });
    expect(far).toHaveLength(1);
    expect(far[0]?.places.map(p => p.id)).toEqual(['a', 'b']);
    expect(far[0]?.position).toEqual({ x: 12, y: 2 });
    expect(clusterPlaces(places, { zoom: 3, enabled: true })).toHaveLength(2);
  });
  it('merges clusters whose circles would overlap on screen, without dropping a place', () => {
    // Two places straddling a cell boundary at zoom 0 (cells are 60
    // units wide): the grid puts them in different buckets, but their
    // centroids are 2 units apart — their 40px circles would overlap.
    const places = [place('a', 59, 2), place('b', 61, 2)];
    const groups = clusterPlaces(places, { zoom: 0, enabled: true });
    expect(groups).toHaveLength(1);
    expect(groups[0]?.places.map((p) => p.id).sort()).toEqual(['a', 'b']);
  });
  it('never absorbs the selected marker into a neighbouring cluster', () => {
    const places = [place('a', 59, 2), place('b', 61, 2)];
    const groups = clusterPlaces(places, { zoom: 0, enabled: true, selectedId: 'b' });
    expect(groups.some((group) => group.places.length === 1 && group.places[0]?.id === 'b')).toBe(true);
  });
  it('keeps the selected marker independently focusable and honors the clustering preference at ordinary density', () => {
    const places = [place('a', 2, 2), place('b', 22, 2), place('c', 24, 2)];
    expect(clusterPlaces(places, { zoom: -2, enabled: true, selectedId: 'b' }).some(group => group.places.length === 1 && group.places[0]?.id === 'b')).toBe(true);
    expect(clusterPlaces(places, { zoom: -2, enabled: false })).toHaveLength(3);
  });
  it('keeps the six regional reference labels outside community clusters', () => {
    const region = { ...place('region:vice-city', 2, 2, 'regions'), category: 'exploration' as const };
    const groups = clusterPlaces([region, place('a', 2, 2), place('b', 3, 3)], { zoom: -5, enabled: true });
    expect(groups.some(group => group.places.length === 1 && group.places[0]?.id === region.id)).toBe(true);
    expect(groups.some(group => group.places.length === 2)).toBe(true);
  });
  it('bounds rendered marker count at scale without dropping records, even with clustering disabled', () => {
    const places = Array.from({ length: 10_000 }, (_, i) => place(String(i), -1000 + (i % 100) * 10, Math.floor(i / 100) * 10));
    const groups = clusterPlaces(places, { zoom: 5, enabled: false, maxMarkers: 250, selectedId: '420' });
    expect(groups.length).toBeLessThanOrEqual(250);
    expect(new Set(groups.flatMap(group => group.places.map(p => p.id))).size).toBe(10_000);
    expect(groups.some(group => group.places.length === 1 && group.places[0]?.id === '420')).toBe(true);
  });
});

describe('120-DOM cap order (v0.33.5)', () => {
  const centre = { x: 0, y: 0 };
  it('rank wins over distance — a selected pin beats a nearer kinded pin', () => {
    expect(compareCapOrder(-1, 0, { x: 1000, y: 1000 }, { x: 1, y: 1 }, centre)).toBeLessThan(0);
    expect(compareCapOrder(0, 1, { x: 1, y: 1 }, { x: 1000, y: 1000 }, centre)).toBeLessThan(0);
  });
  it('within a rank the nearer pin wins, and catalogue order breaks exact ties', () => {
    expect(compareCapOrder(0, 0, { x: 10, y: 0 }, { x: 100, y: 0 }, centre)).toBeLessThan(0);
    expect(compareCapOrder(0, 0, { x: 100, y: 0 }, { x: 10, y: 0 }, centre)).toBeGreaterThan(0);
    expect(compareCapOrder(0, 0, { x: 5, y: 5 }, { x: 5, y: 5 }, centre, 3, 7)).toBeLessThan(0);
    expect(compareCapOrder(0, 0, { x: 5, y: 5 }, { x: 5, y: 5 }, centre, 7, 3)).toBeGreaterThan(0);
  });
  it('capRank: selected/highlighted first, then cards, then other kinded, then unkinded', () => {
    const card = { id: 'c1', layerId: 'cards:delights' };
    const shop = { id: 's1', layerId: 'shops-food' };
    const plain = { id: 'p1', layerId: 'community' };
    expect(capRank(card, 'card')).toBe(0);
    expect(capRank(shop, 'restaurant')).toBe(1);
    expect(capRank(plain, null)).toBe(2);
    expect(capRank(shop, 'restaurant', 's1')).toBe(-1);
    expect(capRank(shop, 'restaurant', undefined, new Set(['s1']))).toBe(-1);
    // A card the player asked to see still ranks first — selection
    // beats the cards tier, it does not sit under it.
    expect(capRank(card, 'card', 'c1')).toBe(-1);
  });

  it('the (a2) island-cards regression: with the shop pins in, the Rialto cards still survive the cap', () => {
    // The icons probe (a2) — All on, zoom -2, camera on L2626
    // (508.6, 1147.3), canvas 390x771 — found only iFred, Angel and
    // Jesenia: the 120-cap slice in catalogue (cell-major) order cut
    // Anthony Ross, John Morgan and Noah Marcus (cell-major order
    // 143-146) while keeping western shop pins. The fix ranks cards
    // first (capRank — the completion backbone), then other kinded
    // pins by centre distance: the six island cards sit on the
    // camera centre and iFred, 1,182u out (dist-rank 131, past the
    // distance cutoff of ~1,101u), survives on the cards tier.
    const snapshot = JSON.parse(
      readFileSync(new URL('../../public/assets/street-leonida/maps/gtadb-landmarks-2e9e194.json', import.meta.url), 'utf8'),
    );
    const places = catalogueFromSnapshot(snapshot);
    const cx = 508.6, cy = 1147.3;
    const box = { west: cx - 390 / 2 / 0.25, east: cx + 390 / 2 / 0.25, south: cy - 771 / 2 / 0.25, north: cy + 771 / 2 / 0.25 };
    const inBox = places.filter((p) => p.position && p.position.x >= box.west && p.position.x <= box.east && p.position.y >= box.south && p.position.y <= box.north);
    // Cell-major order, as querySpatialIndex returns it.
    const cellMajor = [...inBox].sort((a, b) => {
      const ac = Math.floor(a.position!.x / 512), bc = Math.floor(b.position!.x / 512);
      if (ac !== bc) return ac - bc;
      const ar = Math.floor(a.position!.y / 512), br = Math.floor(b.position!.y / 512);
      if (ar !== br) return ar - br;
      return inBox.indexOf(a) - inBox.indexOf(b);
    });
    const kinded = cellMajor.filter((p) => kindForPlace(p) !== null);
    expect(kinded.length).toBeGreaterThan(120);
    const protectedIds = new Set(kinded.map((p) => p.id));
    const groups = clusterPlaces(kinded, { zoom: -2, enabled: false, maxMarkers: 120, protectedIds });
    const centre = { x: cx, y: cy };
    // MapView's clustering-branch sort, via the real rank function:
    // cards first (capRank), then other kinded by centre distance.
    const kept = [...groups]
      .sort((a, b) => {
        const ap = a.places[0]!;
        const bp = b.places[0]!;
        return compareCapOrder(capRank(ap, kindForPlace(ap)), capRank(bp, kindForPlace(bp)), a.position, b.position, centre);
      })
      .slice(0, 120);
    const keptIds = new Set(kept.flatMap((g) => g.places.map((p) => p.id)));
    for (const name of ['Anthony Ross', 'John Morgan', 'Noah Marcus', 'Angel', 'Jesenia', 'iFred']) {
      const pin = kinded.find((p) => p.title.startsWith(name));
      expect(pin, name).toBeDefined();
      expect(keptIds.has(pin!.id), name).toBe(true);
    }
    // And the old order provably dropped them: with a catalogue-order
    // tiebreak the same three sit past the slice.
    const oldKept = [...groups]
      .sort((a, b) => {
        const ap = a.places.length === 1 && protectedIds.has(a.places[0]!.id) ? 0 : 1;
        const bp = b.places.length === 1 && protectedIds.has(b.places[0]!.id) ? 0 : 1;
        return ap - bp;
      })
      .slice(0, 120);
    const oldIds = new Set(oldKept.flatMap((g) => g.places.map((p) => p.id)));
    expect(oldIds.has(kinded.find((p) => p.title.startsWith('Anthony Ross'))!.id)).toBe(false);
  });
});
