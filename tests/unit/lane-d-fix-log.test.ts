/**
 * Pin verify UI (v0.33 Lane D, step 7b) — the fix log in Collections.
 *
 * The Journal renders a "Reported pins" section (newest first) with
 * the date, the card + tier, the fbrito record, and what happened:
 * Open / Resolved / Withdrawn — with Undo on open reports and
 * Report again on withdrawn ones. No reports, no section.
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
import { Journal } from '../../src/features/completion/Journal';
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

function journalMarkup(pinReports: PinReport[], matches: PersonalMatch[] = []): string {
  const db = buildGameDatabase({ places, pinReports, matches });
  return renderToStaticMarkup(createElement(Journal, { db }));
}

describe('Journal fix log — "Reported pins"', () => {
  it('an open report shows the card, the date, the fbrito record and Undo', () => {
    const markup = journalMarkup([
      openReport(EMMA_SLOT, EMMA_PIN, '2026-11-28T16:00:00.000Z'),
    ]);
    expect(markup).toContain('Reported pins · 1');
    expect(markup).toContain('Emma Croydon');
    expect(markup).toContain('(silver)');
    expect(markup).toContain('Open — pin dropped, research queued');
    // formatFoundDate is locale-shaped (node test env: en-US).
    expect(markup).toContain('Nov 28, 2026');
    expect(markup).toContain(EMMA_FBRITO_ID);
    expect(markup).toContain('Undo — pin was right');
    expect(markup).not.toContain('Report again');
  });

  it('a withdrawn report shows "Withdrawn — pin restored" and Report again', () => {
    const report = openReport(EMMA_SLOT, EMMA_PIN, '2026-11-28T16:00:00.000Z');
    const withdrawn: PinReport = { ...report, status: 'withdrawn' };
    const db = buildGameDatabase({ places, pinReports: [withdrawn] });
    // The pin is back: withdrawal restores it.
    expect(db.items.get(EMMA_SLOT)?.placement).toBe('pinned');
    expect(db.items.get(EMMA_SLOT)?.locationId).toBe(EMMA_PIN);
    expect(pinReportStatus(db, withdrawn)).toBe('withdrawn');
    const markup = renderToStaticMarkup(createElement(Journal, { db }));
    expect(markup).toContain('Withdrawn — pin restored');
    expect(markup).toContain('Report again');
    expect(markup).not.toContain('Undo — pin was right');
  });

  it('a re-pinned card shows "Resolved — re-pinned" with no action', () => {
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
    const markup = journalMarkup([report], [match]);
    expect(markup).toContain('Resolved — re-pinned');
    expect(markup).not.toContain('Undo — pin was right');
    expect(markup).not.toContain('Report again');
  });

  it('newest first: two reports order by reported date', () => {
    const markup = journalMarkup([
      openReport(EMMA_SLOT, EMMA_PIN, '2026-11-28T16:00:00.000Z'),
      openReport(BEVERLY_SLOT, BEVERLY_PIN, '2026-11-28T18:00:00.000Z'),
    ]);
    expect(markup).toContain('Reported pins · 2');
    // Both names also appear in their set rows above the fix log,
    // so compare inside the fix-log section only.
    const fixLog = markup.slice(markup.indexOf('Reported pins'));
    expect(fixLog.indexOf('Beverly')).toBeLessThan(fixLog.indexOf('Emma Croydon'));
  });

  it('no reports, no fix-log section — no empty lecture', () => {
    const markup = journalMarkup([]);
    expect(markup).not.toContain('Reported pins');
  });
});

describe('"Not here" button inputs (PlaceDetails reads these)', () => {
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
