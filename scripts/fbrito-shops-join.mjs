#!/usr/bin/env node
/**
 * v0.33.5 shops join: build scripts/fbrito-shops-manifest.json.
 *
 *   node scripts/fbrito-shops-join.mjs [--fbrito <path>] [--gt-dir <dir>]
 *
 * Inputs (one-time builder; the manifest is the committed artifact):
 *   --fbrito: pinned fbrito file (default ~/workspace/fbrito-pinned/locations.json)
 *             commit 77cd5024140f8ff857363998a210750191d9c777, 2,048,012 bytes,
 *             SHA-256 289628eedbf72f6139df570fc96071fbf2102149bd23920d6a2783789e3a1631
 *   --gt-dir: gtatown public-API responses (default ~/workspace/fbrito-pinned/gt-shops),
 *             fetched 2026-11-30 from https://gtatown.com/api/v1 (no key, 120/min):
 *             gt-barber.json + gt-hair_20salon.json (18 each, full), gt-pawn_20shop.json
 *             (24, full), gt-ammu-nation.json (24, full), gt-shoe_20store.json (16, full),
 *             gt-tattoo.json (11, full), gt-clothing_20store.json (50 of 69, capped),
 *             gt-gas_20station.json (50 of 57, capped), gt-restaurant.json (50 of 539,
 *             capped), gt-bar.json + gt-nightclub.json (50 of 196, capped),
 *             gt-convenience-store.json (50 of 72, capped), gt-liquor-store.json (14, full),
 *             gt-electronics.json (24, full), gt-mod-shop.json (14, full),
 *             gt-pay-n-spray.json (19, full), gt-car-wash.json (9, full),
 *             gt-vehicle-rental.json (8, full), gt-arcade.json (31, full),
 *             gt-pool.json (33, full), gt-mini-golf.json (5, full),
 *             gt-comics.json (50 of 94, capped).
 *
 * The answer to the user's question ("why are we missing the shops?"):
 * the shop data was sitting in this same pinned file all along — kinds
 * shop 504, food 449, store 87, fence 33, bank 25, arcade 51 — marked
 * "not collectibles (catalogue kinds)" by the v0.33.4 lane, which imported
 * ONLY the collectible kinds. A SCOPE gap, not a data gap. GTADB barely
 * lists shops either (2 of 24 gun shops, 2 of 84 clothing stores have a
 * GTADB record). This lane imports the shop kinds now.
 *
 * Classification (kind + type -> app kind / layer / tags / family / group):
 *   shop Ammu-Nation      -> weapons / shops-weapons / #guns
 *   shop Clothes shop     -> clothes / shops-style / #clothes
 *   shop Hair salon       -> hair-salon / shops-style / #hair
 *   shop Shoe shop        -> shoe-shop / shops-style / #shoes
 *   shop Tattoo parlour   -> tattoo / shops-style / #tattoos
 *   shop Gas station      -> gas-station / shops-vehicles / #gas
 *   shop Electronics      -> electronics / shops-food / #electronics
 *   shop Car wash         -> car-wash / shops-vehicles / #carwash
 *   shop Vehicle rental   -> vehicle-rental / shops-vehicles / retail
 *   shop Mod shop         -> mod-shop / shops-vehicles / #modshop
 *   food Street food      -> street-food / shops-food / #vendor
 *   food Bar              -> bar / shops-food / #bar
 *   food Cafe Takeout / Café and takeout / Food and drink
 *                         -> restaurant / shops-food / restaurant
 *   food Nightclub        -> nightclub / shops-food / #nightclub
 *   store Convenience store -> convenience-store / shops-food / #supermarket
 *   store Liquor store    -> liquor-store / shops-food / #liquor
 *   fence Pay 'n' Spray   -> pay-n-spray / shops-vehicles / #pay'n'spray
 *   fence Fence           -> pawn-shop / shops-pawn / #fence + retail
 *   arcade Arcade         -> arcade / activities-arcade / (kind tag only)
 *   arcade Pool           -> pool / activities-arcade / (kind tag only)
 *   arcade Mini golf      -> mini-golf / activities-arcade / (kind tag only)
 * Every shop pin carries one SHOP_TAGS member so the game-db 'shop'
 * opportunity fires; arcade/pool/mini-golf carry NO shop tag — the
 * opportunity model has no 'activity' kind, and a wrong 'shop'
 * opportunity would be worse than none. No imported pin carries
 * 'enterable': fbrito never states enterability per shop, so no
 * robbery-shop / interior opportunity derives from these pins (the
 * game-db smash-grabs derivation stays importComplete: false).
 *
 * fence = pawn — verified from the record names/descriptions, not the
 * kind field: "Vice City Pawn", "La Perle Pawn Shop", "Hamlet Pawn",
 * "Salton Pawn Shop", "Brian's Lockup" ("Brian will pay for any
 * narcotics, jewelry and marked bills"), "Dorado Pawn Shop" (gtatown:
 * "Smash 'n' Grab… Pawn shop that buys collectibles, like cards,
 * doubloons and meteorites"). The 14 Fence-type records are the pawn
 * shops; the other 19 fence records are Pay 'n' Spray garages.
 *
 * Barbers are NOT a gap: 18 hair salons in fbrito (Sara's Unisex Salon,
 * Kurt's Barber Shop, Crosstown Cutz, Clip & Fade, Captain Starlings
 * Barber Shop…); haircut-003 does not exist (ids skip it). "A1 Fashions",
 * "We Have Shoes" and "The Old Mill Barber Shop" are GTADB-only and
 * already in the app.
 *
 * Dedupes (all at 100u unless noted — the card import's agreement
 * threshold; fbrito gx = x*32-16384, gy = 16384-y*32):
 *   Pass 1 — exact name: same normalized name as a GTADB place.
 *     <=100u -> HOLD (existing pin stays). 100-1000u -> HOLD as a
 *     position disagreement (The Atoll, 150.5u). >1000u -> IMPORT with
 *     an area suffix (chain/generic name, different place: Zekes Gadgets
 *     4421.8u, Liquor Store 1728.2u).
 *   Pass 2 — substring name: one normalized name contains the other
 *     (min 6 chars), <=100u, nearest candidate wins. HOLD unless the
 *     record is a different opportunity at the same building:
 *     - pool / arcade / mini-golf -> KEEP (an activity at a venue is
 *       never the venue itself; the exact pass already held true
 *       duplicates like Frontier Adventure Golf = L3785).
 *     - the GTADB place is a VENUE (hotel / racetrack / leisure tags,
 *       or the name contains Hotel) -> KEEP, unless the fbrito name
 *       minus the venue name is only area words (then HOLD).
 *     - the GTADB place's family is known (exact-pass family, tags, or
 *       the name itself): same family or same shop group -> HOLD;
 *       a different group -> KEEP (a bar at a clothes shop is a
 *       different business; a bar at a restaurant is the same venue).
 *     - family unknown: the remainder after removing the GTADB name
 *       and the record's own area: only kind words (bar, restaurant,
 *       cafe, shop, store, salon, market, club, pub, grill, diner)
 *       -> HOLD; a facility word (poolside, outdoor, lobby, picnic,
 *       deli, coffee, pool, rentals, bbq, gas) -> KEEP; default HOLD.
 *   Pass 3 — intra-import: same normalized name + <=25u -> hold the
 *     later record as a duplicate of the earlier one.
 *   Banks (22) -> HELD as a class: every one matches a loot-map bank
 *     job with a near-constant offset (dx -1..-10, dy +142..+152 —
 *     a systematic conversion offset, not 13 disagreements) and the
 *     app already shows them as "Bank jobs & vaults". The 3 bank-kind
 *     ATMs are held with the shop-kind ATMs.
 *   ATM (158 + 3) and EV charger (89) -> HELD as a class: utility,
 *     not shops — 250 utility pins would flood the map. Vehicle
 *     request (3) -> HELD: a request line, same as the vehicles lane.
 *   weapon kind (212, all "Weapon pickup") -> NOT imported in this
 *     lane: free weapons in the world, not gun shops (gun shops are
 *     Ammu-Nation in kind shop). Named follow-up.
 *
 * gtatown cross-reference: per family, the nearest gt spot <=100u AND
 * name-agreeing (a shared >=4-char token, or a generic gt name like
 * "Restaurant · Shore Dr") carries gtUrl + gtAgreementU. gt-only: a
 * genuine gt shop spot (the file's own filter — no ATMs, loot boxes,
 * safes, gun-store or backdoor-hobo entries) with no fbrito record of
 * the same family within 100u, no GTADB place of the same family
 * within 100u, and the nearest same-family fbrito record >200u away
 * imports from the API (method 'gtatown-api', per-record provenance
 * "via gtatown public API" + its page/map URL). 100-200u stays held
 * as a disagreement (Lou's Restaurant 120u, Bite (Hamlet) 129u).
 *
 * Output: scripts/fbrito-shops-manifest.json
 *   { source, resolved[], held[], gap[], removed[] }
 * resolved entries carry: pinId, kind, layerId, tag, fbritoId | gtApiId,
 * fbritoKind, title, position {x,y}, area, sourceUrl, gtUrl, gtAgreementU,
 * method ('fbrito' | 'gtatown-api'), note (when the decision needs one).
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
const FBRITO_PATH = arg(
  '--fbrito',
  '/home/hatch/workspace/fbrito-pinned/locations.json',
);
const GT_DIR = arg('--gt-dir', '/home/hatch/workspace/fbrito-pinned/gt-shops');
const MANIFEST_PATH = resolve(repoRoot, 'scripts', 'fbrito-shops-manifest.json');
const GTADB_PATH = resolve(
  repoRoot,
  'public/assets/street-leonida/maps/gtadb-landmarks-2e9e194.json',
);

const FBRITO_COMMIT = '77cd5024140f8ff857363998a210750191d9c777';
const FBRITO_SHA256 =
  '289628eedbf72f6139df570fc96071fbf2102149bd23920d6a2783789e3a1631';
const FBRITO_URL = `https://github.com/fbritoferreira/gta6/blob/${FBRITO_COMMIT}/public/data/locations.json`;

const fb = (x, y) => ({ x: x * 32 - 16384, y: 16384 - y * 32 });
const gt = (x, y) => ({ x: x * 0.5 - 16384, y: 16384 - y * 0.5 });
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const round1 = (n) => Math.round(n * 10) / 10;

// Normalised name: lowercase, accents stripped, non-alphanumerics
// collapsed, leading "the" dropped. Matches the v0.33.4 join's rule.
const norm = (s) =>
  (s ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/^the\s+/, '')
    .replace(/[^a-z0-9]/g, '');

// ---------------------------------------------------------------- source
const fbBytes = readFileSync(FBRITO_PATH);
const fbSha = createHash('sha256').update(fbBytes).digest('hex');
if (fbSha !== FBRITO_SHA256) {
  throw new Error(
    `fbrito SHA mismatch: got ${fbSha}, want ${FBRITO_SHA256} — re-fetch at the pinned commit only`,
  );
}
const FB = JSON.parse(fbBytes.toString('utf8'));
const gtadb = JSON.parse(readFileSync(GTADB_PATH, 'utf8'));

const loadGt = (name) => {
  try {
    return JSON.parse(readFileSync(`${GT_DIR}/${name}`, 'utf8'));
  } catch {
    return null;
  }
};

// ------------------------------------------------------- classification
// family: the shop family (for dedupe + cross-ref pools).
// group: the Map Index group the family files under (shopMapIndex) —
// 'weapons' | 'style' | 'vehicles' | 'food-drink' | 'pawn' | 'arcade'.
// tags: [kind tag (singular, for icon resolution), GTADB-style shop tag].
// Arcade / pool / mini-golf carry NO shop tag: the opportunity model
// has no 'activity' kind and a wrong 'shop' opportunity is worse
// than none.
const CLASSIFY = {
  'shop::Ammu-Nation': { kind: 'weapons', layerId: 'shops-weapons', tags: ['weapons', '#guns'], family: 'weapons', group: 'weapons' },
  'shop::Clothes shop': { kind: 'clothes', layerId: 'shops-style', tags: ['clothes', '#clothes'], family: 'clothes', group: 'style' },
  'shop::Hair salon': { kind: 'hair-salon', layerId: 'shops-style', tags: ['hair-salon', '#hair'], family: 'hair', group: 'style' },
  'shop::Shoe shop': { kind: 'shoe-shop', layerId: 'shops-style', tags: ['shoe-shop', '#shoes'], family: 'shoes', group: 'style' },
  'shop::Tattoo parlour': { kind: 'tattoo', layerId: 'shops-style', tags: ['tattoo', '#tattoos'], family: 'tattoo', group: 'style' },
  'shop::Gas station': { kind: 'gas-station', layerId: 'shops-vehicles', tags: ['gas-station', '#gas'], family: 'gas', group: 'vehicles' },
  'shop::Electronics': { kind: 'electronics', layerId: 'shops-food', tags: ['electronics', '#electronics'], family: 'electronics', group: 'food-drink' },
  'shop::Car wash': { kind: 'car-wash', layerId: 'shops-vehicles', tags: ['car-wash', '#carwash'], family: 'car-wash', group: 'vehicles' },
  'shop::Vehicle rental': { kind: 'vehicle-rental', layerId: 'shops-vehicles', tags: ['vehicle-rental', 'retail'], family: 'vehicle-rental', group: 'vehicles' },
  'shop::Mod shop': { kind: 'mod-shop', layerId: 'shops-vehicles', tags: ['mod-shop', '#modshop'], family: 'mod', group: 'vehicles' },
  'food::Street food': { kind: 'street-food', layerId: 'shops-food', tags: ['street-food', '#vendor'], family: 'street-food', group: 'food-drink' },
  'food::Bar': { kind: 'bar', layerId: 'shops-food', tags: ['bar', '#bar'], family: 'bar', group: 'food-drink' },
  'food::Café and takeout': { kind: 'restaurant', layerId: 'shops-food', tags: ['restaurant'], family: 'restaurant', group: 'food-drink' },
  'food::Cafe Takeout': { kind: 'restaurant', layerId: 'shops-food', tags: ['restaurant'], family: 'restaurant', group: 'food-drink' },
  'food::Food and drink': { kind: 'restaurant', layerId: 'shops-food', tags: ['restaurant'], family: 'restaurant', group: 'food-drink' },
  'food::Nightclub': { kind: 'nightclub', layerId: 'shops-food', tags: ['nightclub', '#nightclub'], family: 'nightclub', group: 'food-drink' },
  'store::Convenience store': { kind: 'convenience-store', layerId: 'shops-food', tags: ['convenience-store', '#supermarket'], family: 'convenience', group: 'food-drink' },
  'store::Liquor store': { kind: 'liquor-store', layerId: 'shops-food', tags: ['liquor-store', '#liquor'], family: 'liquor', group: 'food-drink' },
  'fence::Pay \'n\' Spray': { kind: 'pay-n-spray', layerId: 'shops-vehicles', tags: ['pay-n-spray', "#pay'n'spray"], family: 'pay-n-spray', group: 'vehicles' },
  'fence::Fence': { kind: 'pawn-shop', layerId: 'shops-pawn', tags: ['pawn-shop', '#fence', 'retail'], family: 'pawn', group: 'pawn' },
  'arcade::Arcade': { kind: 'arcade', layerId: 'activities-arcade', tags: ['arcade'], family: 'arcade', group: 'arcade' },
  'arcade::Pool': { kind: 'pool', layerId: 'activities-arcade', tags: ['pool'], family: 'pool', group: 'arcade' },
  'arcade::Mini golf': { kind: 'mini-golf', layerId: 'activities-arcade', tags: ['mini-golf'], family: 'mini-golf', group: 'arcade' },
};

// Held as a class (not per-record dedupe). The reason is recorded once
// per record in `held` so the manifest is a complete account.
const HELD_CLASS = {
  'shop::ATM': 'utility, not a shop — 158 ATMs would flood the map (follow-up if he wants them)',
  'shop::EV charger': 'utility, not a shop — 89 EV chargers would flood the map (follow-up if he wants them)',
  'shop::Vehicle request': 'a request line, not a shop — same hold as the vehicles lane',
  'bank::Bank': 'already covered — every one matches a loot-map bank job with a near-constant offset (dx -1..-10, dy +142..+152), a systematic conversion offset; the app shows them as "Bank jobs & vaults"',
  'bank::ATM': 'utility, not a shop — held with the shop-kind ATMs',
  // The 7 'Comics' records are NOT shops: their names are publication
  // titles ("Special Friends Force", "The Johnsons", "Ed Comics Universe
  // comics (magazine racks)") and the same spots are already in the app
  // as magazine pins from the v0.33.4 import (comics-008 = magazine-077
  // at 2.2u, comics-009 = magazine-063 at 3.2u). Held with the nearest
  // magazine pin named in the reason (computed below from the v0.33.4
  // manifest), not imported as shops.
  'shop::Comics': 'not a shop — a comic-book / magazine-rack spot; see the nearest magazine pin in the reason',
};
const SHOP_KINDS = ['shop', 'food', 'store', 'fence', 'bank', 'arcade'];

// ------------------------------------------------------------ GTADB side
const SHOP_TAGS = ['retail', 'restaurant', '#gas', '#supermarket', '#clothes', '#hair', '#guns', '#food', '#vendor', '#electronics', '#shoes', '#tattoos', '#fastfood', '#bar', '#stripclub', '#nightclub', '#modshop', "#pay'n'spray", '#drinks', '#carwash', '#bikeshop', '#liquor', '#pharmacy'];
const STYLE_SHOP_TAGS = ['#clothes', '#shoes', '#tattoos', '#hair'];
const ROBBABLE_SHOP_TAGS = ['retail', '#supermarket', '#gas', '#food', '#vendor', 'restaurant', '#bar', '#liquor', '#pharmacy'];

const places = gtadb.landmarks.map((l) => ({
  id: l.id,
  name: (l.inGameAddress ?? '').split(',')[0].trim(),
  tags: l.tags ?? [],
  pos: l.inGameCoordinates
    ? { x: l.inGameCoordinates[0], y: l.inGameCoordinates[1] }
    : null,
}));
const byNormName = new Map();
for (const p of places) {
  const n = norm(p.name);
  if (!n) continue;
  if (!byNormName.has(n)) byNormName.set(n, []);
  byNormName.get(n).push(p);
}

// GTADB tag -> shop family (the same vocabulary kindForPlace will use).
const TAG_FAMILY = {
  '#clothes': 'clothes', '#hair': 'hair', '#guns': 'weapons', '#gas': 'gas',
  '#food': 'restaurant', '#fastfood': 'restaurant', restaurant: 'restaurant',
  '#bar': 'bar', '#nightclub': 'nightclub', '#stripclub': 'nightclub',
  '#supermarket': 'convenience', '#liquor': 'liquor', '#electronics': 'electronics',
  '#shoes': 'shoes', '#tattoos': 'tattoo', '#modshop': 'mod',
  "#pay'n'spray": 'pay-n-spray', '#carwash': 'car-wash', '#vendor': 'street-food',
  '#fence': 'pawn', '#pharmacy': 'pharmacy', '#drinks': 'bar', '#bikeshop': 'vehicle-rental',
};
const FAMILY_GROUP = {
  weapons: 'weapons', clothes: 'style', hair: 'style', shoes: 'style', tattoo: 'style',
  gas: 'vehicles', mod: 'vehicles', 'pay-n-spray': 'vehicles', 'car-wash': 'vehicles', 'vehicle-rental': 'vehicles',
  restaurant: 'food-drink', 'street-food': 'food-drink', bar: 'food-drink', nightclub: 'food-drink',
  convenience: 'food-drink', liquor: 'food-drink', electronics: 'food-drink', comics: 'food-drink', pharmacy: 'food-drink',
  pawn: 'pawn', arcade: 'arcade', pool: 'arcade', 'mini-golf': 'arcade',
};
function gtadbFamily(p) {
  for (const t of p.tags) if (TAG_FAMILY[t]) return TAG_FAMILY[t];
  const n = norm(p.name);
  if (n.includes('gasstation')) return 'gas';
  if (n.includes('pawnshop')) return 'pawn';
  if (n.includes('barber') || n.includes('hairsalon')) return 'hair';
  if (n.includes('ammunation')) return 'weapons';
  if (n.includes('liquor')) return 'liquor';
  if (n.includes('hotel')) return 'hotel';
  if (p.tags.includes('retail')) return 'retail';
  return 'unknown';
}
// A GTADB place that already files as a shop pin (STYLE / robbable /
// any SHOP_TAGS member) — the uncertainty flag is ignored: an
// unconfirmed Xero is still the same gas station.
function gtadbIsShopPin(p) {
  if (p.tags.some((t) => STYLE_SHOP_TAGS.includes(t))) return true;
  if (p.tags.includes('enterable') && ROBBABLE_SHOP_TAGS.some((t) => p.tags.includes(t))) return true;
  return SHOP_TAGS.some((t) => p.tags.includes(t));
}
// A big venue that contains facilities (a bar / pool / deli inside it
// is a different opportunity, not the venue itself).
function gtadbIsVenue(p) {
  return (
    p.tags.includes('hotel') ||
    p.tags.includes('#racetrack') ||
    p.tags.includes('leisure') ||
    /hotel/i.test(p.name)
  );
}

const AREA_WORDS = new Set([
  'vicecity', 'vicebeach', 'vicedale', 'downtown', 'crosstown', 'rockridge',
  'hamlet', 'capri', 'caprisouth', 'caprinorth', 'portgellhorn', 'gellhorn',
  'oceanbeach', 'oceanbeacheast', 'waningsands', 'keylento', 'southside',
  'south', 'north', 'east', 'west', 'watsonbay', 'ambrosia', 'leonard',
  'mariana', 'salton', 'yorktown', 'redwood', 'chatfield', 'vice', 'keys',
  'leonida', 'kelly', 'county', 'vicecity', 'downtown', 'uptown',
]);
const KIND_WORDS = new Set([
  'bar', 'restaurant', 'cafe', 'shop', 'store', 'salon', 'market', 'club',
  'pub', 'grill', 'diner', 'eatery', 'bakery',
]);
const FACILITY_WORDS = new Set([
  'poolside', 'outdoor', 'lobby', 'picnic', 'deli', 'coffee', 'pool',
  'rentals', 'bbq', 'gas', 'waterside',
]);
const DESCRIPTOR_WORDS = new Set(['the', 'waterside']);

// Remainder of the fbrito name after removing the GTADB name and the
// record's own area: split into words (de-normalised by spacing).
function remainderWords(fbName, gtName, fbArea) {
  let rest = norm(fbName);
  const g = norm(gtName);
  if (g && rest.startsWith(g)) rest = rest.slice(g.length);
  else if (g && rest.includes(g)) rest = rest.replace(g, '');
  // The normalised form lost word boundaries; rebuild from the raw name.
  const raw = fbName
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/^the\s+/, '');
  const gtRaw = gtName
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/^the\s+/, '');
  let words = raw.split(' ').filter(Boolean);
  const gtWords = gtRaw.split(' ').filter(Boolean);
  // Remove the GTADB name's words (in order, once).
  let gi = 0;
  words = words.filter((w) => {
    if (gi < gtWords.length && w === gtWords[gi]) {
      gi += 1;
      return false;
    }
    return true;
  });
  const areaWords = (fbArea ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean);
  words = words.filter((w) => !AREA_WORDS.has(w) && !areaWords.includes(w));
  return { words, normRest: rest };
}

// ------------------------------------------------------------ join state
const resolved = [];
const held = [];
const seenPinIds = new Set();
const knownFamily = new Map(); // GTADB id -> fbrito family (pass 1)

function hold(r, reason) {
  held.push({ fbritoId: r.id, kind: r.kind, type: r.type, name: r.name, reason });
}
function pinIdFor(r) {
  return `shop:fbrito-${r.id}`;
}

// Pass 1 — exact name vs GTADB.
const shopRecords = FB.filter((r) => SHOP_KINDS.includes(r.kind));
const importable = [];
for (const r of shopRecords) {
  const key = `${r.kind}::${r.type}`;
  if (HELD_CLASS[key]) {
    hold(r, HELD_CLASS[key]);
    continue;
  }
  const cls = CLASSIFY[key];
  if (!cls) {
    hold(r, `no classification for kind "${r.kind}" type "${r.type}" — not a shop kind in this lane`);
    continue;
  }
  if (!Number.isFinite(r.x) || !Number.isFinite(r.y)) {
    hold(r, 'no position in the fbrito record — stays unmapped, named in the manifest');
    continue;
  }
  importable.push({ r, cls, pos: fb(r.x, r.y) });
}

for (const { r, cls, pos } of importable) {
  const n = norm(r.name);
  const cands = (byNormName.get(n) ?? [])
    .filter((p) => p.pos)
    .map((p) => ({ p, d: dist(pos, p.pos) }))
    .sort((a, b) => a.d - b.d);
  if (cands.length === 0) continue;
  const { p, d } = cands[0];
  if (d <= 100) {
    hold(r, `duplicate of ${p.id} "${p.name}" (${round1(d)}u) — existing pin stays`);
    knownFamily.set(p.id, cls.family);
  } else if (d <= 1000) {
    hold(r, `position disagreement with ${p.id} "${p.name}" (${round1(d)}u) — same name, too far to be the same place, too close to import blind; held, named here`);
  } else {
    // Chain / generic name, a different place: import with an area suffix.
    importable.find((x) => x.r === r).areaSuffix = true;
  }
}

// Pass 2 — substring name vs GTADB (nearest candidate wins).
for (const item of importable) {
  const { r, cls, pos } = item;
  if (held.some((h) => h.fbritoId === r.id)) continue;
  const n = norm(r.name);
  if (n.length < 6) continue;
  let best = null;
  for (const p of places) {
    if (!p.pos) continue;
    const pn = norm(p.name);
    if (pn.length < 6) continue;
    if (!(n.includes(pn) || pn.includes(n))) continue;
    const d = dist(pos, p.pos);
    if (d > 100) continue;
    if (!best || d < best.d) best = { p, d };
  }
  if (!best) continue;
  const { p, d } = best;
  // Rule 1: an activity at a venue is never the venue itself.
  if (cls.group === 'arcade') continue;
  const gFamily = knownFamily.get(p.id) ?? gtadbFamily(p);
  const isVenue = gtadbIsVenue(p);
  const { words } = remainderWords(r.name, p.name, r.area);
  const meaningful = words.filter((w) => !DESCRIPTOR_WORDS.has(w));
  const hasFacility = meaningful.some((w) => FACILITY_WORDS.has(w));
  const onlyKindOrArea = meaningful.length === 0 || meaningful.every((w) => KIND_WORDS.has(w));
  let decision;
  if (isVenue) {
    decision = meaningful.length === 0 ? 'hold' : 'keep';
  } else if (gFamily === 'retail' || gFamily === 'unknown') {
    decision = hasFacility ? 'keep' : 'hold';
  } else if (gFamily === cls.family || FAMILY_GROUP[gFamily] === cls.group) {
    decision = 'hold';
  } else {
    decision = 'keep';
  }
  if (decision === 'hold') {
    hold(
      r,
      `duplicate of ${p.id} "${p.name}" (${round1(d)}u, ${gFamily === 'unknown' ? 'name match' : `same ${FAMILY_GROUP[gFamily] ?? gFamily} family`}) — existing pin stays`,
    );
    if (gFamily !== 'unknown' && gFamily !== 'retail') knownFamily.set(p.id, gFamily);
  } else {
    item.nearGtadb = { id: p.id, name: p.name, d: round1(d) };
  }
}

// Pass 3 — intra-import dedupe (same name + same family + <=25u).
// A bar and a pool table sharing a venue name ("Tiki Touchdown",
// 10.1u apart) are two different opportunities at one building, not
// a duplicate — the family gate keeps both.
const kept = [];
for (const item of importable) {
  const { r, cls, pos } = item;
  if (held.some((h) => h.fbritoId === r.id)) continue;
  const dup = kept.find(
    (k) =>
      k.cls.family === cls.family &&
      norm(k.r.name) === norm(r.name) &&
      dist(k.pos, pos) <= 25,
  );
  if (dup) {
    hold(r, `duplicate of ${dup.r.id} "${dup.r.name}" in this import (${round1(dist(dup.pos, pos))}u) — first record kept`);
    continue;
  }
  kept.push(item);
}

// The 7 'Comics' records are held by class above (not shops). Name
// the nearest v0.33.4 magazine pin in each reason, so the hold is
// checkable: comics-008 sits 2.2u from magazine-077, comics-009 3.2u
// from magazine-063 — the same magazine-rack spots, already in the app.
try {
  const v0334 = JSON.parse(
    readFileSync(resolve(repoRoot, 'scripts', 'fbrito-collectibles-manifest.json'), 'utf8'),
  );
  const mags = v0334.resolved.filter((p) => p.kind === 'magazines');
  for (const h of held) {
    if (h.type !== 'Comics') continue;
    const rec = FB.find((x) => x.id === h.fbritoId);
    if (!rec) continue;
    const p = fb(rec.x, rec.y);
    const near = mags
      .map((m) => ({ m, d: dist(p, m.position) }))
      .sort((a, b) => a.d - b.d)[0];
    h.reason = near
      ? `${h.reason} — nearest magazine pin ${near.m.pinId.replace('collectible:fbrito-', '')} (${round1(near.d)}u), the same magazine-rack spot already in the app`
      : `${h.reason} — no magazine pin within 500u, but the name is a publication title, not a shop`;
  }
} catch {
  // The v0.33.4 manifest is absent (fresh checkout without it) — the
  // class hold above still stands; the reasons just lack the pin id.
}
// Per family: the gt files to search + a spot filter (the map endpoint
// is fuzzy — a "bar" query returns ATMs and loot boxes; a "pawn shop"
// query returns safes, gun stores and loot boxes at pawn shops).
const GT_FILES = {
  hair: ['gt-barber.json', 'gt-hair_20salon.json'],
  weapons: ['gt-ammu-nation.json'],
  shoes: ['gt-shoe_20store.json'],
  tattoo: ['gt-tattoo.json'],
  clothes: ['gt-clothing_20store.json'],
  gas: ['gt-gas_20station.json'],
  restaurant: ['gt-restaurant.json'],
  'street-food': ['gt-restaurant.json'],
  // The bar list and the pool list overlap: gt-pool.json holds the
  // poolside bars ("Bar · Akio Hotel Poolside Bar") as well as the
  // swimming pools. Only "Bar ·" spots count for the bar family.
  bar: ['gt-bar.json', 'gt-pool.json'],
  nightclub: ['gt-nightclub.json'],
  convenience: ['gt-convenience-store.json'],
  liquor: ['gt-liquor-store.json'],
  electronics: ['gt-electronics.json'],
  'car-wash': ['gt-car-wash.json'],
  'vehicle-rental': ['gt-vehicle-rental.json'],
  mod: ['gt-mod-shop.json'],
  'pay-n-spray': ['gt-pay-n-spray.json'],
  pawn: ['gt-pawn_20shop.json'],
  // gtatown's arcade list is per-CABINET ("Arcade · Bang For Your Buck,
  // by Josefina") — the same thing as fbrito's per-cabinet arcade
  // records, so the cross-ref is cabinet-to-cabinet. The comics list
  // is NOT here: gt-comics.json returns magazines and books (94 total,
  // zero with "comic" in the name) — the fbrito 'Comics' records are
  // the same magazine-rack spots, held, not shops.
  arcade: ['gt-arcade.json'],
  pool: ['gt-pool.json'],
  'mini-golf': ['gt-mini-golf.json'],
};
const gtSpotsByFamily = new Map();
for (const [family, files] of Object.entries(GT_FILES)) {
  const spots = [];
  const seenMap = new Set(); // bar + nightclub (and barber + hair salon)
  // are the same list under two queries — dedupe by map URL.
  for (const f of files) {
    const data = loadGt(f);
    if (!data) continue;
    for (const s of data.spots ?? []) {
      if (seenMap.has(s.map)) continue;
      seenMap.add(s.map);
      spots.push({ ...s, pos: gt(s.x, s.y), file: f, total: data.total });
    }
  }
  gtSpotsByFamily.set(family, spots);
}
function gtSpotIsShop(family, s) {
  const name = s.name ?? '';
  if (/atm/i.test(name) || /loot box/i.test(name)) return false;
  // The fuzzy lists mix kinds: the "pool" list is swimming pools, pool
  // tables, pool bars, a cocaine stash and a meteorite; the "bar" list
  // holds ATMs; the "pawn shop" list holds safes and gun stores; the
  // "vehicle rental" list holds rentable vehicles; the "mini golf" list
  // holds a WAiNK curiosity; the "restaurant" list holds street vendors.
  // Each family only accepts the spots that ARE that kind of shop.
  if (family === 'pool') {
    return /^pool table/i.test(name) || /opponent pool/i.test(name);
  }
  if (family === 'bar') {
    // Spots from gt-pool.json are only bars when the name says so
    // ("Bar · Akio Hotel Poolside Bar"); a bare "Purkiss Pool" in that
    // file is a swimming pool, not a bar.
    if (s.file === 'gt-pool.json' && !/^bar ·/i.test(name)) return false;
    if (/^pool\b/i.test(name) || /swimming/i.test(name)) return false;
    if (/bag of cocaine/i.test(name) || /meteorite/i.test(name)) return false;
    return true;
  }
  if (family === 'vehicle-rental') {
    return /^vehicle rental/i.test(name);
  }
  if (family === 'mini-golf') {
    return /^mini golf/i.test(name);
  }
  if (family === 'pawn') {
    if (/safe\b/i.test(name) && !/pawn/i.test(name.replace(/safe/i, ''))) return false;
    if (/gun store/i.test(name) || /backdoor hobo/i.test(name)) return false;
    if (!/pawn/i.test(name)) return false;
  }
  if (family === 'restaurant' && /^street vendor/i.test(name)) return false;
  if (family === 'street-food' && !/^street vendor/i.test(name)) return false;
  if (family === 'bar' && /^restaurant\b/i.test(name)) return false;
  return true;
}
// Word tokens of a name (split BEFORE normalising — the old version
// normalised first, which fused "Sara's Unisex Salon" into one token
// and agreed with nothing).
function wordsOf(s) {
  return (s ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean);
}
const NAME_STOP = new Set(['the', 'and', 'for', 'with', 'shop', 'store']);
function meaningfulTokens(s) {
  return wordsOf(s).filter(
    (w) => w.length >= 4 && !NAME_STOP.has(w) && !AREA_WORDS.has(w),
  );
}
// The gt name minus its family prefix ("Restaurant ·", "Bar ·",
// "Pool table ·", "Arcade ·", "Electronics ·", "Vehicle rental ·",
// "Car wash ·", "Mini golf ·") — the remainder is the distinguishing
// name. A spot whose remainder has no meaningful token is generic
// ("Restaurant · Shore Dr", "Car Wash", "Pawn Shop") and agrees with
// any same-family record at the position.
function gtRemainderTokens(gtName) {
  const n = (gtName ?? '').replace(
    /^(restaurant|bar|pool table|arcade|electronics|vehicle rental|car wash|mini golf|pawn shop|gas station|convenience store|liquor store|mod shop|pay 'n' spray|tattoo|shoe store|clothing store|hair salon|barber)\s*[·\-–:]\s*/i,
    '',
  );
  return meaningfulTokens(n);
}
// Name agreement: a shared >=4-char token, or a generic gt name.
function nameAgrees(fbName, gtName) {
  const fb = new Set(meaningfulTokens(fbName));
  const gtW = gtRemainderTokens(gtName);
  if (gtW.length === 0) return true;
  return gtW.some((t) => fb.has(t));
}
// Two gt spots are the same shop when their remainder token sets agree
// (ignoring word order and the word "shop"/"store") — catches the
// electronics bare-name duplicates ("Game Horde" = "Electronics · Game
// Horde"), the priced LomBike duplicate, and "Pawn Shop White Sand
// Jewelry" = "White Sand Jewelry Pawn".
function gtSameName(a, b) {
  const ta = new Set(gtRemainderTokens(a));
  const tb = new Set(gtRemainderTokens(b));
  if (ta.size === 0 || tb.size === 0) return false;
  if (ta.size !== tb.size) return false;
  for (const t of ta) if (!tb.has(t)) return false;
  return true;
}

