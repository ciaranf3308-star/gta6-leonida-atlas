import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { catalogueFromSnapshot } from '../../src/data/catalogue';
import {
  buildGameDatabase,
  type CompletionRecord,
  type GameDatabase,
} from '../../src/domain/game-db';
import { AreaPage } from '../../src/features/map/AreaPage';
import { grabbableInArea } from '../../src/features/map/grabbable';

const snapshot = JSON.parse(
  readFileSync(
    new URL(
      '../../public/assets/street-leonida/maps/gtadb-landmarks-2e9e194.json',
      import.meta.url,
    ),
    'utf8',
  ),
);
const places = catalogueFromSnapshot(snapshot);

function buildDb(records: CompletionRecord[] = []): GameDatabase {
  return buildGameDatabase({ places, records });
}

function allPlaceIds(): ReadonlySet<string> {
  return new Set(places.map((place) => place.id));
}

function allLayerIds(): ReadonlySet<string> {
  return new Set(places.map((place) => place.layerId));
}

describe('Lane D — area grab list (v0.33, step 6)', () => {
  it('Port Gellhorn lists everything grabbable: 21 rows, pinned + likely-area', () => {
    const db = buildDb();
    const rows = grabbableInArea(db, 'area:port-gellhorn', allPlaceIds(), allLayerIds());
    expect(rows).toHaveLength(21);
    expect(rows.filter((row) => !row.likelyArea)).toHaveLength(17);
    expect(rows.filter((row) => row.likelyArea)).toHaveLength(4);
    const harley = rows.find((row) => row.item.name === 'Harley')!;
    expect(harley.placeId).toBe('L629');
    expect(harley.likelyArea).toBe(false);
    expect(harley.typeLabel).toBe('Delights Dancers');
    expect(harley.tier).toBe('standard');
    expect(harley.kind).toBe('card');
    expect(harley.icon).toBe('gem');
    expect(harley.color).toBe('#6FB7E8');
    expect(harley.found).toBe(false);
    // Likely-area rows carry no pin and a hint, never a centre target.
    const likely = rows.find((row) => row.likelyArea)!;
    expect(likely.placeId).toBeNull();
    expect(likely.hint).not.toBeNull();
  });

  it('cards sort before loot, grouped by set then name', () => {
    const db = buildDb();
    const rows = grabbableInArea(db, 'area:port-gellhorn', allPlaceIds(), allLayerIds());
    expect(rows.slice(0, 2).map((row) => row.item.name)).toEqual(['Harley', 'Jason']);
    const last = rows.at(-1)!;
    expect(last.kind).toBe('loot');
    expect(last.typeLabel).toBe('Watch');
    expect(last.tier).toBeNull();
    const kinds = rows.map((row) => row.kind);
    expect(kinds.indexOf('loot')).toBeGreaterThan(kinds.lastIndexOf('card'));
  });

  it('a county tap opens the whole county list — Port Gellhorn inside Kelly', () => {
    const db = buildDb();
    const county = grabbableInArea(db, 'county:kelly', allPlaceIds(), allLayerIds());
    expect(county).toHaveLength(67);
    expect(county.filter((row) => !row.likelyArea)).toHaveLength(54);
    expect(county.filter((row) => row.likelyArea)).toHaveLength(13);
    const district = grabbableInArea(db, 'area:port-gellhorn', allPlaceIds(), allLayerIds());
    const countyIds = new Set(county.map((row) => row.item.id));
    for (const row of district) expect(countyIds.has(row.item.id)).toBe(true);
    expect(county.length).toBeGreaterThan(district.length);
  });

  it('an unmapped slot is a likely-area row with its gap reason, never a pin', () => {
    const db = buildDb();
    const jude = [...db.items.values()].find(
      (item) => item.id === 'card-checklist:vice-city-flamingos:jude-flores:standard',
    )!;
    expect(jude.placement).not.toBe('pinned');
    const rows = grabbableInArea(db, jude.areaId!, allPlaceIds(), allLayerIds());
    const row = rows.find((candidate) => candidate.item.id === jude.id)!;
    expect(row.likelyArea).toBe(true);
    expect(row.placeId).toBeNull();
    expect(row.gapReason?.status).toBe('gap');
    expect(row.gapReason?.reason).toBe(
      'On the community map — no open dataset gives a position',
    );
    expect(row.hint).toBe('Key Lento');
  });

  it('the list follows the active filter: places feed gates pins, layers gate likely-area rows', () => {
    const db = buildDb();
    // No visible places: pinned rows drop, likely-area rows stay.
    const noPlaces = grabbableInArea(db, 'area:port-gellhorn', new Set(), allLayerIds());
    expect(noPlaces).toHaveLength(4);
    expect(noPlaces.every((row) => row.likelyArea)).toBe(true);
    // Flamingos layer off: the likely-area Flamingos rows drop.
    const jude = [...db.items.values()].find(
      (item) => item.id === 'card-checklist:vice-city-flamingos:jude-flores:standard',
    )!;
    const layersOff = new Set([...allLayerIds()].filter((id) => id !== 'cards:vice-city-flamingos'));
    const rows = grabbableInArea(db, jude.areaId!, allPlaceIds(), layersOff);
    expect(rows.some((row) => row.item.id === jude.id)).toBe(false);
    // No layers at all: no likely-area rows anywhere in the area.
    const noLayers = grabbableInArea(db, jude.areaId!, new Set(), new Set());
    expect(noLayers).toHaveLength(0);
  });

  it('a found card shows its tick in the list', () => {
    const db = buildDb([
      {
        id: 'rec:test:harley',
        target: { type: 'item', id: 'card-checklist:delights-dancers:harley:standard' },
        verb: 'collected',
        count: 1,
        at: '2026-11-28T00:00:00.000Z',
        source: 'user',
      },
    ]);
    const rows = grabbableInArea(db, 'area:port-gellhorn', allPlaceIds(), allLayerIds());
    const harley = rows.find((row) => row.item.name === 'Harley')!;
    expect(harley.found).toBe(true);
    const jason = rows.find((row) => row.item.name === 'Jason')!;
    expect(jason.found).toBe(false);
  });

  it('the area page renders the grab list with rows, tiers and the remaining toggle', () => {
    const db = buildDb();
    const node = db.areas.get('area:port-gellhorn')!;
    const page = renderToStaticMarkup(
      createElement(AreaPage, {
        node,
        nodes: db.areas,
        db,
        visiblePlaceIds: allPlaceIds(),
        visibleLayerIds: allLayerIds(),
        onSelectArea: () => {},
        onSelectPlace: () => {},
        onClose: () => {},
      }),
    );
    expect(page).toContain('Grabbable in Port Gellhorn (21)');
    expect(page).toContain('Harley');
    expect(page).toContain('Delights Dancers (standard)');
    expect(page).toContain('likely area');
    expect(page).toContain('Remaining only');
  });
});
