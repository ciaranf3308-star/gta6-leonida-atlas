import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { catalogueFromSnapshot } from '../../src/data/catalogue';
import {
  CARD_GAP_REASON_COUNT,
  CARD_GAP_REASONS,
} from '../../src/data/card-gap-reasons.generated';
import { Album } from '../../src/features/album/Album';
import { Journal } from '../../src/features/completion/Journal';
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

function buildDb(): GameDatabase {
  return buildGameDatabase({ places: catalogueFromSnapshot(snapshot) });
}

describe('Lane D — gap reasons (v0.33, step 4)', () => {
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

  it('the journal shows each unmapped slot with its reason, never as missing', () => {
    const db = buildDb();
    const journal = renderToStaticMarkup(createElement(Journal, { db }));
    expect(journal.split('Unmapped —').length - 1).toBe(94);
    expect(journal).toContain('Unmapped — On the community map — no open dataset gives a position');
    expect(journal).toContain('Unmapped — No published position in any open dataset');
  });

  it('the album shows each unmapped slot with its reason', () => {
    const db = buildDb();
    const album = renderToStaticMarkup(createElement(Album, { db }));
    expect(album.split('Unmapped —').length - 1).toBe(94);
  });
});