// gt lists repeat the same shop under two names ("Game Horde" and
// "Electronics · Game Horde", "LomBike Rental" and "LomBike Rental
// ($5)", three generic "Car Wash" entries beside the named washes).
// Within a family, a spot within 100u of an already-kept spot with
// the same name (or a generic name) is the same shop listed twice —
// drop it. Two genuinely different neighbouring shops keep their own
// names, so they survive.
for (const [family, spots] of gtSpotsByFamily) {
  const ranked = [...spots].sort(
    (a, b) => gtRemainderTokens(b.name).length - gtRemainderTokens(a.name).length,
  );
  const keptSpots = [];
  for (const s of ranked) {
    const dup = keptSpots.find(
      (k) =>
        dist(s.pos, k.pos) <= 100 &&
        (gtSameName(s.name, k.name) || gtRemainderTokens(s.name).length === 0),
    );
    if (!dup) keptSpots.push(s);
  }
  gtSpotsByFamily.set(family, keptSpots);
}

const gtAgreement = {};
for (const item of kept) {
  const { r, cls, pos } = item;
  const spots = (gtSpotsByFamily.get(cls.family) ?? []).filter((s) =>
    gtSpotIsShop(cls.family, s),
  );
  let best = null;
  for (const s of spots) {
    const d = dist(pos, s.pos);
    if (d > 100) continue;
    if (!nameAgrees(r.name, s.name)) continue;
    if (!best || d < best.d) best = { s, d };
  }
  if (best) {
    item.gtUrl = best.s.map;
    item.gtAgreementU = round1(best.d);
    gtAgreement[cls.family] = (gtAgreement[cls.family] ?? 0) + 1;
  }
}

