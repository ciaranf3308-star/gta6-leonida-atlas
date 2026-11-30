// Match the parsed meowdb rows to checklist slots.
//   node hidden_files/v0337-cardart/tools/match-meowdb.mjs
// Writes hidden_files/v0337-cardart/meowdb-mapping.json:
//   { slotId: { src, back, setId, person, tier, how, alt } }
//
// Passes, in order (a row maps at most once, a slot takes at most one row):
//   1. exact — (set, person, variant) all match.
//   2. tier-less-single-slot — the row names no tier and the person has
//      exactly one slot in the set.
//   3. red→deep-red alias — the row says Red and the set's slots have
//      Deep Red but no Red slot (GTADB/meowdb call the Deep Red card
//      "Red"; the Red extra is not a slot).
//   4. elimination — within one set, the row names a person and a tier
//      whose family (below) holds exactly one of that person's still-free
//      slots: the row is that slot's picture. This is how a Pink row
//      meets its Dusty Pink slot, a Blue row its Light Blue or Navy Blue
//      slot, and a Blau (filename) row its Navy Blue slot. The
//      exactly-one guard is the whole safety: a person with two free
//      slots in the same family never maps here.
// Tier families: red{red,deep-red,rot}, blue{blue,light-blue,
// navy-blue,blau}, pink{pink,dusty-pink}, orange{orange,bright-orange},
// yellow{yellow,gelb}, silver{silver,silber}, gold, bronze, green, teal,
// purple, standard.
// A wrong card's face on a slot is worse than an empty slot: anything
// still unmapped after pass 4 is reported and left unmapped, never guessed.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const laneDir = path.resolve(dir, '..');
const repoRoot = path.resolve(laneDir, '..', '..');

const { CARD_CHECKLIST_ITEMS } = await import(
  path.join(repoRoot, 'src', 'data', 'card-checklist.generated.ts')
);
const rows = JSON.parse(fs.readFileSync(path.join(laneDir, 'meowdb-rows.json'), 'utf8'));

const norm = (s) =>
  s
    .toLowerCase()
    .replace(/\$/g, '-')
    .replace(/\./g, '-')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

// Documented name-typo alias: meowdb writes "Maleek River" (caption AND
// filename); the checklist has "Maleek Rivers".
const PERSON_ALIAS = new Map([['maleek-river', 'maleek-rivers']]);
const personNorm = (p) => {
  const n = norm(p);
  return PERSON_ALIAS.get(n) ?? n;
};

const slots = CARD_CHECKLIST_ITEMS.filter((s) => s.checklistSlot);
const slotByKey = new Map(slots.map((s) => [`${s.setId}|${norm(s.person)}|${norm(s.variant)}`, s]));
const slotsBySetPerson = new Map();
for (const s of slots) {
  const k = `${s.setId}|${norm(s.person)}`;
  if (!slotsBySetPerson.has(k)) slotsBySetPerson.set(k, []);
  slotsBySetPerson.get(k).push(s);
}
const slotVariantsBySet = new Map();
for (const s of slots) {
  if (!slotVariantsBySet.has(s.setId)) slotVariantsBySet.set(s.setId, new Set());
  slotVariantsBySet.get(s.setId).add(norm(s.variant));
}

const FAMILIES = [
  ['red', 'deep-red', 'rot'],
  ['blue', 'light-blue', 'navy-blue', 'blau'],
  ['pink', 'dusty-pink'],
  ['orange', 'bright-orange'],
  ['yellow', 'gelb'],
  ['silver', 'silber'],
  ['gold'],
  ['bronze'],
  ['green'],
  ['teal'],
  ['purple'],
  ['standard'],
];
const familyOf = (v) => {
  const n = norm(v ?? '');
  for (const f of FAMILIES) if (f.includes(n)) return f[0];
  return n;
};

const taken = new Set();
const mapped = {};
const counts = { exact: 0, 'tier-less-single-slot': 0, 'red->deep-red': 0, elimination: 0 };
function claim(row, slot, how) {
  if (taken.has(slot.id)) throw new Error(`slot claimed twice: ${slot.id}`);
  taken.add(slot.id);
  mapped[slot.id] = {
    src: row.src,
    back: row.back,
    setId: row.setId,
    person: slot.person,
    tier: slot.variant,
    how,
    alt: row.alt,
  };
  counts[how]++;
}

// Pass 1: exact.
let pending = [];
for (const row of rows) {
  if (!row.tier) {
    pending.push(row);
    continue;
  }
  const slot = slotByKey.get(`${row.setId}|${personNorm(row.person)}|${norm(row.tier)}`);
  if (slot && !taken.has(slot.id)) claim(row, slot, 'exact');
  else pending.push(row);
}
// Pass 2: tier-less single slot.
let next = [];
for (const row of pending) {
  if (row.tier) {
    next.push(row);
    continue;
  }
  const candidates = slotsBySetPerson.get(`${row.setId}|${personNorm(row.person)}`) ?? [];
  if (candidates.length === 1 && !taken.has(candidates[0].id)) {
    claim(row, candidates[0], 'tier-less-single-slot');
  } else {
    next.push(row);
  }
}
pending = next;
// Pass 3: red → deep-red.
next = [];
for (const row of pending) {
  if (!row.tier || norm(row.tier) !== 'red') {
    next.push(row);
    continue;
  }
  const variants = slotVariantsBySet.get(row.setId) ?? new Set();
  if (variants.has('deep-red') && !variants.has('red')) {
    const slot = slotByKey.get(`${row.setId}|${personNorm(row.person)}|deep-red`);
    if (slot && !taken.has(slot.id)) {
      claim(row, slot, 'red->deep-red');
      continue;
    }
  }
  next.push(row);
}
pending = next;
// Pass 4: elimination within (set, person, tier family).
next = [];
for (const row of pending) {
  if (!row.tier) {
    next.push(row);
    continue;
  }
  const family = familyOf(row.tier);
  const cands = (slotsBySetPerson.get(`${row.setId}|${personNorm(row.person)}`) ?? []).filter(
    (s) => !taken.has(s.id) && familyOf(s.variant) === family,
  );
  if (cands.length === 1) {
    claim(row, cands[0], 'elimination');
  } else {
    next.push(row);
  }
}
pending = next;

console.log('mapped:', Object.keys(mapped).length, 'counts:', counts);
console.log('unmapped rows:', pending.length);
for (const r of pending) console.log('  UNMAPPED:', r.src, '||', r.alt);
const bySet = new Map();
for (const id of Object.keys(mapped)) {
  const setId = id.split(':')[1];
  bySet.set(setId, (bySet.get(setId) ?? 0) + 1);
}
for (const [s, n] of [...bySet.entries()].sort()) console.log(`  ${s}: ${n}`);
fs.writeFileSync(path.join(laneDir, 'meowdb-mapping.json'), JSON.stringify(mapped, null, 2) + '\n');
console.log('wrote meowdb-mapping.json');
