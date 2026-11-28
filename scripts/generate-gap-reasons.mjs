#!/usr/bin/env node
/**
 * Generate the per-slot unmapped reasons (v0.33 Lane D, step 4):
 *   node scripts/generate-gap-reasons.mjs [--check]
 *
 * Reads `scripts/fbrito-import-manifest.json` and writes
 * `src/data/card-gap-reasons.generated.ts` — one entry per
 * checklist slot with no pin (94 of 480):
 *   - manifest.gap (83, bucket C2): the community map shows the
 *     card, but no open dataset pairs a position to this slot.
 *   - manifest.held minus the 12 host-disagreement notes (11):
 *     no published position in any open dataset (9 bucket D +
 *     2 bucket C2 where the community map does not show it either).
 * The 12 host-disagreement held entries are NOT unmapped — their
 * slots keep their host pins, so they get no reason here.
 *
 * HARD RULES (violations abort, nothing is written):
 *   1. Counts must reconcile: gap 83 + held-non-host 11 = 94.
 *   2. Every slotId must be unique and must exist in the generated
 *      checklist (src/data/card-checklist.generated.ts).
 *   3. No reason is longer than one short line (<= 80 chars).
 *
 * The reasons are player-facing: plain English, no bucket codes,
 * no source jargon. The manifest's own reasons stay in the
 * manifest (the audit trail); this file is what the UI shows.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST_PATH = resolve(repoRoot, 'scripts', 'fbrito-import-manifest.json');
const CHECKLIST_PATH = resolve(repoRoot, 'src', 'data', 'card-checklist.generated.ts');
const OUT_PATH = resolve(repoRoot, 'src', 'data', 'card-gap-reasons.generated.ts');

const REASON_GAP = 'On the community map — no open dataset gives a position';
const REASON_NO_RECORD = 'No published position in any open dataset';

function fail(message) {
  console.error(`generate-gap-reasons: ${message}`);
  process.exit(1);
}

const manifest = JSON.parse(readFileSync(MANIFEST_PATH, 'utf8'));
const checklistText = readFileSync(CHECKLIST_PATH, 'utf8');
const checklistIds = new Set(
  [...checklistText.matchAll(/"id": "(card-checklist:[^"]+)"/g)].map((m) => m[1]),
);

const entries = [];
for (const slot of manifest.gap ?? []) {
  entries.push({ slotId: slot.slotId, status: 'gap', reason: REASON_GAP });
}
for (const slot of manifest.held ?? []) {
  if (typeof slot.reason === 'string' && slot.reason.startsWith('host-pinned')) continue;
  entries.push({ slotId: slot.slotId, status: 'no-record', reason: REASON_NO_RECORD });
}

const gapCount = entries.filter((e) => e.status === 'gap').length;
const noRecordCount = entries.filter((e) => e.status === 'no-record').length;
if (gapCount !== 83) fail(`gap count is ${gapCount}, expected 83`);
if (noRecordCount !== 11) fail(`no-record count is ${noRecordCount}, expected 11`);
if (entries.length !== 94) fail(`total is ${entries.length}, expected 94`);
const seen = new Set();
for (const entry of entries) {
  if (seen.has(entry.slotId)) fail(`duplicate slotId ${entry.slotId}`);
  seen.add(entry.slotId);
  if (!checklistIds.has(entry.slotId)) fail(`slotId not in checklist: ${entry.slotId}`);
  if (entry.reason.length > 80) fail(`reason too long for ${entry.slotId}`);
}

entries.sort((a, b) => (a.slotId < b.slotId ? -1 : a.slotId > b.slotId ? 1 : 0));
const lines = entries.map(
  (e) => `  '${e.slotId}': { status: '${e.status}', reason: '${e.reason}' },`,
);
const header = `/**
 * GENERATED — do not edit by hand. Rebuild with:
 *   node scripts/generate-gap-reasons.mjs
 *
 * Why each unpinned checklist slot has no pin (94 of 480), from
 * scripts/fbrito-import-manifest.json (fbrito import, 2026-11-28):
 *   - gap (83): the community map shows the card, but no open
 *     dataset pairs a position to this slot.
 *   - no-record (11): no published position in any open dataset.
 * The 12 host-disagreement held entries are not here — their slots
 * keep their host pins. A slot leaves this file the moment it gains
 * a pin (re-run the generator after any re-import).
 * Counts: 94 unmapped slots — 83 gap + 11 no-record.
 */
export interface CardGapReason {
  status: 'gap' | 'no-record';
  reason: string;
}

export const CARD_GAP_REASONS: Readonly<Record<string, CardGapReason>> = {
${lines.join('\n')}
};

export const CARD_GAP_REASON_COUNT = ${entries.length};
`;
const check = process.argv.includes('--check');
if (check) {
  const current = readFileSync(OUT_PATH, 'utf8');
  if (current !== header) fail(`${OUT_PATH} is out of date — run without --check to regenerate`);
  console.log(`generate-gap-reasons: OK (${entries.length} reasons, 83 gap + 11 no-record)`);
} else {
  writeFileSync(OUT_PATH, header);
  console.log(`generate-gap-reasons: wrote ${entries.length} reasons to src/data/card-gap-reasons.generated.ts`);
}
