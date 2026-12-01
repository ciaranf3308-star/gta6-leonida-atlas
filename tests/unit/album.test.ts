import 'fake-indexeddb/auto';
import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { catalogueFromSnapshot } from '../../src/data/catalogue';
import { AtlasDatabase } from '../../src/db/repository';
import {
  buildGameDatabase,
  setProgress,
  type CompletionRecord,
  type GameDatabase,
} from '../../src/domain/game-db';
import type { Place } from '../../src/domain/types';
import type { StorageLike } from '../../src/features/categorise/storage';
import { recordCompletion, recordSale, undoSale } from '../../src/features/completion/record';
import {
  albumArtwork,
  albumSlots,
  isSetComplete,
  rarityFrameClass,
  soldIdsFromStates,
} from '../../src/features/album/album';
import {
  COLLECTION_FILTERS,
  collectionCounts,
  itemMatchesCollectionFilter,
} from '../../src/features/collections/collections';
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

const VICKI = 'card-checklist:delights-dancers:vicki:standard';
// A slot with no published picture anywhere (Flamingos is 0/24): the
// honest-empty case still lives here now that Vicki has bundled art.
const FLAMINGO_NO_ART = 'card-checklist:vice-city-flamingos:angel-cienfuegos:light-blue';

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

function memoryStorage(initial: Record<string, string> = {}): StorageLike {
  const store = new Map(Object.entries(initial));
  return {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => {
      store.set(key, value);
    },
    removeItem: (key) => {
      store.delete(key);
    },
  };
}

describe('Collections — the 480 slots, as one flow over the same log (addendum §3.2, v0.34.0)', () => {
  it('renders all 480 checklist slots across the 18 sets', () => {
    const db = buildGameDatabase({ places });
    expect([...db.sets.values()]).toHaveLength(18);
    const perSet = [...db.sets.values()].reduce((sum, set) => sum + albumSlots(db, set.id).length, 0);
    expect(perSet).toBe(480);
    expect(albumSlots(db, 'delights-dancers')).toHaveLength(18);
    expect(albumSlots(db, 'delights-dancers').map((item) => item.id)).toContain(VICKI);
    // Non-slot game-text variants are never slots and never count.
    expect(albumSlots(db, 'delights-dancers').every((item) => item.checklistSlot)).toBe(true);
  });

  it('counts found/remaining/unpositioned from the completion log; sold stays a join, never a count', () => {
    const db = dbWithCollected(VICKI);
    const counts = collectionCounts(db);
    expect(counts).toEqual({
      all: 2535,
      found: 1,
      remaining: 2534,
      unpositioned: 211,
      slots: 480,
      slotsFound: 1,
      extras: 117,
      other: 1938,
    });
    const sold = soldIdsFromStates([{ itemId: VICKI, soldAt: '2026-11-26T10:00:00.000Z' }]);
    expect(sold.size).toBe(1);
    // An undone sale (soldAt null) is the audit trail, not a sold card.
    expect(soldIdsFromStates([{ itemId: VICKI, soldAt: null }]).size).toBe(0);
    expect(isSetComplete(db, 'delights-dancers')).toBe(false);
    expect(setProgress(db, 'delights-dancers').found).toBe(1);
  });

  it('filters: all / found / remaining / unpositioned', () => {
    const db = dbWithCollected(VICKI);
    const vicki = db.items.get(VICKI)!;
    expect(itemMatchesCollectionFilter(vicki, true, 'found')).toBe(true);
    expect(itemMatchesCollectionFilter(vicki, true, 'remaining')).toBe(false);
    expect(itemMatchesCollectionFilter(vicki, true, 'unpositioned')).toBe(
      vicki.placement !== 'pinned',
    );
    expect(itemMatchesCollectionFilter(vicki, true, 'all')).toBe(true);
    expect(COLLECTION_FILTERS.map((option) => option.id)).toEqual([
      'all',
      'found',
      'remaining',
      'unpositioned',
    ]);
  });

  it('rarity frames map tiers to classes (applied to collected cards only, by the component)', () => {
    const db = buildGameDatabase({ places });
    const byTier = new Map<string, string>();
    for (const item of db.items.values()) {
      if (item.checklistSlot && !byTier.has(item.rarity.tier)) {
        byTier.set(item.rarity.tier, item.id);
      }
    }
    expect(rarityFrameClass(db.items.get(byTier.get('gold')!)!)).toBe('rarity-gold');
    expect(rarityFrameClass(db.items.get(byTier.get('silver')!)!)).toBe('rarity-silver');
    expect(rarityFrameClass(db.items.get(byTier.get('bronze')!)!)).toBe('rarity-bronze');
    expect(rarityFrameClass(db.items.get(byTier.get('standard')!)!)).toBe('rarity-standard');
  });
});

