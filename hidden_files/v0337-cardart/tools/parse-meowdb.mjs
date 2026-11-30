// Parse the saved NiaMeowDB cards page (sources/meowdb-cards.html) into
// image rows: one per card picture on the page.
//   node hidden_files/v0337-cardart/tools/parse-meowdb.mjs
// Writes hidden_files/v0337-cardart/meowdb-rows.json.
//
// Row images are the 360×480 card shots plus the 12 Backyard Wrestling
// shots (500px, "X's Backyard Wrestling card."). Section figures
// (1280×720, "Holding the … card") are NOT rows — they are handled
// separately in build-mapping.mjs. The two Leroy Rook loot images
// (front/back with no tier) are NOT rows either: the front duplicates
// the Leroy Rook Silver row image and the back names no variant, so
// neither can be mapped to a slot.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const laneDir = path.resolve(dir, '..');
const html = fs.readFileSync(path.join(laneDir, 'sources', 'meowdb-cards.html'), 'utf8');

const SET_BY_NAME = new Map(
  Object.entries({
    'vice city narcos': 'vice-city-narcos',
    'los santos pounders': 'los-santos-pounders',
    'the legends of ratface': 'the-legends-of-ratface',
    'los santos corkers': 'los-santos-corkers',
    'vice city manatees': 'vice-city-manatees',
    'los santos panic': 'los-santos-panic',
    "right wing: america's hero": 'right-wing-americas-hero',
    'ed comics universe': 'ed-comics-universe',
    'backyard wrestling': 'backyard-wrestling',
    'vice city club de fútbol': 'vice-city-club-de-futbol',
    'liberty city wrath': 'liberty-city-wrath',
    'liberty city swingers': 'liberty-city-swingers',
  }),
);

// German menu tiers as they appear in filenames.
const TIER_BY_FILENAME = new Map(
  Object.entries({
    blau: 'Blue',
    silber: 'Silver',
    rot: 'Red',
    gelb: 'Yellow',
  }),
);
const TIER_SLUGS = [
  'deep-red',
  'light-blue',
  'navy-blue',
  'dusty-pink',
  'bright-orange',
  'silver',
  'bronze',
  'gold',
  'blue',
  'red',
  'pink',
  'orange',
  'yellow',
  'green',
  'teal',
  'purple',
  'white',
  'maroon',
  'standard',
];
const TIER_DISPLAY = new Map(
  TIER_SLUGS.map((s) => [s, s.replace(/(^|-)(\w)/g, (_, p, c) => (p ? ' ' : '') + c.toUpperCase())]),
);

function tierFromFilename(src) {
  const base = src.split('/').pop().replace(/\.webp$/, '');
  for (const slug of TIER_SLUGS) {
    if (base.endsWith(`-${slug}`)) return TIER_DISPLAY.get(slug);
  }
  const last = base.split('-').pop();
  if (TIER_BY_FILENAME.has(last)) return TIER_BY_FILENAME.get(last);
  return null;
}

const decode = (s) => s.replace(/&#x27;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"');

const rows = [];
const imgRe = /<img[^>]*src="([^"]+)"[^>]*alt="([^"]*)"[^>]*>/g;
for (const m of html.matchAll(imgRe)) {
  const [, src, rawAlt] = m;
  const tag = m[0];
  const width = (tag.match(/width="(\d+)"/) || [])[1];
  const alt = decode(rawAlt);
  const isRow = width === '360' || (width === '500' && /'s Backyard Wrestling card\./.test(alt));
  if (!isRow) continue;
  const back = /seen from the back|back held up/i.test(alt);
  let setId = null;
  let person = null;
  let tier = null;
  let tierSource = null;
  const backyard = alt.match(/^(.+?)'s Backyard Wrestling card\./);
  // Some alts say "The front of the X card …" (Collections-menu shot)
  // or "The back of the X card …" — the person still follows.
  const card = alt.match(/^The (?:front of the |back of the )?(.+?)(?: \(([^)]+)\))? card from (.+?)[.,]/);
  if (backyard) {
    person = backyard[1];
    setId = 'backyard-wrestling';
  } else if (card) {
    person = card[1];
    tier = card[2] ?? null;
    const rawSetName = card[3].toLowerCase();
    // "the Los Santos Pounders" is an article; "The Legends of Ratface"
    // keeps its The. Try the full name first, then without a leading the.
    setId = SET_BY_NAME.get(rawSetName) ?? SET_BY_NAME.get(rawSetName.replace(/^the /, '')) ?? null;
    if (!setId) throw new Error(`unknown set in alt: ${alt}`);
  } else {
    throw new Error(`unparsable row alt: ${alt} (${src})`);
  }
  if (tier) {
    tierSource = 'alt';
  } else {
    tier = tierFromFilename(src);
    if (tier) tierSource = 'filename';
  }
  rows.push({ src, alt, setId, person, tier, tierSource, back });
}

console.log(`rows: ${rows.length} (backs: ${rows.filter((r) => r.back).length})`);
const bySet = new Map();
for (const r of rows) bySet.set(r.setId, (bySet.get(r.setId) ?? 0) + 1);
for (const [s, n] of [...bySet.entries()].sort()) console.log(`  ${s}: ${n}`);
fs.writeFileSync(path.join(laneDir, 'meowdb-rows.json'), JSON.stringify(rows, null, 2) + '\n');
console.log('wrote meowdb-rows.json');
