// Merge the mapping (provenance) with the download manifest (bytes +
// sha256) into the repo manifest scripts/card-art-manifest.json, the
// source of truth for scripts/build-card-art.mjs and
// scripts/remove-card-art.mjs.
//   node hidden_files/v0337-cardart/tools/merge-manifest.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const laneDir = path.resolve(dir, '..');
const repoRoot = path.resolve(laneDir, '..', '..');

const { records, skipped } = JSON.parse(fs.readFileSync(path.join(laneDir, 'MAPPING.json'), 'utf8'));
const { manifest, failed } = JSON.parse(fs.readFileSync(path.join(laneDir, 'MANIFEST.json'), 'utf8'));
if (failed.length > 0) throw new Error(`download had failures: ${failed.join(', ')}`);
if (manifest.length !== records.length) {
  throw new Error(`manifest ${manifest.length} != mapping ${records.length}`);
}
const byKey = new Map(manifest.map((m) => [`${m.slotId}|${m.view}`, m]));
const resolved = records.map((r) => {
  const dl = byKey.get(`${r.slotId}|${r.view}`);
  if (!dl) throw new Error(`no download record for ${r.slotId} ${r.view}`);
  if (dl.localFile !== r.localFile) throw new Error(`localFile mismatch for ${r.slotId}`);
  return {
    slotId: r.slotId,
    setId: r.setId,
    person: r.person,
    variant: r.variant,
    view: r.view,
    source: r.source,
    sourceSite: r.sourceSite,
    sourcePage: r.sourcePage,
    imageUrl: r.imageUrl,
    localFile: r.localFile,
    how: r.how,
    note: r.note ?? '',
    bytes: dl.bytes,
    sha256: dl.sha256,
    format: dl.format,
  };
});
const out = {
  generated: '2026-11-30',
  override:
    'Rockstar-owned gameplay screenshots bundled in this personal app under the owner override (2026-11-30, "Yes, scrape and bundle them anyway"); never licensed, never verified.',
  resolved,
  removed: [],
  skipped,
};
fs.writeFileSync(
  path.join(repoRoot, 'scripts', 'card-art-manifest.json'),
  JSON.stringify(out, null, 2) + '\n',
);
console.log(`wrote scripts/card-art-manifest.json: ${resolved.length} resolved, ${skipped.length} skipped/unmapped recorded`);