describe('Card artwork — the two hard lines (addendum §3.3)', () => {
  it('an uncollected card NEVER renders artwork — even when a photo URL is handed in', () => {
    const db = buildGameDatabase({ places });
    const vicki = db.items.get(VICKI)!;
    expect(albumArtwork(vicki, false, 'data:image/jpeg;base64,AAAA')).toEqual({
      kind: 'silhouette',
    });
    expect(albumArtwork(vicki, false, null)).toEqual({ kind: 'silhouette' });
  });

  it('a collected card shows the player photo, else the honest empty slot', () => {
    const db = buildGameDatabase({ places });
    const vicki = db.items.get(VICKI)!;
    expect(albumArtwork(vicki, true, 'data:image/jpeg;base64,AAAA')).toEqual({
      kind: 'photo',
      url: 'data:image/jpeg;base64,AAAA',
    });
    // A slot with no published picture anywhere still gets the honest
    // empty slot — and no fake face is ever generated for it.
    const angel = db.items.get(FLAMINGO_NO_ART)!;
    expect(albumArtwork(angel, true, null)).toEqual({ kind: 'empty' });
  });

  it('a collected card with bundled art shows it (front + back) — never uncollected', () => {
    const db = buildGameDatabase({ places });
    const vicki = db.items.get(VICKI)!;
    // Uncollected stays silhouette even though the slot HAS bundled art.
    expect(albumArtwork(vicki, false, null)).toEqual({ kind: 'silhouette' });
    const art = albumArtwork(vicki, true, null);
    expect(art.kind).toBe('bundled');
    if (art.kind !== 'bundled') return;
    expect(art.url).toContain('assets/cards/delights-dancers/');
    expect(art.url).toContain('vicki--standard-front.webp');
    expect(art.backUrl).toContain('vicki--standard-back.webp');
    expect(art.backOnly).toBe(false);
    expect(art.sourceTitle).toBe('GTADB');
    expect(art.sourceUrl).toContain('gtadb.net');
    // The player's own photo still wins over bundled art.
    expect(albumArtwork(vicki, true, 'data:image/jpeg;base64,AAAA')).toEqual({
      kind: 'photo',
      url: 'data:image/jpeg;base64,AAAA',
    });
  });

  it('a back-only slot shows the back, labelled as the back', () => {
    const db = buildGameDatabase({ places });
    const dravy = db.items.get('card-checklist:los-santos-pounders:dravy-mease:deep-red')!;
    const art = albumArtwork(dravy, true, null);
    expect(art.kind).toBe('bundled');
    if (art.kind !== 'bundled') return;
    expect(art.backOnly).toBe(true);
    expect(art.url).toContain('dravy-mease--deep-red-back.webp');
    expect(art.backUrl).toBeNull();
  });

  it('renders all 2,535 card rows with uncollected concealed: silhouettes, no card <img> — vehicles excepted', () => {
    const db = buildGameDatabase({ places });
    const html = renderToStaticMarkup(createElement(Collections, { db }));
    expect(html).toContain('18 sets · 480 cards · 0 found');
    expect(html).toContain('Vicki');
    // One thumb per row — 480 slots + 117 extras + 1,938 other — and
    // no artwork element at all while nothing is collected (no fake
    // faces, no photos).
    expect(html.match(/class="collections-thumb"/g)?.length ?? 0).toBe(2535);
    expect(html).toContain('collections-thumb-silhouette');
    expect(html).not.toContain('collections-thumb-img');
    expect(html).not.toContain('No licensed artwork yet');
    // v0.34.4: the Vehicle Hub is the exception, by decision — a
    // browsable catalogue, not a spoiler set, so its pictures are
    // always visible. The default Cars chip shows all 157 car rows,
    // each with its bundled picture.
    expect(html).toContain('277 vehicles · 0 driven · 0 registered');
    expect(html.match(/class="vehicle-thumb-img"/g)?.length ?? 0).toBe(157);
    // v0.34.0: the card face stands alone — no caption, no source
    // line, no confidence, no confirmation block anywhere in the flow.
    expect(html).not.toContain('Card photo:');
    expect(html).not.toContain('% sure');
    expect(html).not.toContain('Source:');
    expect(html).not.toContain('Match the unplaced cards');
  });

  it('a collected card with no art renders found state and the honest empty slot in its detail — still no <img>', () => {
    const db = dbWithCollected(FLAMINGO_NO_ART);
    const html = renderToStaticMarkup(
      createElement(Collections, {
        db,
        onSelectPlace: () => {},
        initialOpenSetId: 'vice-city-flamingos',
        initialSelectedItemId: FLAMINGO_NO_ART,
      }),
    );
    expect(html).toContain('1 / 24 found');
    expect(html).toContain('Collected ✓');
    expect(html).toContain('No published picture for this card yet');
    expect(html).toContain('Unmark found');
    expect(html).not.toContain('<img');
    const angel = db.items.get(FLAMINGO_NO_ART)!;
    expect(html).toContain(rarityFrameClass(angel));
  });

  it('a collected card with bundled art renders the picture in its detail, with a flip to its back — and no caption', () => {
    const db = dbWithCollected(VICKI);
    const html = renderToStaticMarkup(
      createElement(Collections, {
        db,
        onSelectPlace: () => {},
        initialOpenSetId: 'delights-dancers',
        initialSelectedItemId: VICKI,
      }),
    );
    expect(html).toContain('1 / 18 found');
    expect(html).toContain('<img');
    expect(html).toContain('delights-dancers--vicki--standard-front.webp');
    expect(html).toContain('Show back of card');
    expect(html).toContain('Show on map');
    expect(html).toContain('Unmark found');
    // The picture stands alone: attribution lives in the data file,
    // not on the card.
    expect(html).not.toContain('Card photo:');
    expect(html).not.toContain('GTADB');
    expect(html).not.toContain('% sure');
  });
});