// gt-only: a genuine gt shop spot with no fbrito record of the same
// family within 100u, no GTADB place of the same family within 100u,
// and the nearest same-family fbrito record >200u away.
const gtOnly = [];
const fbritoByFamily = new Map();
for (const { r, cls, pos } of importable) {
  if (!fbritoByFamily.has(cls.family)) fbritoByFamily.set(cls.family, []);
  fbritoByFamily.get(cls.family).push({ r, pos });
}
const gtOnlyDecisions = [];
const seenGtOnlyMap = new Set(); // one gt spot, one pin — bar + nightclub
// are the same list, so a spot can qualify under two families.
for (const [family, spots] of gtSpotsByFamily) {
  const cls0 = Object.values(CLASSIFY).find((c) => c.family === family);
  if (!cls0) continue;
  for (const s of spots.filter((x) => gtSpotIsShop(family, x))) {
    if (seenGtOnlyMap.has(s.map)) continue;
    seenGtOnlyMap.add(s.map);
    const fbPool = fbritoByFamily.get(family) ?? [];
    const nearFb = fbPool
      .map(({ r, pos }) => ({ r, d: dist(s.pos, pos) }))
      .sort((a, b) => a.d - b.d)[0];
    if (nearFb && nearFb.d <= 100) continue;
    const nearGtadb = places
      .filter((p) => p.pos && (knownFamily.get(p.id) ?? gtadbFamily(p)) === family)
      .map((p) => ({ p, d: dist(s.pos, p.pos) }))
      .sort((a, b) => a.d - b.d)[0];
    if (nearGtadb && nearGtadb.d <= 100) {
      gtOnlyDecisions.push({
        name: s.name, family, nearestGtadb: `${nearGtadb.p.id} "${nearGtadb.p.name}"`,
        decision: `already in the app — ${round1(nearGtadb.d)}u from GTADB ${nearGtadb.p.id} "${nearGtadb.p.name}" (same family)`,
      });
      continue;
    }
    const slug = (s.map ?? '').split('m=')[1] ?? s.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    // Cross-family name check: a gt spot with the same name as an
    // fbrito record of the SAME GROUP nearby is the same venue filed
    // under a different kind (gtatown calls Tiki Touchdown a restaurant,
    // fbrito calls it a bar — 5.4u apart, same food-drink group; the bar
    // pin stays, no second pin). A different group is a different
    // opportunity at the same building — Zenon's Pawn Shop holds an
    // Ammu-Nation (weapons) AND a pawn shop (pawn), so the pawn pin
    // imports with a note naming the venue-mate.
    const allFb = shopRecords.map((r) => ({ r, pos: fb(r.x, r.y) }));
    const nearSameName = allFb
      .filter(({ r }) => {
        const a = norm(s.name);
        const b = norm(r.name);
        return a.length >= 6 && b.length >= 6 && (a.includes(b) || b.includes(a));
      })
      .map(({ r, pos }) => ({ r, d: dist(s.pos, pos) }))
      .sort((a, b) => a.d - b.d)[0];
    const sameGroup =
      nearSameName &&
      (CLASSIFY[`${nearSameName.r.kind}::${nearSameName.r.type}`]?.group ??
        FAMILY_GROUP[CLASSIFY[`${nearSameName.r.kind}::${nearSameName.r.type}`]?.family ?? '']) ===
        FAMILY_GROUP[family];
    if (nearSameName && nearSameName.d <= 1000 && sameGroup) {
      gtOnlyDecisions.push({
        name: s.name, family, nearestFbrito: `${nearSameName.r.id} "${nearSameName.r.name}" [${nearSameName.r.kind}/${nearSameName.r.type}]`,
        decision: `held — the same venue as fbrito ${nearSameName.r.id} "${nearSameName.r.name}" (${round1(nearSameName.d)}u), filed under a different kind in the same group by the other source`,
      });
      continue;
    }
    const venueMate =
      nearSameName && nearSameName.d <= 100
        ? `Shares the venue with ${nearSameName.r.id} "${nearSameName.r.name}" (${nearSameName.r.kind}/${nearSameName.r.type}, ${round1(nearSameName.d)}u) — a different opportunity at the same building.`
        : null;
    if (nearFb && nearFb.d <= 200) {
      gtOnlyDecisions.push({
        name: s.name, family, nearestFbritoU: round1(nearFb.d),
        decision: 'held — position disagreement (100-200u from the nearest fbrito record of the same family)',
      });
      continue;
    }
    // (The same-name check above already covers every family, so the
    // old same-family name check is gone — a name match in any family
    // within 1000u holds the spot.)
    // One gt shop, one pin: two gt spots with the same remainder name
    // at the SAME position ("Pawn Shop White Sand Jewelry" / "White
    // Sand Jewelry Pawn") are the same shop listed twice. Directional
    // qualifiers at different positions are different spots — the two
    // Leaf Links restaurants sit 216u apart, so both import.
    if (
      gtOnly.some(
        (g) =>
          g.layerId === cls0.layerId &&
          gtSameName(g.title, s.name) &&
          dist(s.pos, g.position) <= 100,
      )
    ) {
      gtOnlyDecisions.push({
        name: s.name, family,
        decision: 'held — same shop as an already-imported gt-only pin under a reworded name',
      });
      continue;
    }
    gtOnly.push({
      pinId: `shop:gtatown-${slug}`,
      kind: cls0.kind,
      layerId: cls0.layerId,
      tag: cls0.tags[0],
      gtApiId: slug,
      title: s.name,
      position: { x: round1(s.pos.x), y: round1(s.pos.y) },
      area: s.area ?? null,
      sourceUrl: s.page ?? s.map,
      gtUrl: null,
      gtAgreementU: null,
      method: 'gtatown-api',
      note: [
        nearFb
          ? `No Open GTA 6 Map record of the same family within ${round1(nearFb.d)}u — position from gtatown's public API.`
          : 'No Open GTA 6 Map record of the same family within 100u — position from gtatown\'s public API.',
        venueMate,
      ]
        .filter(Boolean)
        .join(' '),
    });
  }
}

