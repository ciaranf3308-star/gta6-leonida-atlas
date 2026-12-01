#!/usr/bin/env node
/**
 * Build src/data/standouts.generated.ts from
 * hidden_files/vehicle-art-standouts/research.json (the parse of the
 * 281 gameta.gg Standout per-variant pages) + the base catalogue in
 * src/data/vehicles.generated.ts.
 *
 *   node scripts/build-standout-catalogue.mjs
 *
 * One record per Standout variant: id `standout:<slug>`, name, themed
 * group (one of the 25), the base model it is built on (every page
 * links it via "Based on"), maker, where-to-find (the page's own
 * line, verbatim), parked-spot count (null where the page publishes
 * none — a vague "Somewhere in …" area lead is not a count).
 *
 * registerable is the page's own "Registration" fact where the page
 * carries one (15 pages state "Can't register this vehicle" — all
 * 15 agree with their base model, 15/15), and DERIVED from the base
 * model everywhere else: the Standout pages publish no registration
 * fee and no sell value (no money paragraph at all). A Standout is
 * the same vehicle class as its base, registered the same way
 * (steal → Pay 'n' Spray tracker); a variant of a model the game
 * will not register (e.g. a Volatus helicopter) is not registerable
 * either. The 266 derived values are an in-game-verification
 * candidate, not a per-page fact — see
 * hidden_files/vehicle-art-standouts/COVERAGE.md.
 *
 * Names + facts only, transcribed from gameta.gg. GTADB / meowdb /
 * gtatown DATA was never imported. spawnPinIds stays empty: linking
 * the 439 fbrito standout-spawn pins to these 281 variants is a
 * separate mapping job (titles are approximate fbrito labels).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const RESEARCH_PATH = resolve(
  repoRoot,
  'hidden_files',
  'vehicle-art-standouts',
  'research.json',
);
const VEHICLES_PATH = resolve(repoRoot, 'src', 'data', 'vehicles.generated.ts');
const OUT_PATH = resolve(repoRoot, 'src', 'data', 'standouts.generated.ts');

const research = JSON.parse(readFileSync(RESEARCH_PATH, 'utf8'));
const vehiclesSrc = readFileSync(VEHICLES_PATH, 'utf8');

// The base catalogue is TS, not JSON — pull the three fields the
// derivation needs with a regex over its record literals.
const baseBySlug = new Map();
const recordRe =
  /\{\s*id: "vehicle:([^"]+)",\s*name: "((?:[^"\\]|\\.)*)",\s*maker: "((?:[^"\\]|\\.)*)",[\s\S]*?registerable: (true|false),/g;
let m;
while ((m = recordRe.exec(vehiclesSrc)) !== null) {
  baseBySlug.set(m[1], {
    name: JSON.parse(`"${m[2]}"`),
    maker: JSON.parse(`"${m[3]}"`),
    registerable: m[4] === 'true',
  });
}
if (baseBySlug.size !== 277) {
  console.error(`expected 277 base models, parsed ${baseBySlug.size}`);
  process.exit(1);
}

const esc = (s) => JSON.stringify(s);
const problems = [];
const rows = research.map((rec) => {
  const base = baseBySlug.get(rec.baseSlug);
  if (!base) {
    problems.push(`${rec.slug}: Based-on slug ${rec.baseSlug} is not a base model`);
  }
  if (base && base.name !== rec.baseName) {
    problems.push(
      `${rec.slug}: page base name ${JSON.stringify(rec.baseName)} != catalogue ${JSON.stringify(base.name)}`,
    );
  }
  const maker = rec.maker ?? base?.maker ?? null;
  if (!maker) problems.push(`${rec.slug}: no maker (page or base)`);
  // Page fact wins where it exists; otherwise the base derivation.
  // A page that says No while its base says Yes would be a real
  // conflict — flagged, page wins, and the build fails loudly.
  let registerable;
  let registerableSource;
  if (rec.registration === "Can't register this vehicle") {
    registerable = false;
    registerableSource = 'page';
    if (base && base.registerable) {
      problems.push(
        `${rec.slug}: page says can't-register but base ${rec.baseSlug} is registerable`,
      );
    }
  } else if (rec.registration != null) {
    problems.push(`${rec.slug}: unexpected Registration value ${JSON.stringify(rec.registration)}`);
    registerable = base ? base.registerable : false;
    registerableSource = 'derived-from-base';
  } else {
    registerable = base ? base.registerable : false;
    registerableSource = 'derived-from-base';
  }
  return {
    slug: rec.slug,
    name: rec.name,
    group: rec.group,
    baseModelId: base ? `vehicle:${rec.baseSlug}` : null,
    baseModelName: base?.name ?? rec.baseName,
    maker,
    registerable,
    registerableSource,
    whereToFind: rec.whereToFind,
    parkedSpots: rec.parkedSpots,
  };
});

const nonRegisterable = rows.filter((r) => !r.registerable).length;
const pageStatedNo = rows.filter((r) => r.registerableSource === 'page').length;
const groups = [...new Set(rows.map((r) => r.group))].sort();

const header = `/**
 * GENERATED — do not edit by hand. Rebuild with:
 *   node scripts/build-standout-catalogue.mjs
 * (from hidden_files/vehicle-art-standouts/research.json, the parse
 * of the 281 gameta.gg Standout per-variant pages, resolved against
 * the base catalogue in src/data/vehicles.generated.ts).
 *
 * The 281 Standout one-off variants of the in-game Progress >
 * Vehicles screen, in 25 themed groups (${groups.length} groups:
 * ${groups.join(', ')}). Standouts do NOT count toward the 100%
 * checklist; each is a one-off build of a base model at a fixed
 * spot, kept by registering it (needs a free garage slot).
 *
 * registerable is the page's own "Registration" fact where the page
 * carries one, else derived from the base model (see the builder
 * script). ${nonRegisterable} of the 281 are non-registerable
 * (${pageStatedNo} page-stated, the rest derived — all 15 page-stated
 * values agree with their base model).
 *
 * whereToFind is the per-variant page's own line, verbatim — never
 * a guessed pin. parkedSpots is the page's spot count, or null where
 * the page publishes none (a vague "Somewhere in …" area lead is
 * not a count). spawnPinIds stays empty: linking the 439 fbrito
 * standout-spawn pins to these variants is a separate mapping job.
 *
 * Names + facts only, transcribed from gameta.gg (Progress-menu
 * facts). GTADB / meowdb / gtatown DATA was never imported.
 */`;

// The row literals are built from JSON-escaped values so a name with
// an apostrophe (Moses' Sultan) or an accent (Übermacht) stays valid.
const rowLines = rows.map((r) => {
  const lines = [
    `    id: "standout:${r.slug}",`,
    `    name: ${esc(r.name)},`,
    `    group: ${esc(r.group)},`,
    `    baseModelId: ${r.baseModelId ? esc(r.baseModelId) : 'null'},`,
    `    baseModelName: ${esc(r.baseModelName)},`,
    `    maker: ${esc(r.maker)},`,
    `    registerable: ${r.registerable},`,
    `    whereToFind: ${esc(r.whereToFind)},`,
    `    parkedSpots: ${r.parkedSpots === null ? 'null' : r.parkedSpots},`,
    `    spawnPinIds: [],`,
    `    source: { title: "gameta.gg", url: "https://gameta.gg/gta6/vehicles/${r.slug}/" },`,
    `    evidence: 'guide',`,
  ];
  return `  {\n${lines.join('\n')}\n  },`;
});

const out = `${header}

