/**
 * Pin verify (v0.33 Lane D, step 7b; v0.34.0: the fix log is gone).
 *
 * The old Journal rendered a "Reported pins" section (newest first)
 * with the date, the card + tier, the fbrito record, and what
 * happened: Open / Resolved / Withdrawn — with Undo on open reports
 * and Report again on withdrawn ones. That list is deleted. The
 * undo now lives ON the card it concerns: an open report shows
 * "Pin reported — tap to undo" in that card's detail, and nowhere
 * else. A withdrawn report restores the pin, so the card shows
 * "Not here" again; a re-pinned card shows neither.
 *
 * The PlaceDetails "Not here" button itself is NOT unit-rendered:
 * PlaceDetails pulls Leaflet at module load, which needs `window`,
 * and this suite runs in node (Lane C note in
 * lane-c-set-drive.test.ts). Its behaviour is asserted by the
 * Playwright probe in step 9 (demo b), the same bar Lane C used for
 * the Mark found button. What IS pinned here are the exact inputs
 * the button reads: the candidate pin carries the fbrito-import
 * tag, a host pin does not, and the card is unfound + pinned in the
 * baseline db.
 */
import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { catalogueFromSnapshot } from '../../src/data/catalogue';
import { buildGameDatabase, type PinReport } from '../../src/domain/game-db';
import type { PersonalMatch } from '../../src/domain/album';
import { Collections } from '../../src/features/collections/Collections';
import { openReportForItem } from '../../src/features/collections/collections';
import { fbritoLinkForPin, pinReportStatus } from '../../src/features/completion/pin-report';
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

const EMMA_SLOT = 'card-checklist:vice-city-club-de-futbol:emma-croydon:silver';
const EMMA_PIN = 'card:fbrito-card-vice-city-club-de-futbol-014';
const EMMA_FBRITO_ID = 'card-vice-city-club-de-futbol-014';
const BEVERLY_SLOT = 'card-checklist:americas-next-top-hooker:beverly:bronze';
const BEVERLY_PIN = 'card:fbrito-card-americas-next-top-hooker-013';
const HOST_SLOT = 'card-checklist:vice-city-flamingos:mateo-caballero:gold';

function openReport(itemId: string, pinId: string, reportedAt: string): PinReport {
  return {
    id: `pinrep:test-${itemId}`,
    itemId,
    pinId,
    fbritoId: pinId.startsWith('card:fbrito-') ? pinId.slice('card:fbrito-'.length) : null,
    reportedAt,
    status: 'open',
    researchRequestId: `req:test-${itemId}`,
  };
}

function collectionsMarkup(pinReports: PinReport[], matches: PersonalMatch[] = []): string {
  const db = buildGameDatabase({ places, pinReports, matches });
  return renderToStaticMarkup(createElement(Collections, { db }));
}

function cardDetailMarkup(
  pinReports: PinReport[],
  slotId: string,
  setId: string,
  matches: PersonalMatch[] = [],
): string {
  const db = buildGameDatabase({ places, pinReports, matches });
  return renderToStaticMarkup(
    createElement(Collections, {
      db,
      initialOpenSetId: setId,
      initialSelectedItemId: slotId,
    }),
  );
}

