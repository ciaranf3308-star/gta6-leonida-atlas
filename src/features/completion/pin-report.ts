/**
 * The "Not here" write path (v0.33 Lane D, step 7 — the adjudicator
 * for the 346 approximate candidate pins).
 *
 * One tap on a candidate pin files a PinReport: the slot drops back
 * to area-known (the pin place leaves the map), the report is kept
 * as history, and a ResearchRequest is queued for the slot. The
 * rebuilt GameDatabase comes back with the write, so the map, the
 * journal, the album and Progress move in the same write — the same
 * shape as recordCompletion.
 *
 * Rules enforced before any write:
 * - The slot must exist (canonical id, or a legacy `card:*` id
 *   through the defined bridge) and be a checklist slot.
 * - The card must not be collected: a found card is proven by the
 *   player's own find, and unmark is the correction path.
 * - The pin must be the slot's CURRENT pin (locationId + pinned).
 *   A slot already area-known, or re-pinned since, cannot be
 *   reported against a stale pin.
 * - The pin must be a community candidate pin (tag `fbrito-import`).
 *   Host pins are GTADB-verified positions; they are not reportable
 *   through this path.
 * - No OPEN report may already exist for the same (slot, pin) — a
 *   second tap is a no-op returning the existing report.
 * Persist-first, read-back verified: the report (and the queued
 * research request) land in one Dexie transaction and read back
 * inside it, then the store reloads and rebuilds the GameDatabase.
 *
 * Undo is a withdrawal, not a delete: `undoPinReport` flips an open
 * report to 'withdrawn', so the pin returns and the rejection stops
 * applying — but the report stays in the fix log as history. The
 * queued research request is NOT deleted on withdrawal (it is
 * history of a question asked); a re-report reuses it instead of
 * queueing a duplicate.
 */
import { loadCatalogue } from '../../data/catalogue';
import {
  atlasRepository,
  ensureCompletionMigration,
  type AtlasDatabase,
} from '../../db/repository';
import type { ResearchRequest } from '../../domain/album';
import type { GameDatabase, PinReport } from '../../domain/game-db';
import type { Place } from '../../domain/types';
import { browserStorage, type StorageLike } from '../categorise/storage';
import { loadGameDatabase, type CompletionDeps } from './record';

export interface ReportPinWrongInput {
  itemId: string;
  pinId: string;
}

export interface ReportPinResult {
  ok: boolean;
  report?: PinReport;
  /** The existing open report, when this tap was a duplicate. */
  existing?: PinReport;
  /** The rebuilt GameDatabase — every future surface reads this db. */
  db?: GameDatabase;
  error?: string;
  code?: 'validation' | 'storageError';
}

export interface UndoPinReportResult {
  ok: boolean;
  report?: PinReport;
  db?: GameDatabase;
  error?: string;
  code?: 'validation' | 'storageError';
}

function validationError(message: string, db?: GameDatabase): ReportPinResult {
  return { ok: false, error: message, code: 'validation', db };
}

function storageError(message: string, db?: GameDatabase): ReportPinResult {
  return { ok: false, error: message, code: 'storageError', db };
}

async function resolveDeps(
  deps: CompletionDeps,
): Promise<{ repository: AtlasDatabase; places: readonly Place[]; storage: StorageLike | null }> {
  const repository = deps.repository ?? atlasRepository;
  const places = deps.places ?? (await loadCatalogue());
  const storage = deps.storage !== undefined ? deps.storage : browserStorage();
  return { repository, places, storage };
}

export function fbritoIdForPin(pinId: string): string | null {
  return pinId.startsWith('card:fbrito-') ? pinId.slice('card:fbrito-'.length) : null;
}

export function fbritoLinkForPin(pinId: string): string | null {
  const fbritoId = fbritoIdForPin(pinId);
  return fbritoId ? `https://fbritoferreira.github.io/gta6/?id=${fbritoId}` : null;
}

