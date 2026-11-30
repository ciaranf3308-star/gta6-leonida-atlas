/**
 * v0.33.9 — the left filter drawer: one toggle per distinct kind.
 *
 * Pins the taxonomy (42 kinds, sections cover all exactly once,
 * labels + search), the kind→layer mapping, the store's atomic
 * kind toggle, and the kind filter in the spoiler-visibility rule
 * (null = off, layer behaviour unchanged). The drawer render itself
 * is pinned too: all 42 kind rows, the search box, All on/off and
 * the kill switch — with no per-set "Trading cards" rows (sets live
 * in Collections, driven from there).
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import type { Place } from '../../src/domain/types';
import { DEFAULT_LAYERS } from '../../src/features/map/layers';
import {
  activeFilterCount,
  ALL_KIND_IDS,
  isKindId,
  isKindOn,
  KIND_LABELS,
  KIND_SECTIONS,
  KIND_STYLES,
  kindCounts,
  kindLayerIds,
  kindMatchesQuery,
  type KindId,
} from '../../src/features/map/kinds';
import { kindForPlace } from '../../src/features/map/place-icons';
import { isPlaceVisible, visiblePlaces } from '../../src/features/spoiler/visibility';
import MapFilterSheet, { kindMatchesQuery as drawerMatchesQuery } from '../../src/features/map/MapFilterSheet';
import { useMapStore } from '../../src/stores/atlas';
import {
  loadSavedMapView,
  mapViewFromState,
  type SavedMapView,
} from '../../src/features/map/view-persistence';
import { DEFAULT_FILTERS } from '../../src/stores/atlas';

const place = (
  id: string,
  layerId: string,
  tags: string[] = [],
): Place => ({
  id,
  title: id,
  description: '',
  category: 'exploration',
  position: { x: 0, y: 0 },
  layerId,
  tags,
  region: '',
  source: { title: 'Test', url: '' },
  evidence: 'approximate',
});

const layersOn = (...ids: string[]) =>
  DEFAULT_LAYERS.map((layer) => ({ ...layer, visible: ids.includes(layer.id) }));

describe('kind taxonomy (v0.33.9)', () => {
  it('has exactly 42 kinds', () => {
    expect(ALL_KIND_IDS).toHaveLength(42);
    expect(new Set(ALL_KIND_IDS).size).toBe(42);
  });
  it('sections cover every kind exactly once', () => {
    const covered = KIND_SECTIONS.flatMap((section) => section.kinds);
    expect(covered).toHaveLength(42);
    expect(new Set(covered).size).toBe(42);
    expect([...covered].sort()).toEqual([...ALL_KIND_IDS].sort());
  });
  it('every kind has a label, a colour and a glyph — no shared glyph or colour', () => {
    const glyphs = new Set<string>();
    const colours = new Set<string>();
    for (const kind of ALL_KIND_IDS) {
      expect(KIND_LABELS[kind].length).toBeGreaterThan(0);
      expect(KIND_STYLES[kind].color).toMatch(/^#[0-9A-Fa-f]{6}$/);
      expect(KIND_STYLES[kind].icon.length).toBeGreaterThan(0);
      expect(glyphs.has(KIND_STYLES[kind].icon)).toBe(false);
      expect(colours.has(KIND_STYLES[kind].color)).toBe(false);
      glyphs.add(KIND_STYLES[kind].icon);
      colours.add(KIND_STYLES[kind].color);
    }
  });
  it('isKindId accepts the 42 and rejects anything else', () => {
    for (const kind of ALL_KIND_IDS) expect(isKindId(kind)).toBe(true);
    expect(isKindId('cards:delights')).toBe(false);
    expect(isKindId('')).toBe(false);
  });
});

describe('kind -> layer mapping', () => {
  it('hoops is the loot-collectibles layer alone', () => {
    expect(kindLayerIds('hoops', DEFAULT_LAYERS)).toEqual(['loot-collectibles']);
  });
  it('cards turns on every set layer plus loot-collectibles', () => {
    const ids = kindLayerIds('cards', DEFAULT_LAYERS);
    expect(ids).toContain('loot-collectibles');
    expect(ids.filter((id) => id.startsWith('cards:'))).toHaveLength(18);
  });
  it('shop kinds ride their shop layer plus lootable', () => {
    expect(kindLayerIds('clothes', DEFAULT_LAYERS)).toEqual(['shops-style', 'lootable']);
    expect(kindLayerIds('restaurant', DEFAULT_LAYERS)).toEqual(['shops-food', 'lootable']);
    expect(kindLayerIds('gas-station', DEFAULT_LAYERS)).toEqual(['shops-vehicles', 'lootable']);
    expect(kindLayerIds('pawn-shop', DEFAULT_LAYERS)).toEqual(['shops-pawn', 'lootable']);
    expect(kindLayerIds('arcade', DEFAULT_LAYERS)).toEqual(['activities-arcade', 'lootable']);
  });
  it('single-kind layers map 1:1', () => {
    expect(kindLayerIds('breakable', DEFAULT_LAYERS)).toEqual(['breakable']);
    expect(kindLayerIds('gyms', DEFAULT_LAYERS)).toEqual(['gyms']);
    expect(kindLayerIds('equipment', DEFAULT_LAYERS)).toEqual(['equipment']);
    expect(kindLayerIds('weapons', DEFAULT_LAYERS)).toEqual(['shops-weapons']);
  });
  it('kindForPlace resolves the fbrito kinds, shop kinds and cards', () => {
    expect(kindForPlace(place('h', 'loot-collectibles', ['hoop']))).toBe('hoops');
    expect(kindForPlace(place('v', 'loot-collectibles', ['vehicle']))).toBe('vehicles');
    expect(kindForPlace(place('f', 'loot-collectibles', ['flamingo']))).toBe('flamingos');
    expect(kindForPlace(place('c', 'cards:delights', []))).toBe('cards');
    expect(kindForPlace(place('s', 'shops-style', ['shoe-shop']))).toBe('shoe-shop');
    expect(kindForPlace(place('s', 'shops-food', ['#bar']))).toBe('bar');
    expect(kindForPlace(place('u', 'loot-collectibles', ['retail']))).toBeNull();
    expect(kindForPlace(place('m', 'my-markers', ['hoop']))).toBeNull();
  });
  it('kindCounts counts pins per kind over a place list', () => {
    const counts = kindCounts([
      place('h1', 'loot-collectibles', ['hoop']),
      place('h2', 'loot-collectibles', ['hoop']),
      place('v1', 'loot-collectibles', ['vehicle']),
      place('c1', 'cards:delights', []),
      place('x', 'interiors', []),
    ]);
    expect(counts.get('hoops')).toBe(2);
    expect(counts.get('vehicles')).toBe(1);
    expect(counts.get('cards')).toBe(1);
    expect(counts.has('flamingos')).toBe(false);
  });
});

describe('isKindOn + activeFilterCount', () => {
  it('reads the filter when active, the layers when not', () => {
    const layers = layersOn('loot-collectibles');
    expect(isKindOn('hoops', layers, null)).toBe(true);
    expect(isKindOn('magazines', layers, null)).toBe(true);
    expect(isKindOn('clothes', layers, null)).toBe(false);
    expect(isKindOn('hoops', layers, ['magazines'] as KindId[])).toBe(false);
    expect(isKindOn('magazines', layers, ['magazines'] as KindId[])).toBe(true);
  });
  it('a half-on kind reads off — tapping it turns the whole kind on', () => {
    const layers = layersOn('cards:delights');
    expect(isKindOn('cards', layers, null)).toBe(false);
  });
  it('the badge counts kinds + unkinded layers, never my-markers', () => {
    // No kind filter: the badge counts the layers that are on (2).
    // With a kind filter it counts the enabled kinds + the unkinded
    // layers that are on (1 kind + interiors = 2).
    expect(activeFilterCount(layersOn('loot-collectibles', 'interiors'), null)).toBe(2);
    expect(
      activeFilterCount(layersOn('loot-collectibles', 'interiors'), ['hoops'] as KindId[]),
    ).toBe(2);
    expect(activeFilterCount(layersOn('my-markers'), null)).toBe(0);
  });
});

describe('drawer search', () => {
  it('matches labels, ids and aliases', () => {
    expect(kindMatchesQuery('shoe-shop', 'shoe')).toBe(true);
    expect(kindMatchesQuery('hoops', 'net')).toBe(true);
    expect(kindMatchesQuery('vehicles', 'cars')).toBe(true);
    expect(kindMatchesQuery('pawn-shop', 'jewelry')).toBe(true);
    expect(kindMatchesQuery('hoops', 'shoe')).toBe(false);
    expect(kindMatchesQuery('hoops', '')).toBe(true);
    expect(kindMatchesQuery('hoops', 'basket hoop')).toBe(true);
  });
  it('the drawer export matches the same rule', () => {
    expect(drawerMatchesQuery('hoops', 'net')).toBe(true);
  });
});

describe('kind filter in the visibility rule', () => {
  const layers = layersOn('loot-collectibles', 'shops-style', 'interiors', 'lootable');
  const hoop = place('h', 'loot-collectibles', ['hoop']);
  const box = place('b', 'loot-collectibles', ['loot-box']);
  const shirt = place('s', 'shops-style', ['clothes']);
  const interior = place('i', 'interiors', []);
  const retail = place('r', 'lootable', ['retail']);

  it('null filter = layer behaviour, unchanged', () => {
    expect(isPlaceVisible(hoop, layers)).toBe(true);
    expect(isPlaceVisible(box, layers)).toBe(true);
    expect(isPlaceVisible(retail, layers)).toBe(true);
    expect(isPlaceVisible(place('off', 'gyms', []), layers)).toBe(false);
  });
  it('a hoops filter shows hoops only inside kind-managed layers', () => {
    const kinds = new Set<KindId>(['hoops']);
    expect(isPlaceVisible(hoop, layers, new Set(), kinds)).toBe(true);
    expect(isPlaceVisible(box, layers, new Set(), kinds)).toBe(false);
    expect(isPlaceVisible(shirt, layers, new Set(), kinds)).toBe(false);
    // An unkinded place in a kind-managed layer is hidden too.
    expect(isPlaceVisible(retail, layers, new Set(), kinds)).toBe(false);
  });
  it('unkinded layers ignore the filter', () => {
    const kinds = new Set<KindId>(['hoops']);
    expect(isPlaceVisible(interior, layers, new Set(), kinds)).toBe(true);
  });
  it('reveals and my-markers bypass the filter', () => {
    const kinds = new Set<KindId>(['hoops']);
    expect(isPlaceVisible(box, layers, new Set(['b']), kinds)).toBe(true);
    expect(isPlaceVisible(place('m', 'my-markers', []), layers, new Set(), kinds)).toBe(true);
  });
  it('visiblePlaces narrows a mixed list to the enabled kinds', () => {
    const kinds = new Set<KindId>(['hoops']);
    const ids = visiblePlaces(
      [hoop, box, shirt, interior, retail],
      layers,
      new Set(),
      kinds,
    ).map((p) => p.id);
    expect(ids).toEqual(['h', 'i']);
  });
});

describe('store kind toggles (atomic)', () => {
  it('turning hoops on turns its layer on and sets the filter', () => {
    useMapStore.setState({ layers: DEFAULT_LAYERS, visibleKinds: null });
    useMapStore.getState().setKindVisible('hoops', true);
    const s = useMapStore.getState();
    expect(s.visibleKinds).toEqual(['hoops']);
    expect(s.layers.find((l) => l.id === 'loot-collectibles')?.visible).toBe(true);
    expect(s.layers.find((l) => l.id === 'shops-style')?.visible).toBe(false);
  });
  it('turning the last kind off clears the filter and its layers', () => {
    useMapStore.setState({ layers: DEFAULT_LAYERS, visibleKinds: null });
    const store = useMapStore.getState();
    store.setKindVisible('hoops', true);
    store.setKindVisible('clothes', true);
    store.setKindVisible('hoops', false);
    const s = useMapStore.getState();
    expect(s.visibleKinds).toEqual(['clothes']);
    expect(s.layers.find((l) => l.id === 'loot-collectibles')?.visible).toBe(false);
    expect(s.layers.find((l) => l.id === 'shops-style')?.visible).toBe(true);
    expect(s.layers.find((l) => l.id === 'lootable')?.visible).toBe(true);
  });
  it('toggling off from All-on leaves the other 41 kinds showing', () => {
    useMapStore.setState({ layers: DEFAULT_LAYERS, visibleKinds: null });
    const store = useMapStore.getState();
    store.setAllKinds(true);
    expect(store.visibleKinds).toBeNull();
    store.setKindVisible('hoops', false);
    const s = useMapStore.getState();
    expect(s.visibleKinds).toHaveLength(41);
    expect(s.visibleKinds).not.toContain('hoops');
    // loot-collectibles stays on: the other 16 kinds in it still need it.
    expect(s.layers.find((l) => l.id === 'loot-collectibles')?.visible).toBe(true);
  });
  it('setAllKinds(false) turns every public layer off and clears the filter', () => {
    useMapStore.setState({ layers: DEFAULT_LAYERS, visibleKinds: null });
    const store = useMapStore.getState();
    store.setAllKinds(true);
    store.setKindVisible('hoops', false);
    store.setAllKinds(false);
    const s = useMapStore.getState();
    expect(s.visibleKinds).toBeNull();
    expect(s.layers.filter((l) => l.visible && l.id !== 'my-markers')).toHaveLength(0);
  });
  it('plain setLayers clears the filter; keepKindFilter preserves it', () => {
    useMapStore.setState({ layers: DEFAULT_LAYERS, visibleKinds: null });
    const store = useMapStore.getState();
    store.setKindVisible('hoops', true);
    expect(useMapStore.getState().visibleKinds).toEqual(['hoops']);
    store.setLayers(useMapStore.getState().layers);
    expect(useMapStore.getState().visibleKinds).toBeNull();
    // Back to a clean all-off state: toggling hoops on materialises a
    // one-kind filter (nothing else is on to inherit).
    useMapStore.setState({ layers: DEFAULT_LAYERS, visibleKinds: null });
    store.setKindVisible('hoops', true);
    store.setLayers(useMapStore.getState().layers, { keepKindFilter: true });
    expect(useMapStore.getState().visibleKinds).toEqual(['hoops']);
    useMapStore.setState({ layers: DEFAULT_LAYERS, visibleKinds: null });
  });
});

describe('kind filter persistence', () => {
  it('mapViewFromState records the kind ids', () => {
    const saved = mapViewFromState(['loot-collectibles'], DEFAULT_FILTERS, ['hoops']);
    expect(saved.visibleKindIds).toEqual(['hoops']);
  });
  it('loadSavedMapView validates kind ids and tolerates a missing field', () => {
    const storage = {
      getItem: () =>
        JSON.stringify({
          visibleLayerIds: ['loot-collectibles'],
          visibleKindIds: ['hoops', 'not-a-kind', 'cards'],
          countyId: null,
          area: null,
          hideFound: false,
          remainingOnly: false,
          favoritesOnly: false,
          evidence: 'all',
          category: 'all',
          enterableOnly: false,
          lootableOnly: false,
          interiorHouseOnly: false,
          venueType: 'all',
        } as SavedMapView),
      setItem: () => {},
    };
    expect(loadSavedMapView(storage)?.visibleKindIds).toEqual(['hoops', 'cards']);
    const bare = {
      getItem: () =>
        JSON.stringify({ visibleLayerIds: [], countyId: null }),
      setItem: () => {},
    };
    expect(loadSavedMapView(bare)?.visibleKindIds).toBeNull();
  });
});

describe('filter drawer render', () => {
  it('lists all 42 kinds, the search, All on/off and the kill switch', () => {
    useMapStore.setState({ layers: DEFAULT_LAYERS, visibleKinds: null });
    const counts = new Map<KindId, number>([
      ['hoops', 100],
      ['vehicles', 439],
      ['clothes', 75],
      ['shoe-shop', 17],
    ]);
    const html = renderToStaticMarkup(
      createElement(MapFilterSheet, {
        progress: [],
        kindCounts: counts,
        onClose: () => {},
      }),
    );
    expect(html).toContain('Map filters');
    for (const kind of ALL_KIND_IDS) {
      // renderToStaticMarkup escapes apostrophes ("Pay 'n' Spray" ->
      // "Pay &#x27;n&#x27; Spray").
      expect(html).toContain(KIND_LABELS[kind].replace(/'/g, '&#x27;'));
    }
    expect(html).toContain('Find a kind');
    expect(html).toContain('All on');
    expect(html).toContain('All off');
    expect(html).toContain('Turn everything off');
    expect(html).toContain('Narrow it down');
    expect(html).toContain('Hide completed');
    expect(html).toContain('100');
    expect(html).toContain('439');
    // One Cards kind row — never eighteen per-set "Trading cards" rows.
    expect(html).not.toContain('Trading cards');
    expect(html).not.toContain('Delights');
  });
  it('a zero-count kind renders disabled', () => {
    useMapStore.setState({ layers: DEFAULT_LAYERS, visibleKinds: null });
    const counts = new Map<KindId, number>([['hoops', 0]]);
    const html = renderToStaticMarkup(
      createElement(MapFilterSheet, {
        progress: [],
        kindCounts: counts,
        onClose: () => {},
      }),
    );
    expect(html).toContain('Basketball hoops');
    expect(html).toContain('disabled');
  });
});
