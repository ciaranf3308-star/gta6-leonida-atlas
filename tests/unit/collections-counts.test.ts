import 'fake-indexeddb/auto';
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
import type { Place } from '../../src/domain/types';
import { collectionCounts } from '../../src/features/collections/collections';
import { Collections } from '../../src/features/collections/Collections';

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

describe('Collections header vs filter row — the row accounting (v0.32 gang-op follow-up, v0.34.0: one flow)', () => {
  it('counts every row: 2,535 = 480 slots + 117 extras + 1,938 other collectibles', () => {
    const db = buildGameDatabase({ places });
    const counts = collectionCounts(db);
    expect(counts).toEqual({
      all: 2535, // 614 + 1,921 fbrito collectible pins (29 Nov 2026 import)
      found: 0,
      remaining: 2535, // 614 + 1,921
      unpositioned: 211,
      slots: 480,
      slotsFound: 0,
      extras: 117,
      other: 1938, // 17 + 1,921 fbrito collectible pins
    });
    expect(counts.slots + counts.extras + counts.other).toBe(counts.all);
    // The 1,938 other items: the 17 the demo lane could not place —
    // loot/other items with no set (10 meditations, 5 magazines,
    // 1 watch, 1 WAiNK scan) — + 1,921 fbrito collectible pins
    // (29 Nov 2026 import): 127 magazines, 36 watches, 1 meditation,
    // 1,757 filed under kind 'other'.
    const items = [...db.items.values()];
    const otherByKind = new Map<string, number>();
    for (const item of items) {
      if (item.checklistSlot || item.kind === 'trading-card') continue;
      otherByKind.set(item.kind, (otherByKind.get(item.kind) ?? 0) + 1);
    }
    expect(Object.fromEntries(otherByKind)).toEqual({
      meditation: 11, // 10 + 1 fbrito meditation pin
      magazine: 132, // 5 + 127 fbrito magazine pins
      watch: 37, // 1 + 36 fbrito watch pins
      'waink-scan': 1,
      other: 1757, // fbrito collectible pins with no narrower kind
    });
    // The 117 extras split 62 filed under a set + 55 with no set.
    expect(
      items.filter((i) => !i.checklistSlot && i.kind === 'trading-card' && i.setId !== null)
        .length,
    ).toBe(62);
    expect(
      items.filter((i) => !i.checklistSlot && i.kind === 'trading-card' && i.setId === null)
        .length,
    ).toBe(55);
    // Pinned rows: 386 card slots (40 host + 346 fbrito) + all 1,938
    // other items = 2,324; the rest are unpositioned.
    expect(items.filter((i) => i.placement === 'pinned').length).toBe(2324);
    expect(counts.unpositioned).toBe(2535 - 2324);
  });

  it('found / remaining move together when a card is collected', () => {
    const slot = [...buildGameDatabase({ places }).items.values()].find(
      (i) => i.checklistSlot,
    )!;
    const db = dbWithCollected(slot.id);
    const counts = collectionCounts(db);
    expect(counts.found).toBe(1);
    expect(counts.slotsFound).toBe(1);
    expect(counts.remaining).toBe(2534); // 2,535 - 1 collected
    expect(counts.all).toBe(2535);
  });

  it('a collected non-card row moves Found but never the card headline', () => {
    // The v3 seed's migrated meditation: a fresh restore reads "1 found"
    // in the header with zero cards collected. The headline counts
    // slots only; the Found filter still counts the row.
    const meditation = [...buildGameDatabase({ places }).items.values()].find(
      (i) => i.kind === 'meditation' && !i.checklistSlot,
    )!;
    const db = dbWithCollected(meditation.id);
    const counts = collectionCounts(db);
    expect(counts.found).toBe(1);
    expect(counts.slotsFound).toBe(0);
    const html = renderToStaticMarkup(createElement(Collections, { db }));
    expect(html).toContain('18 sets · 480 cards · 0 found');
    expect(html).toContain('Found · 1');
  });

  it('renders the header and the filter row from the same counts', () => {
    const db = buildGameDatabase({ places });
    const html = renderToStaticMarkup(createElement(Collections, { db }));
    expect(html).toContain('18 sets · 480 cards · 0 found');
    expect(html).toContain('All · 2535');
    expect(html).toContain('Found · 0');
    expect(html).toContain('Remaining · 2535');
    expect(html).toContain('Unpositioned · 211');
    // The set-less extras read as what they are, not a raw kind id.
    expect(html).toContain('Extra game-text tiers');
    expect(html).not.toContain('>trading-card ·');
    // v0.34.0: no confirmation block, no footnote anywhere in the flow.
    expect(html).not.toContain('Match the unplaced cards');
    expect(html).not.toContain('waiting for review');
    expect(html).not.toContain('% sure');
    expect(html).not.toContain('Source:');
  });

  it('returns zeros with no database', () => {
    expect(collectionCounts(null)).toEqual({
      all: 0,
      found: 0,
      remaining: 0,
      unpositioned: 0,
      slots: 0,
      slotsFound: 0,
      extras: 0,
      other: 0,
    });
  });
});
