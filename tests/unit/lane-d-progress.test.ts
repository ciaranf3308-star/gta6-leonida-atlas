import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { catalogueFromSnapshot } from '../../src/data/catalogue';
import { COMPLETION_THRESHOLDS } from '../../src/data/completion';
import {
  albumCounts,
  albumSlots,
  isSetComplete,
  slotMatchesFilter,
} from '../../src/features/album/album';
import { Album } from '../../src/features/album/Album';
import { Journal, journalCounts } from '../../src/features/completion/Journal';
import {
  buildGameDatabase,
  categoryProgress,
  completedSetCount,
  overallProgress,
  setFoundLabel,
  setProgress,
  type CompletionRecord,
  type GameDatabase,
} from '../../src/domain/game-db';
import type { UserData } from '../../src/domain/types';

const snapshot = JSON.parse(
  readFileSync(
    new URL(
      '../../public/assets/street-leonida/maps/gtadb-landmarks-2e9e194.json',
      import.meta.url,
    ),
    'utf8',
  ),
);

function buildFullDb(overrides: {
  records?: CompletionRecord[];
  reconciliation?: GameDatabase['reconciliation'];
  user?: UserData;
} = {}): GameDatabase {
  return buildGameDatabase({
    places: catalogueFromSnapshot(snapshot),
    ...overrides,
  });
}

function collectedRecord(itemId: string, n: number): CompletionRecord {
  return {
    id: `rec:test:${n}`,
    target: { type: 'item', id: itemId },
    verb: 'collected',
    count: 1,
    at: '2026-11-28T00:00:00.000Z',
    source: 'user',
  };
}

function delightsId(db: GameDatabase): string {
  const set = db.sets.get('delights-dancers');
  if (!set) throw new Error('No Delights set in test db.');
  return set.id;
}