describe('recordSale — collected-first validation, sold never moves a set count (addendum §3.4)', () => {
  let repo: AtlasDatabase;
  let storage: StorageLike;
  beforeEach(() => {
    repo = new AtlasDatabase(`album-sale-test-${crypto.randomUUID()}`);
    storage = memoryStorage();
  });
  afterEach(async () => {
    await repo.delete();
  });
  const deps = () => ({ repository: repo, places, storage });

  it('rejects selling a card that has not been collected', async () => {
    const result = await recordSale({ itemId: VICKI, price: 50 }, deps());
    expect(result.ok).toBe(false);
    expect(result.error).toMatch(/has not been collected/);
    expect(await repo.loadPersonalItemStates()).toHaveLength(0);
  });

  it('records the sale after collecting; the set still counts the card', async () => {
    const collected = await recordCompletion(
      { target: { type: 'item', id: VICKI }, verb: 'collected' },
      deps(),
    );
    expect(collected.ok).toBe(true);
    expect(setProgress(collected.db!, 'delights-dancers').found).toBe(1);
    const sold = await recordSale({ itemId: VICKI, price: 50 }, deps());
    expect(sold.ok).toBe(true);
    expect(sold.state?.soldAt).toBeTruthy();
    expect(sold.state?.soldPrice).toBe(50);
    // The completion log is untouched by the sale — no record added.
    const { records } = await repo.loadCompletion();
    expect(records.filter((record) => record.target.id === VICKI)).toHaveLength(1);
    // The set still counts the card.
    const after = await recordCompletion(
      { target: { type: 'item', id: VICKI }, verb: 'collected' },
      deps(),
    );
    expect(setProgress(after.db!, 'delights-dancers').found).toBe(1);
    // Undo keeps the row with soldAt null — the audit trail.
    const undone = await undoSale(VICKI, deps());
    expect(undone.ok).toBe(true);
    expect(undone.state?.soldAt).toBeNull();
    const states = await repo.loadPersonalItemStates();
    expect(states).toHaveLength(1);
    expect(soldIdsFromStates(states).size).toBe(0);
  });
});
