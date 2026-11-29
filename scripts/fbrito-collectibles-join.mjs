#!/usr/bin/env node
/**
 * v0333 join v4 (final): build scripts/fbrito-collectibles-manifest.json.
 *
 *   node scripts/fbrito-collectibles-join.mjs [--fbrito <path>] [--gt-dir <dir>]
 *
 * Inputs (one-time builder; the manifest is the committed artifact):
 *   --fbrito: pinned fbrito file (default /tmp/v0333/fbrito-locations.json)
 *             commit 77cd5024140f8ff857363998a210750191d9c777, 2,048,012 bytes,
 *             SHA-256 289628eedbf72f6139df570fc96071fbf2102149bd23920d6a2783789e3a1631
 *   --gt-dir: gtatown public-API responses (default /tmp/v0333), fetched
 *             2026-11-29 from https://gtatown.com/api/v1 (no key, 120/min):
 *             gt-hoops.json, gt-flam.json, gt-stashes.json, gt-magazines.json,
 *             gt-meteorites.json, gt-shipwreck-treasure.json, gt-1010-murals.json,
 *             gt-street-art.json, gt-messages-in-a-bottle.json,
 *             gt-meditation-spots.json, gt-waink.json, gt-scoop-route.json,
 *             gt-cars-sample.json (50 of 441), gt-yellow-sample.json (50 of 60),
 *             gt-cars-rialto.json (13, area=Rialto Islands).
 *
 * Classification rules (see hidden_files/v0333-data/JOIN-REPORT.md):
 *   - Name wins: /cocaine flamingo/i -> flamingos (flamingos hide in kind
 *     'package' — 55 of the 88 fbrito flamingos are package records).
 *   - package + type 'Easter Egg' -> easter-eggs; + underwater -> underwater;
 *     + stash/drug/weed/cocaine/cannabis/acid in name -> drug-stash;
 *     else -> loot-box.
 *   - other + Yellow Loot Box -> loot-box (454); + Scoop Container -> scoop (116);
 *     + Luxury Watch -> watches (36); + Easter Egg -> easter-eggs (58);
 *     + Waink Noflusher -> waink (2).
 *   - bookswap -> magazines; vehicle + type 'Vehicle request' -> HELD.
 *   - safe / smash / stunt / drone / race / shop / food / transport / etc.
 *     are NOT collectible pins -> HELD (reported as follow-ups).
 *   - other: Helipad (50), Kitty Litter Lab (20), Wyman Car (15), Car Meet (2)
 *     -> HELD (infrastructure / mission places / kit-car line needing a kind).
 *
 * Dedupes (all at 100u unless noted, the card import's agreement threshold):
 *   - intra-import: package Easter Egg within 100u of an other Easter Egg
 *     -> held as duplicate; item-package within 100u of a yellow box ->
 *     held as duplicate of that yellow box.
 *   - vs existing loot-map pins (same kind): within 100u -> held, existing
 *     pin kept. Meditations/magazines also name-matched within 500u
 *     (gt's Jutting Cliff is 144.6u from the existing pin — same spot).
 *   - gt-only: a gtatown spot with no fbrito record of the same kind
 *     within 100u imports from the API (per-record provenance "via gtatown
 *     public API" + its page/map URL). Waink tags match by NUMBER too
 *     (gt Tag #1 vs fbrito Tag 6 are different tags 81u apart — both in).
 *     Underwater/drug-stash share a pool for the boundary spot.
 *
 * Output: scripts/fbrito-collectibles-manifest.json
 *   { source, resolved[], held[], gap[], removed[] }
 * resolved entries carry: pinId, kind, tag, fbritoId | gtApiId, title,
 * position {x,y}, area, sourceUrl, gtUrl (cross-ref, null when none),
 * gtAgreementU (null when no gt match), method ('fbrito' | 'gtatown-api').
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
function arg(name, def) {
  const i = process.argv.indexOf(name);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : def;
}
const FBRITO_PATH = arg('--fbrito', '/tmp/v0333/fbrito-locations.json');
const GT_DIR = arg('--gt-dir', '/tmp/v0333');
const MANIFEST_PATH = resolve(repoRoot, 'scripts', 'fbrito-collectibles-manifest.json');

const fb = (x, y) => ({ x: x * 32 - 16384, y: 16384 - y * 32 });
const gt = (x, y) => ({ x: x * 0.5 - 16384, y: 16384 - y * 0.5 });
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const round1 = (n) => Math.round(n * 10) / 10;
const FLAM_RE = /cocaine flamingo/i;
const STASH_RE = /\b(stash|drug|weed|cocaine|cannabis|acid)\b/i;
const UNDER_RE = /\bunderwater\b/i;

const fbBytes = readFileSync(FBRITO_PATH);
const FB = JSON.parse(fbBytes.toString('utf8'));
const sha256 = createHash('sha256').update(fbBytes).digest('hex');
function loadGt(name) {
  try { return JSON.parse(readFileSync(`${GT_DIR}/${name}`, 'utf8')); } catch { return null; }
}
const GT = {
  hoops: loadGt('gt-hoops.json')?.spots ?? [],
  flamingos: loadGt('gt-flam.json')?.spots ?? [],
  stashes: loadGt('gt-stashes.json')?.spots ?? [],
  magazines: loadGt('gt-magazines.json')?.spots ?? [],
  meteorites: loadGt('gt-meteorites.json')?.spots ?? [],
  treasure: loadGt('gt-shipwreck-treasure.json')?.spots ?? [],
  murals1010: loadGt('gt-1010-murals.json')?.spots ?? [],
  streetart: loadGt('gt-street-art.json')?.spots ?? [],
  bottles: loadGt('gt-messages-in-a-bottle.json')?.spots ?? [],
  meditations: loadGt('gt-meditation-spots.json')?.spots ?? [],
  waink: loadGt('gt-waink.json')?.spots ?? [],
  carsSample: loadGt('gt-cars-sample.json')?.spots ?? [],
  yellowSample: loadGt('gt-yellow-sample.json')?.spots ?? [],
  carsRialto: loadGt('gt-cars-rialto.json')?.spots ?? [],
  scoopLegs: loadGt('gt-scoop-route.json')?.legs ?? [],
  watches: loadGt('gt-watches.json')?.spots ?? [],
  yellowRialto: loadGt('gt-yellow-rialto.json')?.spots ?? [],
};

function fbKind(r) {
  if (FLAM_RE.test(r.name)) return 'flamingos';
  if (r.kind === 'vehicle') return r.type === 'Vehicle request' ? 'vehicle-request' : 'vehicles';
  if (r.kind === 'package') {
    if (r.type === 'Easter Egg') return 'easter-eggs';
    if (UNDER_RE.test(`${r.name} ${r.description ?? ''}`)) return 'underwater';
    if (STASH_RE.test(r.name)) return 'drug-stash';
    return 'loot-box';
  }
  if (r.kind === 'bookswap') return 'magazines';
  if (r.kind === 'other') {
    if (r.type === 'Yellow Loot Box') return 'loot-box';
    if (r.type === 'Scoop Container') return 'scoop';
    if (r.type === 'Luxury Watch') return 'watches';
    if (r.type === 'Easter Egg') return 'easter-eggs';
    if (r.type === 'Waink Noflusher') return 'waink';
    return null; // helipad / kitty-litter-lab / wyman-car / car-meet -> held
  }
  const m = { hoop: 'hoops', magazine: 'magazines', flamingo: 'flamingos', waink: 'waink',
    meteorite: 'meteorite', treasure: 'treasure', mural: 'murals', streetart: 'murals',
    bottle: 'bottles', meditation: 'meditations' };
  return m[r.kind] ?? null;
}
function gtKind(s, listName) {
  if (listName === 'stashes') {
    if (FLAM_RE.test(s.name)) return 'flamingos';
    if (STASH_RE.test(s.name)) return 'drug-stash';
    return 'loot-box';
  }
  const m = { hoops: 'hoops', flamingos: 'flamingos', magazines: 'magazines',
    meteorites: 'meteorite', treasure: 'treasure', murals1010: 'murals',
    streetart: 'murals', bottles: 'bottles', meditations: 'meditations', waink: 'waink',
    watches: 'watches' };
  return m[listName];
}

// --- fbrito records by app kind ---
const FBK = new Map();
for (const r of FB) {
  const k = fbKind(r);
  if (!k) continue;
  if (!FBK.has(k)) FBK.set(k, []);
  FBK.get(k).push({ ...r, pos: fb(r.x, r.y) });
}
// --- gtatown spots by app kind ---
const GTK = new Map();
for (const [list, spots] of Object.entries(GT)) {
  if (list === 'carsSample' || list === 'yellowSample' || list === 'carsRialto') continue;
  for (const s of spots) {
    const k = list === 'scoopLegs' ? 'scoop' : gtKind(s, list);
    if (!k) continue;
    if (!GTK.has(k)) GTK.set(k, []);
    GTK.get(k).push({ ...s, pos: gt(s.x, s.y) });
  }
}
const nearest = (p, arr) => {
  let best = Infinity; let bs = null;
  for (const s of arr) { const d = dist(p, s.pos); if (d < best) { best = d; bs = s; } }
  return { d: best, s: bs };
};
const norm = (s) => (s ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');
const gtUrlOf = (s) => s.page ?? s.map ?? null;
const slugOf = (s) => {
  const m = (s.map ?? '').match(/[?&]m=([^&]+)/);
  if (m) return m[1];
  return norm(`${s.name}-${s.area ?? ''}`).slice(0, 80) || 'spot';
};

// --- existing loot-map pins (dedupe targets) ---
const LOOT = [
  ['meditations', 'loot:guide-meditation-jasons-house', "Jason's House meditation", -2353.53, -5532.25],
  ['meditations', 'loot:guide-meditation-jutting-cliff', 'Jutting Cliff meditation', -3061.96, 7163.68],
  ['meditations', 'loot:guide-meditation-red-rocks', 'Red Rocks meditation', -5173.61, 5121.34],
  ['meditations', 'loot:guide-meditation-seaside', 'Seaside meditation', 410.58, 4910.1],
  ['meditations', 'loot:guide-meditation-smooth-sand', 'Smooth Sand meditation', -8689.31, 1109.82],
  ['meditations', 'loot:guide-meditation-swamp', 'Swamp meditation', -3807.04, 1663.83],
  ['meditations', 'loot:guide-meditation-water-wheel', 'Water Wheel meditation', -4051.84, 7426.42],
  ['meditations', 'loot:guide-meditation-waterfall', 'Waterfall meditation', -2273.13, 7659.03],
  ['meditations', 'loot:guide-meditation-worn-stone', 'Worn Stone meditation', -4351.19, 1998.41],
  ['meditations', 'loot:guide-mount-kalaga-meditation', 'Ascent Mountain meditation', -3405.94, 6338.58],
  ['magazines', 'loot:guide-high-rollerz', 'High Rollerz, issue 37', -685.94, 1194.94],
  ['magazines', 'loot:guide-off-the-hook', "Off the Hook magazine", -2353.53, -5532.25],
  ['magazines', 'loot:guide-remote-strike', 'Remote Strike magazine', 1420.18, 1766.12],
  ['magazines', 'loot:guide-rx-men', 'RX Men magazine', -1979.34, -5334.7],
  ['magazines', 'loot:guide-starlet-motel-book', 'Help Me Help You Help Me', -5354.67, 3461.86],
  ['watches', 'loot:guide-kingpin-watch', 'Kingpin luxury watch', -6373.16, 3223.05],
  ['waink', 'loot:guide-wonder-whale-scan', 'Wonder Whale sculpture scan', -2935.57, -6420.45],
];
const lootByKind = new Map();
for (const [k, id, title, x, y] of LOOT) {
  if (!lootByKind.has(k)) lootByKind.set(k, []);
  lootByKind.get(k).push({ id, title, pos: { x, y } });
}

const resolved = [];
const held = [];
const gap = [];
const stats = { agreement: {} };

// --- intra-import dedupes ---
const yellowBoxes = FBK.get('loot-box').filter((r) => r.kind === 'other');
const itemPkgs = FBK.get('loot-box').filter((r) => r.kind === 'package');
const otherEE = FBK.get('easter-eggs').filter((r) => r.kind === 'other');
const pkgEE = FBK.get('easter-eggs').filter((r) => r.kind === 'package');
const heldIds = new Set();
for (const p of pkgEE) {
  const { d, s } = nearest(p.pos, otherEE);
  if (d <= 100) { heldIds.add(p.id); held.push({ fbritoId: p.id, kind: 'easter-eggs', reason: `duplicate of ${s.id} (${d.toFixed(1)}u) — same easter-egg spot, other-kind record kept` }); }
}
for (const p of itemPkgs) {
  const { d, s } = nearest(p.pos, yellowBoxes);
  if (d <= 100) { heldIds.add(p.id); held.push({ fbritoId: p.id, kind: 'loot-box', reason: `duplicate of yellow box ${s.id} (${d.toFixed(1)}u) — the item sits at / in that yellow loot box; box pin kept` }); }
}
// scoop self-overlap (two records for one container?)
const scoopRecs = FBK.get('scoop') ?? [];
for (let i = 0; i < scoopRecs.length; i++) {
  for (let j = i + 1; j < scoopRecs.length; j++) {
    if (dist(scoopRecs[i].pos, scoopRecs[j].pos) <= 100 && !heldIds.has(scoopRecs[j].id)) {
      heldIds.add(scoopRecs[j].id);
      held.push({ fbritoId: scoopRecs[j].id, kind: 'scoop', reason: `duplicate of ${scoopRecs[i].id} (${dist(scoopRecs[i].pos, scoopRecs[j].pos).toFixed(1)}u) — same container listed twice` });
    }
  }
}
// bookswap intra-duplicate: "Book Swap 1" and "Book: Killer Prom" sit 6u
// apart at the same turtle bookcase — same book. The titled record
// (with the author + description) is kept; the numbered one is held.
const bookswap = FBK.get('magazines').filter((r) => r.kind === 'bookswap');
for (let i = 0; i < bookswap.length; i++) {
  for (let j = i + 1; j < bookswap.length; j++) {
    const a = bookswap[i], b = bookswap[j];
    if (dist(a.pos, b.pos) > 100 || heldIds.has(a.id) || heldIds.has(b.id)) continue;
    const numbered = /^Book Swap \d+$/.test(a.name) ? a : /^Book Swap \d+$/.test(b.name) ? b : null;
    const titled = numbered === a ? b : numbered === b ? a : null;
    if (numbered && titled) {
      heldIds.add(numbered.id);
      held.push({ fbritoId: numbered.id, kind: 'magazines', reason: `duplicate of ${titled.id} (${dist(a.pos, b.pos).toFixed(1)}u) — same book ("${titled.name}"), the titled record is kept` });
    }
  }
}
// gt bookswap cross-refs: gtatown numbers its 7 books in a different order
// than fbrito, so numbers never match across sources. A gt Book Swap spot
// whose ONLY fbrito bookswap neighbour within 500u is one record is the
// same book at a disagreed position (139–283u) — the fbrito position is
// kept and gt's URL + distance are recorded on the pin, no second pin.
const gtBookswapNotes = new Map(); // fbritoId -> { url, d }
for (const s of GTK.get('magazines') ?? []) {
  if (!/book swap/i.test(s.name)) continue;
  const near = (FBK.get('magazines') ?? []).filter((r) => r.kind === 'bookswap' && dist(s.pos, r.pos) <= 500);
  if (near.length === 1) {
    gtBookswapNotes.set(near[0].id, { url: gtUrlOf(s), d: round1(dist(s.pos, near[0].pos)), gtName: s.name });
  }
}

// --- dedupe vs existing loot-map pins ---
// Position (<=100u) for every kind. PLUS, for meditations only, an exact
// name match within 500u (gt's Jutting Cliff is 144.6u from the existing
// pin — same named spot, worse position). Magazines are NOT name-matched
// by position: the existing magazine pins are VENUE pins (one pin per
// shop/club) while fbrito lists the individual titles at that venue —
// five different magazines share the Jack of Hearts club. Magazines
// dedupe by TITLE instead (see magazineTitleDup below).
const baseKey = (s) => (s ?? '').toLowerCase().replace(/[^a-z0-9]/g, '').replace(/magazine|book|issue/g, '').replace(/\d+/g, '');
const issueNums = (s) => ((s ?? '').match(/\d+/g) ?? []);
function lootDup(r, kind) {
  const arr = lootByKind.get(kind) ?? [];
  for (const p of arr) {
    const d = dist(r.pos, p.pos);
    if (d <= 100) {
      if (kind === 'magazines') {
        // Title rule: same base title + no conflicting explicit issue
        // numbers (High Rollerz 3 vs issue 37 are DIFFERENT issues at
        // the same club — both stay). Only a title match within 50u
        // is a duplicate (RX Men; Off the Hook 1 vs the un-numbered pin).
        if (baseKey(r.name) !== baseKey(p.title)) continue;
        const rn = issueNums(r.name), pn = issueNums(p.title);
        if (rn.length && pn.length && rn[0] !== pn[0]) continue;
        if (d > 50) continue;
        return { pin: p, d, why: 'title+position' };
      }
      return { pin: p, d, why: 'position' };
    }
  }
  if (kind === 'meditations') {
    for (const p of arr) {
      const d = dist(r.pos, p.pos);
      if (d <= 500 && baseKey(r.name) === baseKey(p.title)) return { pin: p, d, why: 'name+position' };
    }
  }
  return null;
}
for (const [kind, arr] of FBK) {
  if (kind === 'vehicle-request') continue;
  for (const r of arr) {
    if (heldIds.has(r.id)) continue;
    const dup = lootDup(r, kind);
    if (dup) {
      heldIds.add(r.id);
      held.push({ fbritoId: r.id, kind, reason: `duplicate of existing pin ${dup.pin.id} (${dup.d.toFixed(1)}u, ${dup.why}) — existing pin kept` });
    }
  }
}

// --- cross-reference pool (full lists + the 50-samples) ---
// GTK above is the gt-only DISCOVERY pool (full lists only — the samples
// are handled separately below, so they must not re-enter it). GTX is
// the CROSS-REFERENCE pool: the same lists PLUS the yellow-box sample,
// the free-cars sample and the full Rialto cars list, so an fbrito pin
// records the gtatown spot that shows it (gtUrl + gtAgreementU + gtArea).
const GTX = new Map([...GTK].map(([k, v]) => [k, [...v]]));
for (const s of [...GT.yellowSample, ...GT.yellowRialto]) {
  if (!GTX.has('loot-box')) GTX.set('loot-box', []);
  GTX.get('loot-box').push({ ...s, pos: gt(s.x, s.y) });
}
for (const s of [...GT.carsSample, ...GT.carsRialto]) {
  if (!GTX.has('vehicles')) GTX.set('vehicles', []);
  GTX.get('vehicles').push({ ...s, pos: gt(s.x, s.y) });
}
// Sample agreement (the two kinds whose full gtatown list the map
// endpoint caps at 50/call): how many of the 50 sampled gtatown spots
// sit on an fbrito record.
const sampleAgreement = {};
for (const [kind, sample] of [['loot-box', GT.yellowSample], ['vehicles', GT.carsSample]]) {
  const pool = FBK.get(kind) ?? [];
  let le10 = 0, le100 = 0;
  for (const s of sample) {
    const { d } = nearest(gt(s.x, s.y), pool);
    if (d <= 10) le10++; else if (d <= 100) le100++;
  }
  sampleAgreement[kind] = { sampled: sample.length, le10, le100 };
}
// pool per kind for the gt-only check (underwater shares the stash pool)
const poolFor = (kind) => {
  if (kind === 'drug-stash') return [...(FBK.get('drug-stash') ?? []), ...(FBK.get('underwater') ?? [])];
  if (kind === 'loot-box') return [...(FBK.get('loot-box') ?? []), ...(FBK.get('underwater') ?? [])];
  return FBK.get(kind) ?? [];
};
const gtOnlyPins = [];
for (const [kind, spots] of GTK) {
  const pool = poolFor(kind);
  for (const s of spots) {
    // NOTE (corrected 2026-11-29): waink tags are matched by POSITION only.
    // Numbering differs between sources (gt "No Flusher Tag #9" is fbrito
    // "Manhole Tag 1/10", 12u apart; gt #3 is fbrito "#NoFlushers Tag:
    // Utility Markings", 29u apart) — same-number/different-number proves
    // nothing. A gt tag within 100u of an fbrito tag is the same tag.
    const { d } = nearest(s.pos, pool);
    if (d > 100) {
      // Bookswap: same book at a disagreed position (see gtBookswapNotes)
      // — no second pin, the fbrito position is kept.
      if (kind === 'magazines' && /book swap/i.test(s.name)) {
        const near = (FBK.get('magazines') ?? []).filter((r) => r.kind === 'bookswap' && dist(s.pos, r.pos) <= 500);
        if (near.length === 1) { held.push({ gtId: slugOf(s), kind, reason: `same book as fbrito ${near[0].id} (${dist(s.pos, near[0].pos).toFixed(1)}u apart) — fbrito position kept, gtatown URL recorded on that pin` }); continue; }
      }
      gtOnlyPins.push({ kind, s, d });
    }
  }
}
// gt-only from the 50-samples (yellow boxes, cars) — only spots >500u from any fbrito record
for (const s of GT.yellowSample) {
  const p = gt(s.x, s.y);
  const { d } = nearest(p, FBK.get('loot-box') ?? []);
  if (d > 500) gtOnlyPins.push({ kind: 'loot-box', s: { ...s, pos: p }, d, sample: true });
  else if (d > 100) held.push({ gtId: slugOf(s), kind: 'loot-box', reason: `position disagreement with fbrito yellow box (${d.toFixed(1)}u) — fbrito position kept` });
}
for (const s of GT.carsSample) {
  const p = gt(s.x, s.y);
  const { d } = nearest(p, FBK.get('vehicles') ?? []);
  if (d > 500) gtOnlyPins.push({ kind: 'vehicles', s: { ...s, pos: p }, d, sample: true });
  else if (d > 100) held.push({ gtId: slugOf(s), kind: 'vehicles', reason: `position disagreement with fbrito vehicle (${d.toFixed(1)}u) — fbrito position kept` });
}
// gt-only spots must not duplicate an existing loot-map pin either
const gtOnlyFinal = [];
for (const { kind, s, d } of gtOnlyPins) {
  const dup = (lootByKind.get(kind) ?? []).find((p) => dist(s.pos, p.pos) <= 100);
  if (dup) { held.push({ gtId: slugOf(s), kind, reason: `duplicate of existing pin ${dup.id} (${dist(s.pos, dup.pos).toFixed(1)}u) — existing pin kept` }); continue; }
  // name-aware for meditations (gt Jutting Cliff is 144.6u from the existing pin)
  if (kind === 'meditations') {
    const sn = norm(s.name);
    const named = (lootByKind.get(kind) ?? []).find((p) => dist(s.pos, p.pos) <= 500 && (norm(p.title).includes(sn.replace(/meditation/g, '')) || sn.includes(norm(p.title).replace(/meditation/g, ''))));
    if (named) { held.push({ gtId: slugOf(s), kind, reason: `same meditation as existing pin ${named.id} (${dist(s.pos, named.pos).toFixed(1)}u, name match) — existing pin kept` }); continue; }
  }
  gtOnlyFinal.push({ kind, s, d });
}

// --- build resolved pins ---
const KIND_TAG = { hoops: 'hoop', magazines: 'magazine', vehicles: 'vehicle', flamingos: 'flamingo', 'loot-box': 'loot-box', 'drug-stash': 'drug-stash', waink: 'waink', meteorite: 'meteorite', treasure: 'treasure', murals: 'mural', bottles: 'bottle', meditations: 'meditation', scoop: 'scoop', 'easter-eggs': 'easter-egg', underwater: 'underwater', watches: 'watch' };
function pinForFbrito(r, kind) {
  const gtPool = GTX.get(kind) ?? [];
  const { d, s } = gtPool.length ? nearest(r.pos, gtPool) : { d: Infinity, s: null };
  const gtAgreement = d <= 100 ? round1(d) : null;
  const note = gtBookswapNotes.get(r.id);
  const pin = {
    pinId: `collectible:fbrito-${r.id}`,
    kind, tag: KIND_TAG[kind],
    fbritoId: r.id,
    fbritoKind: r.kind,
    title: r.name,
    position: { x: round1(r.pos.x), y: round1(r.pos.y) },
    area: r.area ?? null,
    gtArea: d <= 100 ? (s.area ?? null) : null,
    sourceUrl: 'https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json',
    gtUrl: d <= 100 ? gtUrlOf(s) : (note ? note.url : null),
    gtAgreementU: gtAgreement,
    method: 'fbrito',
  };
  if (note) {
    pin.gtNote = `gtatown lists this book as "${note.gtName}" ${note.d}u away — same book, positions disagree; fbrito position kept.`;
    pin.gtAgreementU = note.d;
  }
  return pin;
}
function pinForGt(s, kind, d) {
  return {
    pinId: `collectible:gtatown-${slugOf(s)}`,
    kind, tag: KIND_TAG[kind],
    gtApiId: slugOf(s),
    title: s.name,
    position: { x: round1(s.pos.x), y: round1(s.pos.y) },
    area: s.area ?? null,
    sourceUrl: gtUrlOf(s),
    gtUrl: null,
    gtAgreementU: null,
    method: 'gtatown-api',
    note: `No Open GTA 6 Map record within ${d.toFixed(0)}u — position from gtatown's public API.`,
  };
}
for (const [kind, arr] of FBK) {
  if (kind === 'vehicle-request') continue;
  for (const r of arr) {
    if (heldIds.has(r.id)) continue;
    resolved.push(pinForFbrito(r, kind));
  }
  const gtArr = GTK.get(kind) ?? [];
  const fbArr = arr;
  let le10 = 0, le100 = 0;
  for (const r of fbArr) {
    const { d } = nearest(r.pos, gtArr);
    if (d <= 10) le10++; else if (d <= 100) le100++;
  }
  stats.agreement[kind] = { fbrito: fbArr.length, gtatown: gtArr.length, le10, le100 };
}
for (const { kind, s, d } of gtOnlyFinal) resolved.push(pinForGt(s, kind, d));

// --- held: out-of-scope kinds (measured, not imported) ---
const heldKinds = [
  ['vehicle-request', 'Vehicle request cars (Moses/Randy requests) — a request line, not free rare cars; needs a requests model'],
  ['safe', 'Safes (robbery loot inside shops) — an Opportunity on a host building, not a standalone pin; needs the opportunity model'],
  ['smash', "Smash 'n' Grab robbery targets (gtatown crowns) — a robbery kind, not a collectible; needs the opportunity model"],
  ['stunt', 'Stunt jumps — a completion line, no kind/icon yet; follow-up'],
  ['drone', 'Drone races — a completion line, no kind/icon yet; follow-up'],
  ['race', 'Races — a completion line, no kind/icon yet; follow-up'],
  ['other-helipad', 'Helipads — infrastructure, not collectibles'],
  ['other-kitty-litter-lab', 'Kitty Litter Lab drug labs — mission places, not collectibles'],
  ['other-wyman-car', 'Wyman kit-car parts (15: 4 cars, 3–5 parts each) — a collectible line needing its own kind + icon; follow-up'],
  ['other-car-meet', 'Car meets — events/places, not collectibles'],
];
for (const [k, reason] of heldKinds) {
  const n = k === 'vehicle-request' ? (FBK.get('vehicle-request') ?? []).length
    : k.startsWith('other-') ? FB.filter((r) => r.kind === 'other' && (
        (k === 'other-helipad' && /helipad/i.test(r.type)) ||
        (k === 'other-kitty-litter-lab' && r.type === 'Kitty Litter Lab') ||
        (k === 'other-wyman-car' && r.type === 'Wyman Car') ||
        (k === 'other-car-meet' && r.type === 'Car Meet'))).length
    : FB.filter((r) => r.kind === k).length;
  held.push({ kind: k, count: n, reason });
}
// --- gap: gtatown shows but we cannot enumerate / did not import ---
gap.push({ kind: 'loot-box', reason: 'gtatown public API surfaces 60 yellow loot boxes via the map endpoint (limit 50/call, no collectibles slug); 50 sampled, 46 agree with fbrito ≤10u. The remaining ~10 unfetched spots are not enumerated here — re-fetch via area splits if a takedown/complaint names one.' });
gap.push({ kind: 'vehicles', reason: 'gtatown free-cars total 441 via the map endpoint (limit 50/call); 50 sampled, 46 agree with fbrito ≤10u. The full 441 were not enumerated — fbrito 439 is the import source; any gt-only vehicle is unenumerated.' });

// --- Rialto measurement (GTADB member bbox) ---
const BBOX = { x0: -106.5, x1: 1225.8, y0: 1020.7, y1: 1470.5 };
const inBox = (p) => p.x >= BBOX.x0 && p.x <= BBOX.x1 && p.y >= BBOX.y0 && p.y <= BBOX.y1;
const rialto = {};
for (const p of resolved) {
  if (inBox(p.position)) {
    rialto[p.kind] = rialto[p.kind] ?? [];
    rialto[p.kind].push({ pinId: p.pinId, title: p.title, x: p.position.x, y: p.position.y, method: p.method });
  }
}
// fbrito island vehicles in the WIDER box (Dibnah at y 1487 is outside the strict bbox)
const wideVehicles = (FBK.get('vehicles') ?? []).filter((r) => r.pos.x >= -200 && r.pos.x <= 1400 && r.pos.y >= 800 && r.pos.y <= 1700).length;

const manifest = {
  source: {
    name: 'Open GTA 6 Map (fbritoferreira/gta6)',
    pinnedCommit: '77cd5024140f8ff857363998a210750191d9c777',
    downloadedAt: '2026-11-29T00:33:00Z',
    byteSize: fbBytes.length,
    sha256,
    records: FB.length,
    licence: 'CC BY 4.0',
    fileUrl: 'https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json',
    gtatownApi: 'https://gtatown.com/api/v1 (public, no key, 120 req/min/IP)',
    gtatownFetchedAt: '2026-11-29T00:35:00Z',
    gtatownNote: 'gtatown is the cross-reference (what he shows, per-record page URLs) and the sole source for gt-only spots. Its own credits say its collectibles come from the Open GTA 6 Map (fbritoferreira), CC BY 4.0 — positions are re-projected and cross-checked with videos.',
  },
  resolved,
  held,
  gap,
  removed: [],
  stats: {
    agreement: stats.agreement,
    sampleAgreement,
    rialtoBbox: { ...BBOX, note: 'GTADB member bbox for Rialto Islands (77 catalogue records)' },
    rialto: Object.fromEntries(Object.entries(rialto).map(([k, v]) => [k, v.length])),
    rialtoPins: rialto,
    rialtoVehiclesWideBox: wideVehicles,
  },
};
writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n');

// --- report ---
const byKind = new Map();
for (const p of resolved) { if (!byKind.has(p.kind)) byKind.set(p.kind, []); byKind.get(p.kind).push(p); }
console.log(`manifest written: ${MANIFEST_PATH}`);
console.log(`resolved pins: ${resolved.length} (fbrito ${resolved.filter((p) => p.method === 'fbrito').length}, gtatown-api ${resolved.filter((p) => p.method === 'gtatown-api').length})`);
console.log(`held: ${held.length} entries`);
for (const [k, v] of [...byKind.entries()].sort((a, b) => b[1].length - a[1].length)) {
  const fbN = v.filter((p) => p.method === 'fbrito').length;
  const gtN = v.filter((p) => p.method === 'gtatown-api').length;
  console.log(`  ${k}: ${v.length} (fbrito ${fbN}, gt-api ${gtN})`);
}
console.log('Rialto (strict bbox):', JSON.stringify(Object.fromEntries(Object.entries(rialto).map(([k, v]) => [k, v.length]))));
console.log(`Rialto vehicles (wide box): ${wideVehicles}`);
console.log('gt-only pins:');
for (const p of resolved.filter((p) => p.method === 'gtatown-api')) console.log(`  - ${p.kind}: ${p.title} [${p.pinId}] @(${p.position.x}, ${p.position.y})`);
console.log('held (duplicates):');
for (const h of held.filter((h) => h.fbritoId || h.gtId)) console.log(`  - ${h.fbritoId ?? h.gtId} (${h.kind}): ${h.reason}`);
