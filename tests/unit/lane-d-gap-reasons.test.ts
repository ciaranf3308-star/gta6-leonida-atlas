import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { catalogueFromSnapshot } from '../../src/data/catalogue';
import {
  CARD_GAP_REASON_COUNT,
  CARD_GAP_REASONS,
} from '../../src/data/card-gap-reasons.generated';
import { Collections } from '../../src/features/collections/Collections';
import { locationTextForItem } from '../../src/features/collections/collections';
import { buildGameDatabase, type GameDatabase } from '../../src/domain/game-db';

const snapshot = JSON.parse(
  readFileSync(
    new URL(
      '../../public/assets/street-leonida/maps/gtadb-landmarks-2e9e194.json',
      import.meta.url,
    ),
    'utf8',
  ),
);

// Gap (guide shows it, no open dataset gives a position) and
// no-record (no published position in any open dataset) examples.
const GAP_SLOT = 'card-checklist:americas-next-top-hooker:angel:bronze';
const NO_RECORD_SLOT = 'card-checklist:backyard-wrestling:shovel:standard';

function buildDb(): GameDatabase {
  return buildGameDatabase({ places: catalogueFromSnapshot(snapshot) });
}

describe('Lane D — gap reasons (v0.33, step 4; v0.34.0: the reason never renders)', () => {
  it('covers exactly the 94 unmapped slots: 83 gap + 11 no-record', () => {
    const entries = Object.entries(CARD_GAP_REASONS);
    expect(entries).toHaveLength(94);
    expect(CARD_GAP_REASON_COUNT).toBe(94);
    expect(entries.filter(([, r]) => r.status === 'gap')).toHaveLength(83);
    expect(entries.filter(([, r]) => r.status === 'no-record')).toHaveLength(11);
  });

  it('every reason is one short line, and every key is a real checklist slot', () => {
    const db = buildDb();
    for (const [slotId, reason] of Object.entries(CARD_GAP_REASONS)) {
      expect(reason.reason.length).toBeLessThanOrEqual(80);
      expect(reason.reason).not.toContain('\n');
      const item = db.items.get(slotId);
      expect(item, slotId).toBeDefined();
      expect(item!.checklistSlot).toBe(true);
    }
  });

  it('every reason slot is unmapped, and every unmapped slot has a reason', () => {
    const db = buildDb();
    const unmappedSlots = [...db.items.values()].filter(
      (item) => item.checklistSlot && item.placement !== 'pinned',
    );
    expect(unmappedSlots).toHaveLength(94);
    for (const slot of unmappedSlots) {
      expect(CARD_GAP_REASONS[slot.id], slot.id).toBeDefined();
      expect(slot.placement).not.toBe('pinned');
    }
    for (const slotId of Object.keys(CARD_GAP_REASONS)) {
      const item = db.items.get(slotId)!;
      expect(item.placement).not.toBe('pinned');
    }
  });

  it('the collections view never renders a gap reason — unmapped slots show their area lead as plain text', () => {
    const db = buildDb();
    const html = renderToStaticMarkup(createElement(Collections, { db }));
    expect(html).not.toContain('Unmapped —');
    expect(html).not.toContain('size disputed');
    expect(html).not.toContain('No published position in any open dataset');
    expect(html).not.toContain('On the community map — no open dataset gives a position');
    // The area lead is still there, as the location line — never as
    // a reason essay.
    expect(locationTextForItem(db, db.items.get(GAP_SLOT)!).place).toBe('Sandbars');
    expect(locationTextForItem(db, db.items.get(NO_RECORD_SLOT)!).place).toBe('Wild Hog Point');
  });

  it('an unmapped card detail shows its location in plain text — area lead + spot', () => {
    const db = buildDb();
    const html = renderToStaticMarkup(
      createElement(Collections, {
        db,
        initialOpenSetId: 'americas-next-top-hooker',
        initialSelectedItemId: GAP_SLOT,
      }),
    );
    expect(html).toContain('Sandbars');
    expect(html).toContain('Blue Shell Oyster Farms kiosk');
    expect(html).not.toContain('Unmapped —');
  });

  it('a card with no published spot at all says so in one plain line', () => {
    const db = buildDb();
    // The helper's null path: no host, no area lead, no spot, no
    // pickup direction — nothing to say beyond the one line.
    const bare = db.items.get(NO_RECORD_SLOT)!;
    const withNoLead = { ...bare, areaLead: null, spotDescription: null, pickups: [] };
    expect(locationTextForItem(db, withNoLead)).toEqual({ place: null, spot: null });
  });
});