describe('Lane D — collections + progress logic (v0.33)', () => {
  it('one card moves the row and the overall % per card', () => {
    const base = buildFullDb();
    const harley = [...base.items.values()].find(
      (item) => item.name === 'Harley' && item.variant === 'standard',
    )!;
    const db = buildFullDb({ records: [collectedRecord(harley.id, 1)] });
    const view = categoryProgress(db, 'card-sets');
    expect(view.basis).toBe('derived');
    expect(view.displayed).toBe(1);
    expect(view.required).toBe(480);
    expect(view.total).toBe(480);
    const overall = overallProgress(db);
    expect(overall.required).toBe(1790);
    expect(overall.found).toBe(1);
    expect(overall.pct).toBeCloseTo(1 / 1790);
    expect(completedSetCount(db)).toBe(0);
    expect(setFoundLabel(db, delightsId(db))).toBe('1 / 18 found');
  });

  it('two cards move the % twice — never only on whole-set completion', () => {
    const base = buildFullDb();
    const slots = albumSlots(base, delightsId(base));
    expect(slots).toHaveLength(18);
    const one = buildFullDb({ records: [collectedRecord(slots[0]!.id, 1)] });
    const two = buildFullDb({
      records: [collectedRecord(slots[0]!.id, 1), collectedRecord(slots[1]!.id, 2)],
    });
    expect(overallProgress(one).found).toBe(1);
    expect(overallProgress(two).found).toBe(2);
    expect(overallProgress(two).pct).toBeCloseTo(2 / 1790);
    expect(categoryProgress(two, 'card-sets').displayed).toBe(2);
    expect(completedSetCount(two)).toBe(0);
  });

  it('17 of Delights completes no set; 18 completes exactly one', () => {
    const base = buildFullDb();
    const slots = albumSlots(base, delightsId(base));
    const seventeen = buildFullDb({
      records: slots.slice(0, 17).map((slot, i) => collectedRecord(slot.id, i + 1)),
    });
    expect(categoryProgress(seventeen, 'card-sets').displayed).toBe(17);
    expect(setProgress(seventeen, delightsId(seventeen)).found).toBe(17);
    expect(completedSetCount(seventeen)).toBe(0);
    expect(isSetComplete(seventeen, delightsId(seventeen))).toBe(false);
    const eighteen = buildFullDb({
      records: slots.map((slot, i) => collectedRecord(slot.id, i + 1)),
    });
    expect(categoryProgress(eighteen, 'card-sets').displayed).toBe(18);
    expect(completedSetCount(eighteen)).toBe(1);
    expect(isSetComplete(eighteen, delightsId(eighteen))).toBe(true);
    expect(setFoundLabel(eighteen, delightsId(eighteen))).toBe('18 / 18 found');
  });

  it('extras never count toward the 480 — in-set, set-less, or loot-joined', () => {
    const base = buildFullDb();
    const inSetExtra = [...base.items.values()].find(
      (item) =>
        item.kind === 'trading-card' && !item.checklistSlot && item.setId !== null,
    )!;
    const setLessExtra = [...base.items.values()].find(
      (item) =>
        item.kind === 'trading-card' && !item.checklistSlot && item.setId === null,
    )!;
    const lootOther = [...base.items.values()].find(
      (item) => item.kind !== 'trading-card' && !item.checklistSlot,
    )!;
    const db = buildFullDb({
      records: [
        collectedRecord(inSetExtra.id, 1),
        collectedRecord(setLessExtra.id, 2),
        collectedRecord(lootOther.id, 3),
      ],
    });
    // All three are collected, so the journal/album found counts move —
    // but the card-sets row does not: no extra ever counts toward a set.
    expect(journalCounts(db).found).toBe(3);
    expect(categoryProgress(db, 'card-sets').displayed).toBe(0);
    expect(completedSetCount(db)).toBe(0);
    // The loot-joined item counts once, toward its own kind's
    // category — never toward a set, never twice.
    const moved = COMPLETION_THRESHOLDS.filter(
      (threshold) => categoryProgress(db, threshold.id).displayed > 0,
    );
    expect(moved).toHaveLength(1);
    expect(moved[0]!.id).not.toBe('card-sets');
    expect(overallProgress(db).found).toBe(1);
  });

  it('journal reconciliation holds with the imported pins: 2535 = 480 + 62 + 55 + 1938', () => {
    const db = buildFullDb();
    const counts = journalCounts(db);
    // 614 + 1,921 collectible pins = 2,535; the pins land in the
    // "other" bucket (17 + 1,921 = 1,938), slots and extras unchanged.
    expect(counts.all).toBe(2535);
    expect(counts.slots).toBe(480);
    expect(counts.extras).toBe(117);
    expect(counts.other).toBe(1938);
    expect(counts.slots + counts.extras + counts.other).toBe(counts.all);
    const extras = [...db.items.values()].filter(
      (item) => item.kind === 'trading-card' && !item.checklistSlot,
    );
    expect(extras.filter((item) => item.setId !== null)).toHaveLength(62);
    expect(extras.filter((item) => item.setId === null)).toHaveLength(55);
    expect(counts.found).toBe(0);
    expect(counts.remaining).toBe(2535);
  });

  it('per-set x/y is identical everywhere — one producer, one log', () => {
    const base = buildFullDb();
    const slots = albumSlots(base, delightsId(base));
    const db = buildFullDb({ records: [collectedRecord(slots[0]!.id, 1)] });
    const setId = delightsId(db);
    const progress = setProgress(db, setId);
    expect(progress.found).toBe(1);
    expect(progress.total).toBe(18);
    expect(setFoundLabel(db, setId)).toBe('1 / 18 found');
    expect(albumCounts(db, new Set()).found).toBe(1);
    expect(journalCounts(db).found).toBe(1);
    expect(categoryProgress(db, 'card-sets').displayed).toBe(1);
  });

  it('the "not yet done" filter shows only what is left', () => {
    const base = buildFullDb();
    const slots = albumSlots(base, delightsId(base));
    const db = buildFullDb({
      records: slots.slice(0, 5).map((slot, i) => collectedRecord(slot.id, i + 1)),
    });
    const counts = albumCounts(db, new Set());
    expect(counts.all).toBe(480);
    expect(counts.found).toBe(5);
    expect(counts.remaining).toBe(475);
    expect(counts.unpositioned).toBe(94); // 480 slots − 386 pinned
    const foundSlot = slots[0]!;
    const leftSlot = slots[5]!;
    expect(slotMatchesFilter(foundSlot, true, false, 'remaining')).toBe(false);
    expect(slotMatchesFilter(leftSlot, false, false, 'remaining')).toBe(true);
    expect(slotMatchesFilter(foundSlot, true, false, 'found')).toBe(true);
    expect(slotMatchesFilter(leftSlot, false, false, 'found')).toBe(false);
    // The journal's remaining filter is the same idea at journal level.
    // 2,535 rows − 5 found = 2,530 remaining.
    expect(journalCounts(db).remaining).toBe(2535 - 5);
  });

  it('the "not yet done" filter is exposed in the UI with counts, per set', () => {
    const base = buildFullDb();
    const slots = albumSlots(base, delightsId(base));
    const db = buildFullDb({
      records: slots.slice(0, 5).map((slot, i) => collectedRecord(slot.id, i + 1)),
    });
    // Album: Remaining shows the count and hides the 5 found Delights
    // (Amber, Chip, Cleo, Crystal, Cyrus — the first five in set order).
    const album = renderToStaticMarkup(
      createElement(Album, { db, initialFilter: 'remaining' }),
    );
    expect(album).toContain('Remaining · 475');
    expect(album).not.toContain('Amber');
    expect(album).toContain('Harley');
    // Journal: same filter, same 5 hidden, count over all 2535 rows.
    const journal = renderToStaticMarkup(
      createElement(Journal, { db, initialFilter: 'remaining' }),
    );
    expect(journal).toContain('Remaining · 2530');
    expect(journal).not.toContain('Amber');
    expect(journal).toContain('Harley');
  });
});