export async function reportPinWrong(
  input: ReportPinWrongInput,
  deps: CompletionDeps = {},
): Promise<ReportPinResult> {
  const { repository, places, storage } = await resolveDeps(deps);
  try {
    await ensureCompletionMigration(repository, places, storage);
  } catch (error) {
    return storageError(
      `Could not report that — the old completion data could not be migrated (${error instanceof Error ? error.message : 'unknown error'}). Nothing was changed; try again.`,
    );
  }
  let before: GameDatabase;
  try {
    before = await loadGameDatabase(deps);
  } catch (error) {
    return storageError(
      `Could not report that — the completion data could not be read (${error instanceof Error ? error.message : 'unknown error'}). Nothing was changed.`,
    );
  }
  const itemId = before.items.has(input.itemId)
    ? input.itemId
    : (before.legacyItemIds.get(input.itemId) ?? null);
  const item = itemId ? before.items.get(itemId) : undefined;
  if (!item || !item.checklistSlot) {
    return validationError(`No checklist card with id "${input.itemId}" — nothing was reported.`, before);
  }
  if (before.completedItemIds.has(item.id)) {
    return validationError(
      `"${item.name}" is already collected — a found card is proven by your own find. Unmark it instead of reporting its pin.`,
      before,
    );
  }
  // An OPEN report for this (slot, pin) is idempotent — the slot is
  // already dropped BY that report, so the placement check below
  // would wrongly reject the second tap. Check the duplicate first.
  const existing = before.pinReports.find(
    (report) => report.status === 'open' && report.itemId === item.id && report.pinId === input.pinId,
  );
  if (existing) return { ok: true, report: existing, existing, db: before };
  if (item.placement !== 'pinned' || item.locationId !== input.pinId) {
    return validationError(
      `"${item.name}" has no pin at that place any more — it is already area-known or was re-pinned. Nothing was reported.`,
      before,
    );
  }
  const pin = places.find((place) => place.id === input.pinId);
  if (!pin?.tags.includes('fbrito-import')) {
    return validationError(
      'Only community candidate pins can be reported — this pin is a verified host position.',
      before,
    );
  }

  const nowIso = new Date().toISOString();
  const fbritoId = fbritoIdForPin(input.pinId);
  const report: PinReport = {
    id: `pinrep:${crypto.randomUUID()}`,
    itemId: item.id,
    pinId: input.pinId,
    fbritoId,
    reportedAt: nowIso,
    status: 'open',
    researchRequestId: null,
  };
  // Reuse an already-queued request for this slot instead of
  // queueing a duplicate (a re-report after a withdrawal).
  let request: ResearchRequest | null = null;
  try {
    const queued = await repository.researchRequests
      .where('targetId')
      .equals(item.id)
      .toArray();
    const open = queued.find((candidate) => candidate.status === 'queued');
    if (open) {
      request = open;
    } else {
      request = {
        id: `req:${crypto.randomUUID()}`,
        targetType: 'item',
        targetId: item.id,
        question: `The pin for ${item.name}${item.variant ? ` (${item.variant})` : ''} is wrong — where is this card?`.slice(0, 200),
        ...(fbritoLinkForPin(input.pinId)
          ? { sourceUrl: fbritoLinkForPin(input.pinId)! }
          : {}),
        requestedAt: nowIso,
        status: 'queued',
      };
    }
  } catch {
    request = null;
  }
  report.researchRequestId = request?.id ?? null;
  try {
    await repository.transaction(
      'rw',
      [repository.pinReports, repository.researchRequests],
      async () => {
        await repository.pinReports.put(report);
        if (request) await repository.researchRequests.put(request);
        const readBack = await repository.pinReports.get(report.id);
        if (!readBack || readBack.status !== 'open') {
          throw new Error('The pin report did not read back after writing.');
        }
      },
    );
  } catch (error) {
    return storageError(
      `Could not report that — the report could not be saved (${error instanceof Error ? error.message : 'unknown error'}). Nothing was changed; try again.`,
      before,
    );
  }
  let db: GameDatabase;
  try {
    db = await loadGameDatabase(deps);
  } catch (error) {
    return storageError(
      `The report was saved, but the map could not be re-read (${error instanceof Error ? error.message : 'unknown error'}). Restart the app — the pin is dropped.`,
      before,
    );
  }
  // The rebuild proves the rejection applied: the slot is
  // area-known and the pin place is gone. Anything else is a
  // storage error, not a silent success.
  const rebuilt = db.items.get(item.id);
  if (!rebuilt || rebuilt.placement !== 'area-known' || rebuilt.locationId !== null) {
    return storageError('The report was saved, but the pin did not drop. Restart the app.', before);
  }
  return { ok: true, report, db };
}

export async function undoPinReport(
  reportId: string,
  deps: CompletionDeps = {},
): Promise<UndoPinReportResult> {
  const { repository } = await resolveDeps(deps);
  let before: GameDatabase;
  try {
    before = await loadGameDatabase(deps);
  } catch (error) {
    return {
      ok: false,
      code: 'storageError',
      error: `Could not undo that — the completion data could not be read (${error instanceof Error ? error.message : 'unknown error'}). Nothing was changed.`,
    };
  }
  const report = before.pinReports.find((candidate) => candidate.id === reportId);
  if (!report) {
    return { ok: false, code: 'validation', error: 'That report is gone — nothing to undo.', db: before };
  }
  if (report.status !== 'open') {
    return { ok: false, code: 'validation', error: 'That report was already withdrawn.', db: before };
  }
  const withdrawn: PinReport = { ...report, status: 'withdrawn' };
  try {
    await repository.transaction('rw', repository.pinReports, async () => {
      await repository.pinReports.put(withdrawn);
      const readBack = await repository.pinReports.get(report.id);
      if (!readBack || readBack.status !== 'withdrawn') {
        throw new Error('The withdrawal did not read back after writing.');
      }
    });
  } catch (error) {
    return {
      ok: false,
      code: 'storageError',
      error: `Could not undo that — the report could not be saved (${error instanceof Error ? error.message : 'unknown error'}). Nothing was changed; try again.`,
      db: before,
    };
  }
  let db: GameDatabase;
  try {
    db = await loadGameDatabase(deps);
  } catch (error) {
    return {
      ok: false,
      code: 'storageError',
      error: `The report was withdrawn, but the map could not be re-read (${error instanceof Error ? error.message : 'unknown error'}). Restart the app — the pin is back.`,
      db: before,
    };
  }
  return { ok: true, report: withdrawn, db };
}

/** The fix-log status of one report against the current db. */
export function pinReportStatus(
  db: GameDatabase,
  report: PinReport,
): 'open' | 'resolved' | 'withdrawn' {
  if (report.status === 'withdrawn') return 'withdrawn';
  const item = db.items.get(report.itemId);
  if (item && item.locationId !== null && item.locationId !== report.pinId) return 'resolved';
  return 'open';
}