// ------------------------------------------------------------- resolved
for (const item of kept) {
  const { r, cls, pos } = item;
  const title = item.areaSuffix
    ? `${r.name} (${r.area ?? 'Leonida'})`
    : r.name;
  const pinId = pinIdFor(r);
  if (seenPinIds.has(pinId)) throw new Error(`duplicate pin id ${pinId}`);
  seenPinIds.add(pinId);
  resolved.push({
    pinId,
    kind: cls.kind,
    layerId: cls.layerId,
    tag: cls.tags[0],
    fbritoId: r.id,
    fbritoKind: r.kind,
    title,
    position: { x: round1(pos.x), y: round1(pos.y) },
    area: r.area ?? null,
    sourceUrl: FBRITO_URL,
    gtUrl: item.gtUrl ?? null,
    gtAgreementU: item.gtAgreementU ?? null,
    method: 'fbrito',
    ...(item.nearGtadb
      ? { note: `Stays as its own pin ${item.nearGtadb.d}u from ${item.nearGtadb.id} "${item.nearGtadb.name}" — a different opportunity at the same building.` }
      : {}),
    ...(item.areaSuffix
      ? { note: `Same name as a GTADB place >1000u away (chain / generic name) — imported as its own place with the area suffix.` }
      : {}),
  });
}
for (const g of gtOnly) {
  if (seenPinIds.has(g.pinId)) throw new Error(`duplicate pin id ${g.pinId}`);
  seenPinIds.add(g.pinId);
  resolved.push(g);
}