/** One Standout one-off variant in the Progress > Vehicles list. */
export interface StandoutVehicle {
  id: string; // \`standout:<gameta.gg slug>\`
  name: string;
  /** One of the 25 themed groups (Ultra-Luxe, Street Racer, …). */
  group: string;
  /** The base model this variant is built on — every page links it. */
  baseModelId: string | null;
  baseModelName: string;
  maker: string;
  /** Page-stated ("Can't register this vehicle") or derived from the
   * base model — the pages publish no registration fee. */
  registerable: boolean;
  whereToFind: string;
  /** The page's parked-spot count, or null where it publishes none. */
  parkedSpots: number | null;
  /** fbrito standout-spawn pin ids — empty, linked in a later job. */
  spawnPinIds: string[];
  source: { title: string; url: string };
  /** 'guide' — Progress-menu-derived, never 'verified'. */
  evidence: 'guide';
}

export const STANDOUTS: StandoutVehicle[] = [
${rowLines.join('\n')}
];

export const STANDOUT_TOTAL = STANDOUTS.length;
`;

writeFileSync(OUT_PATH, out);
console.log(
  `wrote ${OUT_PATH}: ${rows.length} standouts, ${groups.length} groups, ` +
    `${nonRegisterable} non-registerable (${pageStatedNo} page-stated, ` +
    `${nonRegisterable - pageStatedNo} derived), ` +
    `${rows.filter((r) => r.baseModelId === null).length} without a base link`,
);
if (problems.length > 0) {
  console.log(`PROBLEMS (${problems.length}):`);
  for (const p of problems) console.log(` - ${p}`);
  process.exit(1);
}
