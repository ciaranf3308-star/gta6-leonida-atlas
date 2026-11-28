/**
 * Pin verify (v0.33 Lane D, step 7) — the adjudicator for the 346
 * approximate candidate pins.
 *
 * One tap on a candidate pin files a report: the slot drops back to
 * area-known, the pin leaves the map, the report is kept as history,
 * and a research request is queued. Undo withdraws the report and
 * the pin comes back. A later re-pin (a confirmed match) resolves
 * the report. The fix log and the backup both carry the reports.
 *
 * Fixture: Emma Croydon (silver) — one of the six thinnest
 * single-keyword matches — slot
 * `card-checklist:vice-city-club-de-futbol:emma-croydon:silver`,
 * pin `card:fbrito-card-vice-city-club-de-futbol-014`. Host control:
 * Mateo Caballero (gold), pinned to GTADB host L544.
 */
import 'fake-indexeddb/auto';
import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { catalogueFromSnapshot } from '../../src/data/catalogue';
import { AtlasDatabase } from '../../src/db/repository';
import { parseBackupV4, parsePinReport } from '../../src/db/backup';
import { importBackupV4Sections } from '../../src/db/backup-import';
import { buildGameDatabase } from '../../src/domain/game-db';
import type { PersonalMatch } from '../../src/domain/album';
import type { StorageLike } from '../../src/features/categorise/storage';
import {
  loadGameDatabase,
  recordCompletion,
} from '../../src/features/completion/record';
import {
  fbritoLinkForPin,
  pinReportStatus,
  reportPinWrong,
  undoPinReport,
} from '../../src/features/completion/pin-report';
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
const HOST_SLOT = 'card-checklist:vice-city-flamingos:mateo-caballero:gold';
const AREA_KNOWN_SLOT = 'card-checklist:vice-city-club-de-futbol:emma-croydon:dusty-pink';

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

let db: AtlasDatabase;
let storage: StorageLike;
beforeEach(() => {
  db = new AtlasDatabase(`pin-report-test-${crypto.randomUUID()}`);
  storage = memoryStorage();
});
afterEach(async () => {
  vi.unstubAllGlobals();
  await db.delete();
});

const deps = () => ({ repository: db, places, storage });