// --------------------------------------------------------------- stats
const byKind = {};
for (const p of resolved) byKind[p.kind] = (byKind[p.kind] ?? 0) + 1;
const byLayer = {};
for (const p of resolved) byLayer[p.layerId] = (byLayer[p.layerId] ?? 0) + 1;
const byMethod = {};
for (const p of resolved) byMethod[p.method] = (byMethod[p.method] ?? 0) + 1;
const heldByReason = {};
for (const h of held) {
  const reason = h.reason;
  const bucket = reason.startsWith('utility,')
    ? 'utility (ATM / EV charger)'
    : reason.startsWith('already covered')
      ? 'bank — already covered by loot-map jobs'
      : reason.startsWith('a request line')
        ? 'vehicle request line'
        : reason.startsWith('not a shop')
          ? 'comics — magazine-rack spot, not a shop'
          : reason.startsWith('position disagreement')
            ? 'position disagreement with a GTADB place'
            : reason.startsWith('duplicate of') && reason.includes('in this import')
              ? 'duplicate inside this import'
              : reason.startsWith('duplicate of')
                ? 'duplicate of a GTADB place'
                : reason.startsWith('no classification')
                  ? 'no classification'
                  : reason.startsWith('no position')
                    ? 'no position in the record'
                    : 'other';
  heldByReason[bucket] = (heldByReason[bucket] ?? 0) + 1;
}
// Rialto Islands bbox (from the v0.33.4 manifest's rialtoBbox).
const RIALTO = { minX: -3500, maxX: 3500, minY: -6500, maxY: -3500 };
const rialtoPins = resolved.filter(
  (p) => p.position.x >= RIALTO.minX && p.position.x <= RIALTO.maxX &&
    p.position.y >= RIALTO.minY && p.position.y <= RIALTO.maxY,
);
const rialtoByKind = {};
for (const p of rialtoPins) rialtoByKind[p.kind] = (rialtoByKind[p.kind] ?? 0) + 1;

