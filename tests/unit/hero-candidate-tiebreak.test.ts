import { describe, expect, it } from 'vitest';
import { selectHeroPlaces } from '../../src/features/map/spatial';
import type { Place } from '../../src/domain/types';

function fakePlace(id: string, x: number, y: number, tags: string[] = []): Place {
  return {
    id,
    title: id,
    description: '',
    category: 'collectibles',
    position: { x, y },
    layerId: 'loot-collectibles',
    tags,
    region: '',
    source: { title: '', url: '' },
    evidence: 'approximate',
  };
}

describe('v0.33.4 hero tiebreak — a verified-position pin takes a cell over a candidate pin', () => {
  it('a host-pinned card arriving later displaces a candidate that claimed the cell', () => {
    // Same 2200-cell, candidate first in input order (the spatial
    // query order that handed Jason's cell to a candidate vehicle).
    const places: Place[] = [
      fakePlace('collectible:fbrito-vehicle-spawn-005', -6483, 2880, [
        'collectible',
        'vehicle',
        'fbrito-import',
      ]),
      fakePlace('card:jason', -6373, 3577, ['collectible', 'trading-card', 'delights-dancers']),
    ];
    const hero = selectHeroPlaces(places, 24);
    expect(hero.map((p) => p.id)).toEqual(['card:jason']);
  });

  it('a candidate never displaces a verified pick, and the first verified pick holds the cell', () => {
    const places: Place[] = [
      fakePlace('card:jason', -6373, 3577, ['collectible', 'trading-card', 'delights-dancers']),
      fakePlace('collectible:fbrito-vehicle-spawn-005', -6483, 2880, [
        'collectible',
        'vehicle',
        'fbrito-import',
      ]),
      fakePlace('card:vicki', -5355, 3462, ['collectible', 'trading-card', 'delights-dancers']),
    ];
    const hero = selectHeroPlaces(places, 24);
    expect(hero.map((p) => p.id)).toEqual(['card:jason']);
  });

  it('gtatown-api pins count as candidates too', () => {
    const places: Place[] = [
      fakePlace('collectible:gtatown-waink-sculpture-chariot-to-valhalla', -4754, 7162, [
        'collectible',
        'waink',
        'gtatown-api',
      ]),
      fakePlace('L123', -4700, 7100, []),
    ];
    const hero = selectHeroPlaces(places, 24);
    expect(hero.map((p) => p.id)).toEqual(['L123']);
  });

  it('new cells still stop at maxHero, but a verified pin past the cap can still displace a candidate', () => {
    // Bounds are west -16000, east 4000, south -8000, north 12000:
    // all four pins must sit inside them. maxHero 2 fills two cells
    // (a, b); c's cell is skipped — but the verified pin in a's cell
    // still displaces a even though it arrives after the cap is hit.
    const places: Place[] = [
      fakePlace('collectible:fbrito-a', -14000, 0, ['collectible', 'fbrito-import']),
      fakePlace('collectible:fbrito-b', -10000, 0, ['collectible', 'fbrito-import']),
      fakePlace('collectible:fbrito-c', -6000, 0, ['collectible', 'fbrito-import']),
      fakePlace('card:verified-in-first-cell', -13900, 100, ['collectible', 'trading-card']),
    ];
    const hero = selectHeroPlaces(places, 2);
    expect(hero.map((p) => p.id)).toEqual([
      'card:verified-in-first-cell',
      'collectible:fbrito-b',
    ]);
  });

  it('exempt picks are never displaced', () => {
    const places: Place[] = [
      fakePlace('collectible:fbrito-a', 0, 0, ['collectible', 'fbrito-import']),
      fakePlace('card:verified', 100, 100, ['collectible', 'trading-card']),
    ];
    const hero = selectHeroPlaces(places, 24, new Set(), new Set(['collectible:fbrito-a']));
    expect(hero.map((p) => p.id)).toContain('collectible:fbrito-a');
  });
});