describe('reportPinWrong — "Not here" drops the pin to area-known', () => {
  it('reports the thinnest match: slot area-known, pin off the map, research queued', async () => {
    const before = await loadGameDatabase(deps());
    const beforeItem = before.items.get(EMMA_SLOT)!;
    expect(beforeItem.placement).toBe('pinned');
    expect(beforeItem.locationId).toBe(EMMA_PIN);
    expect(before.locations.has(EMMA_PIN)).toBe(true);

    const result = await reportPinWrong({ itemId: EMMA_SLOT, pinId: EMMA_PIN }, deps());
    expect(result.ok).toBe(true);
    expect(result.error).toBeUndefined();
    expect(result.report?.status).toBe('open');
    expect(result.report?.itemId).toBe(EMMA_SLOT);
    expect(result.report?.pinId).toBe(EMMA_PIN);
    expect(result.report?.fbritoId).toBe(EMMA_FBRITO_ID);

    // The rebuilt db proves the rejection applied.
    const after = result.db!;
    const item = after.items.get(EMMA_SLOT)!;
    expect(item.placement).toBe('area-known');
    expect(item.locationId).toBeNull();
    expect(after.locations.has(EMMA_PIN)).toBe(false);
    expect(after.rejectedPinPlaceIds.has(EMMA_PIN)).toBe(true);
    expect(after.pinReports).toHaveLength(1);
    expect(pinReportStatus(after, result.report!)).toBe('open');

    // One research request, queued, pointing at the fbrito record.
    const requests = await db.researchRequests.toArray();
    expect(requests).toHaveLength(1);
    expect(requests[0]?.targetId).toBe(EMMA_SLOT);
    expect(requests[0]?.status).toBe('queued');
    expect(requests[0]?.question).toMatch(/Emma Croydon/);
    expect(requests[0]?.sourceUrl).toBe(fbritoLinkForPin(EMMA_PIN));
    expect(result.report?.researchRequestId).toBe(requests[0]?.id);
  });

  it('persists across a reopen — the pin stays dropped', async () => {
    await reportPinWrong({ itemId: EMMA_SLOT, pinId: EMMA_PIN }, deps());
    db.close();
    await db.open();
    const reloaded = await loadGameDatabase(deps());
    const item = reloaded.items.get(EMMA_SLOT)!;
    expect(item.placement).toBe('area-known');
    expect(item.locationId).toBeNull();
    expect(reloaded.locations.has(EMMA_PIN)).toBe(false);
    expect(reloaded.pinReports).toHaveLength(1);
  });

  it('a second report for the same open pin is a no-op returning the existing report', async () => {
    const first = await reportPinWrong({ itemId: EMMA_SLOT, pinId: EMMA_PIN }, deps());
    const second = await reportPinWrong({ itemId: EMMA_SLOT, pinId: EMMA_PIN }, deps());
    expect(second.ok).toBe(true);
    expect(second.existing?.id).toBe(first.report?.id);
    expect((await db.loadPinReports())).toHaveLength(1);
    expect(await db.researchRequests.count()).toBe(1);
  });

  it('rejects a host pin — GTADB-verified positions are not reportable', async () => {
    // The host card's CURRENT pin is its host (L544), not its
    // catalogue card place — the UI reports locationId.
    const result = await reportPinWrong({ itemId: HOST_SLOT, pinId: 'L544' }, deps());
    expect(result.ok).toBe(false);
    expect(result.code).toBe('validation');
    expect(result.error).toMatch(/community candidate pins/i);
    expect((await db.loadPinReports())).toHaveLength(0);
  });

  it('rejects a collected card — a found card is proven, unmark is the path', async () => {
    await recordCompletion(
      { target: { type: 'item', id: EMMA_SLOT }, verb: 'collected', source: 'user' },
      deps(),
    );
    const result = await reportPinWrong({ itemId: EMMA_SLOT, pinId: EMMA_PIN }, deps());
    expect(result.ok).toBe(false);
    expect(result.code).toBe('validation');
    expect(result.error).toMatch(/already collected/i);
    expect((await db.loadPinReports())).toHaveLength(0);
  });

  it('rejects a slot that is already area-known', async () => {
    const result = await reportPinWrong(
      { itemId: AREA_KNOWN_SLOT, pinId: EMMA_PIN },
      deps(),
    );
    expect(result.ok).toBe(false);
    expect(result.code).toBe('validation');
    expect(result.error).toMatch(/no pin at that place/i);
    expect((await db.loadPinReports())).toHaveLength(0);
  });
});

describe('undoPinReport — withdrawal restores the pin, history stays', () => {
  it('undo restores the pin and keeps the withdrawn report in the log', async () => {
    const reported = await reportPinWrong({ itemId: EMMA_SLOT, pinId: EMMA_PIN }, deps());
    const undone = await undoPinReport(reported.report!.id, deps());
    expect(undone.ok).toBe(true);
    expect(undone.report?.status).toBe('withdrawn');
    const after = undone.db!;
    const item = after.items.get(EMMA_SLOT)!;
    expect(item.placement).toBe('pinned');
    expect(item.locationId).toBe(EMMA_PIN);
    expect(after.locations.has(EMMA_PIN)).toBe(true);
    expect(after.rejectedPinPlaceIds.has(EMMA_PIN)).toBe(false);
    // The report is history, not deleted.
    expect(after.pinReports).toHaveLength(1);
    expect(after.pinReports[0]?.status).toBe('withdrawn');
    expect(pinReportStatus(after, undone.report!)).toBe('withdrawn');
  });

  it('a re-report after undo reuses the queued research request', async () => {
    const reported = await reportPinWrong({ itemId: EMMA_SLOT, pinId: EMMA_PIN }, deps());
    await undoPinReport(reported.report!.id, deps());
    const again = await reportPinWrong({ itemId: EMMA_SLOT, pinId: EMMA_PIN }, deps());
    expect(again.ok).toBe(true);
    expect(again.report?.id).not.toBe(reported.report?.id);
    expect(await db.researchRequests.count()).toBe(1);
    expect(again.report?.researchRequestId).toBe(reported.report?.researchRequestId);
    expect((await db.loadPinReports())).toHaveLength(2);
  });

  it('undoing a withdrawn report is a validation error', async () => {
    const reported = await reportPinWrong({ itemId: EMMA_SLOT, pinId: EMMA_PIN }, deps());
    await undoPinReport(reported.report!.id, deps());
    const second = await undoPinReport(reported.report!.id, deps());
    expect(second.ok).toBe(false);
    expect(second.code).toBe('validation');
    expect(second.error).toMatch(/already withdrawn/i);
  });
});