const manifest = {
  source: {
    name: 'Open GTA 6 Map (fbritoferreira/gta6)',
    pinnedCommit: FBRITO_COMMIT,
    downloadedAt: '2026-11-30T09:11:00Z',
    byteSize: fbBytes.length,
    sha256: fbSha,
    records: FB.length,
    licence: 'CC BY 4.0',
    fileUrl: FBRITO_URL,
    gtatownApi: 'https://gtatown.com/api/v1 (public, no key, 120 req/min/IP)',
    gtatownFetchedAt: '2026-11-30T10:30:00Z',
    gtatownNote:
      'gtatown is the cross-reference (what he shows, per-record page URLs) and the sole source for gt-only spots. Its own credits say its collectibles come from the Open GTA 6 Map (fbritoferreira), CC BY 4.0 — positions are re-projected and cross-checked with videos.',
  },
  resolved,
  held,
  gap: [
    {
      kind: 'clothes',
      reason:
        'gtatown clothing-store total 69 via the map endpoint (limit 50/call, offset ignored — the offset call returns the same first 50); 50 sampled, all agree with fbrito ≤10u. The remaining 19 unfetched spots are not enumerated here — re-fetch via area splits if a takedown/complaint names one.',
    },
    {
      kind: 'gas-station',
      reason:
        'gtatown gas-station total 57 via the map endpoint (limit 50/call, offset ignored); 50 sampled, all agree with fbrito ≤10u. The remaining 7 unfetched spots are not enumerated here.',
    },
    {
      kind: 'restaurant',
      reason:
        'gtatown restaurant total 539 via the map endpoint (limit 50/call); 50 sampled. Spots with no fbrito food record within 100u are held as disagreements at 100-200u (Lou\'s Restaurant 120u, Bite (Hamlet) 129u) — the sample is too small to enumerate the gt-only restaurants.',
    },
    {
      kind: 'bar',
      reason:
        'gtatown bar total 196 via the map endpoint (limit 50/call); 50 sampled. The list mixes ATMs and loot boxes (filtered out here); no clean gt-only bar survived the 200u rule in the sample.',
    },
    {
      kind: 'convenience-store',
      reason:
        'gtatown convenience-store total 72 via the map endpoint (limit 50/call); 50 sampled. The remaining 22 unfetched spots are not enumerated here.',
    },
    {
      kind: 'comics',
      reason:
        'gtatown\'s comics query returns "Magazines, Books and Comics" (94 total, 50 sampled) — magazines and books, zero with "comic" in the name. The 7 fbrito \'Comics\' records are the same magazine-rack spots, not shops: comics-008 sits 2.2u from magazine-077 and comics-009 3.2u from magazine-063, both already in the app from the v0.33.4 import. Held, not imported.',
    },
    {
      kind: 'nightclub',
      reason:
        'gtatown has no separate nightclub list — the nightclub query returns the same 196 "Nightclubs and bars" list as the bar query. The 5 fbrito nightclubs cross-ref against that list.',
    },
    {
      kind: 'pawn-shop',
      reason:
        'gtatown pawn-shop total 24, full list. 15 spots have no fbrito Fence record within 100u; 7 import as gt-only pins (the rest are safes, gun stores, loot boxes or the Pawn & Gun Ammu-Nation, filtered out).',
    },
  ],
  removed: [],
  stats: {
    fbritoRecords: FB.length,
    shopRecords: shopRecords.length,
    resolved: resolved.length,
    held: held.length,
    byKind,
    byLayer,
    byMethod,
    gtAgreement,
    gtOnlyDecisions,
    heldByReason,
    rialtoBbox: RIALTO,
    rialtoPins: rialtoPins.length,
    rialtoByKind,
  },
};

writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`resolved ${resolved.length} (fbrito ${byMethod.fbrito ?? 0}, gtatown-api ${byMethod['gtatown-api'] ?? 0})`);
console.log(`held ${held.length}`);
console.log('by kind:', JSON.stringify(byKind));
console.log('by layer:', JSON.stringify(byLayer));
console.log('gt agreement:', JSON.stringify(gtAgreement));
console.log('gt-only:', gtOnly.length, gtOnly.map((g) => g.title).join(' | '));
console.log('rialto pins:', rialtoPins.length, JSON.stringify(rialtoByKind));