describe('Pin reports — undo lives on the card, not in a fix log (v0.34.0)', () => {
  it('an open report shows "Pin reported — tap to undo" on that card, and no fix-log section anywhere', () => {
    const markup = cardDetailMarkup(
      [openReport(EMMA_SLOT, EMMA_PIN, '2026-11-28T16:00:00.000Z')],
      EMMA_SLOT,
      'vice-city-club-de-futbol',
    );
    expect(markup).toContain('Pin reported — tap to undo');
    expect(markup).not.toContain('Not here');
    expect(collectionsMarkup([openReport(EMMA_SLOT, EMMA_PIN, '2026-11-28T16:00:00.000Z')])).not.toContain(
      'Reported pins',
    );
    // The report is open for exactly that card.
    const db = buildGameDatabase({
      places,
      pinReports: [openReport(EMMA_SLOT, EMMA_PIN, '2026-11-28T16:00:00.000Z')],
    });
    expect(openReportForItem(db, EMMA_SLOT)?.id).toBe(`pinrep:test-${EMMA_SLOT}`);
    expect(openReportForItem(db, BEVERLY_SLOT)).toBeUndefined();
  });

  it('a withdrawn report restores the pin, so the card shows "Not here" again', () => {
    const report = openReport(EMMA_SLOT, EMMA_PIN, '2026-11-28T16:00:00.000Z');
    const withdrawn: PinReport = { ...report, status: 'withdrawn' };
    const db = buildGameDatabase({ places, pinReports: [withdrawn] });
    // The pin is back: withdrawal restores it.
    expect(db.items.get(EMMA_SLOT)?.placement).toBe('pinned');
    expect(db.items.get(EMMA_SLOT)?.locationId).toBe(EMMA_PIN);
    expect(pinReportStatus(db, withdrawn)).toBe('withdrawn');
    expect(openReportForItem(db, EMMA_SLOT)).toBeUndefined();
    const markup = cardDetailMarkup([withdrawn], EMMA_SLOT, 'vice-city-club-de-futbol');
    expect(markup).toContain('Not here');
    expect(markup).not.toContain('Pin reported');
  });

  it('a re-pinned card shows neither "Not here" nor "Pin reported" — its pin is a host pin now', () => {
    const report = openReport(EMMA_SLOT, EMMA_PIN, '2026-11-28T16:00:00.000Z');
    const reportedDb = buildGameDatabase({ places, pinReports: [report] });
    const guideAreaId = reportedDb.items.get(EMMA_SLOT)!.areaId;
    const host = [...reportedDb.locations.values()].find(
      (location) => location.areaId === guideAreaId && !location.id.startsWith('card:'),
    );
    expect(host).toBeDefined();
    const match: PersonalMatch = {
      slotId: EMMA_SLOT,
      hostId: host!.id,
      confidence: 0.9,
      reasoning: 'Test re-pin: host in the guide area.',
      citations: [],
      proposedBy: 'developer',
      confirmedBy: 'player',
      confirmedAt: '2026-11-28T17:00:00.000Z',
      evidenceKind: 'approximate',
    };
    const markup = cardDetailMarkup([report], EMMA_SLOT, 'vice-city-club-de-futbol', [match]);
    expect(markup).not.toContain('Pin reported');
    expect(markup).not.toContain('Not here');
  });

  it('two open reports: each card carries its own undo — no shared list', () => {
    const reports = [
      openReport(EMMA_SLOT, EMMA_PIN, '2026-11-28T16:00:00.000Z'),
      openReport(BEVERLY_SLOT, BEVERLY_PIN, '2026-11-28T18:00:00.000Z'),
    ];
    const emma = cardDetailMarkup(reports, EMMA_SLOT, 'vice-city-club-de-futbol');
    const beverly = cardDetailMarkup(reports, BEVERLY_SLOT, 'americas-next-top-hooker');
    expect(emma).toContain('Pin reported — tap to undo');
    expect(beverly).toContain('Pin reported — tap to undo');
    expect(collectionsMarkup(reports)).not.toContain('Reported pins');
  });

  it('no reports, no fix-log section — no empty lecture', () => {
    const markup = collectionsMarkup([]);
    expect(markup).not.toContain('Reported pins');
    expect(markup).not.toContain('Pin reported');
  });
});

describe('"Not here" button inputs (the card detail reads these)', () => {
  it('the candidate pin carries fbrito-import, a host pin does not', () => {
    const pin = places.find((place) => place.id === EMMA_PIN);
    expect(pin?.tags).toContain('fbrito-import');
    const hostPlace = places.find((place) => place.id === 'L544');
    expect(hostPlace?.tags ?? []).not.toContain('fbrito-import');
    expect(fbritoLinkForPin(EMMA_PIN)).toBe(
      `https://fbritoferreira.github.io/gta6/?id=${EMMA_FBRITO_ID}`,
    );
  });

  it('the card is unfound + pinned in the baseline db, so the button shows', () => {
    const db = buildGameDatabase({ places });
    const item = db.items.get(EMMA_SLOT)!;
    expect(item.placement).toBe('pinned');
    expect(item.locationId).toBe(EMMA_PIN);
    expect(db.completedItemIds.has(EMMA_SLOT)).toBe(false);
    // The host card's pin is its host, not a candidate place.
    const hostItem = db.items.get(HOST_SLOT)!;
    expect(hostItem.placement).toBe('pinned');
    expect(hostItem.locationId).toBe('L544');
  });
});