describe('pinReportStatus — a later re-pin resolves the report', () => {
  it('a confirmed match to a host in the guide area resolves the open report', async () => {
    const reported = await reportPinWrong({ itemId: EMMA_SLOT, pinId: EMMA_PIN }, deps());
    const reportedDb = reported.db!;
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
      confirmedAt: new Date().toISOString(),
      evidenceKind: 'approximate',
    };
    const db2 = buildGameDatabase({
      places,
      matches: [match],
      pinReports: await db.loadPinReports(),
    });
    const item = db2.items.get(EMMA_SLOT)!;
    expect(item.placement).toBe('pinned');
    expect(item.locationId).toBe(host!.id);
    expect(pinReportStatus(db2, reported.report!)).toBe('resolved');
  });
});

describe('pinReports in the backup — the fix log survives a restore', () => {
  const time = '2026-11-28T12:00:00.000Z';
  const report = {
    id: 'pinrep:test-1',
    itemId: EMMA_SLOT,
    pinId: EMMA_PIN,
    fbritoId: EMMA_FBRITO_ID,
    reportedAt: time,
    status: 'open' as const,
    researchRequestId: 'req:test-1',
  };

  it('parsePinReport accepts a full report and nulls, rejects a bad status', () => {
    expect(parsePinReport(report)).toEqual(report);
    expect(parsePinReport({ ...report, fbritoId: null, researchRequestId: null })).toEqual({
      ...report,
      fbritoId: null,
      researchRequestId: null,
    });
    expect(() => parsePinReport({ ...report, status: 'resolved' })).toThrow(/open or withdrawn/);
    expect(() => parsePinReport({ ...report, reportedAt: 'yesterday' })).toThrow(/ISO UTC/);
  });

  it('a backup round-trip keeps the report and the pin stays dropped', async () => {
    const parsed = parseBackupV4({
      format: 'leonida-atlas',
      version: 4,
      exportedAt: time,
      markers: [],
      favorites: [],
      notes: [],
      placeTags: [],
      collections: [],
      visited: [],
      explored: [],
      preferences: { reducedMotion: false, showLabels: true, clusterMarkers: true },
      pinReports: [report],
    });
    expect(parsed.pinReports).toHaveLength(1);
    await importBackupV4Sections(db, parsed);
    const stored = await db.loadPinReports();
    expect(stored).toHaveLength(1);
    expect(stored[0]?.itemId).toBe(EMMA_SLOT);
    const reloaded = await loadGameDatabase(deps());
    const item = reloaded.items.get(EMMA_SLOT)!;
    expect(item.placement).toBe('area-known');
    expect(item.locationId).toBeNull();
    expect(reloaded.locations.has(EMMA_PIN)).toBe(false);
  });

  it('a backup without pinReports parses to an empty list (v4 extension, no bump)', () => {
    const parsed = parseBackupV4({
      format: 'leonida-atlas',
      version: 4,
      exportedAt: time,
      markers: [],
      favorites: [],
      notes: [],
      placeTags: [],
      collections: [],
      visited: [],
      explored: [],
      preferences: { reducedMotion: false, showLabels: true, clusterMarkers: true },
    });
    expect(parsed.pinReports).toEqual([]);
  });
});
