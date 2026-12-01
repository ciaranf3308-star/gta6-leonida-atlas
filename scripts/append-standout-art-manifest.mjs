#!/usr/bin/env node
/**
 * Append the 281 Standout picture records to
 * scripts/vehicle-art-manifest.json (the SAME manifest the 277 base
 * models live in — one pipeline, one takedown script).
 *
 *   node scripts/append-standout-art-manifest.mjs
 *
 * Reads hidden_files/vehicle-art-standouts/research.json (og:image
 * per variant) and the staged originals under
 * hidden_files/vehicle-art-standouts/staged/ (bytes + sha256 — the
 * staged file must be byte-identical to the bundled file under
 * public/assets/vehicles/). Refuses to run if any staged file is
 * missing or mismatched, or if the manifest already holds a
 * `standout:` record. Re-runnable only after a manual manifest
 * revert — appending twice would duplicate records.
 *
 * After this, run scripts/build-vehicle-art.mjs to regenerate
 * src/data/vehicle-art.generated.ts (558 coverage).
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const RESEARCH_PATH = resolve(
  repoRoot,
  'hidden_files',
  'vehicle-art-standouts',
  'research.json',
);
const MANIFEST_PATH = resolve(repoRoot, 'scripts', 'vehicle-art-manifest.json');

const research = JSON.parse(readFileSync(RESEARCH_PATH, 'utf8'));
const manifest = JSON.parse(readFileSync(MANIFEST_PATH, 'utf8'));
const resolved = manifest.resolved ?? [];

if (resolved.some((r) => r.itemId.startsWith('standout:'))) {
  console.error('manifest already holds standout: records — refusing to append twice');
  process.exit(1);
}

const sha256 = (path) =>
  createHash('sha256').update(readFileSync(path)).digest('hex');

const records = [];
const problems = [];
for (const rec of research) {
  const staged = resolve(
    repoRoot,
    'hidden_files',
    'vehicle-art-standouts',
    'staged',
    `${rec.slug}.webp`,
  );
  const bundled = resolve(repoRoot, 'public', 'assets', 'vehicles', `${rec.slug}.webp`);
  if (!existsSync(staged)) {
    problems.push(`${rec.slug}: no staged file`);
    continue;
  }
  if (!existsSync(bundled)) {
    problems.push(`${rec.slug}: no bundled file`);
    continue;
  }
  const stagedHash = sha256(staged);
  if (stagedHash !== sha256(bundled)) {
    problems.push(`${rec.slug}: staged/bundled bytes differ`);
    continue;
  }
  const bytes = readFileSync(staged).length;
  records.push({
    itemId: `standout:${rec.slug}`,
    kind: 'standout',
    title: rec.name,
    view: 'front',
    sourceSite: 'gameta.gg',
    sourcePage: rec.sourcePage,
    imageUrl: rec.ogImage,
    localFile: `public/assets/vehicles/${rec.slug}.webp`,
    how: 'page-hero',
    note: `Studio render from the variant's own gameta.gg page (og:image / hero image, alt 'GTA 6 ${rec.name}'). 512x256 webp, original file, no crop/recolour. Faint gameta watermark baked into the source image, bundled as-is.`,
    bytes,
    sha256: stagedHash,
    format: 'webp',
  });
}

if (problems.length > 0) {
  console.log(`PROBLEMS (${problems.length}):`);
  for (const p of problems) console.log(` - ${p}`);
  process.exit(1);
}
if (records.length !== 281) {
  console.error(`expected 281 standout records, built ${records.length}`);
  process.exit(1);
}

manifest.resolved = [...resolved, ...records];
writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n');
console.log(`appended ${records.length} standout records (manifest now ${manifest.resolved.length} resolved)`);
