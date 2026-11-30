// Gap-check: heistatlas.com 320 named shops vs the app's catalogue.
// Names + areas ONLY — heistatlas positions are closed-licence and are
// never lifted; this script reads the public names list (fetched
// 2026-11-30, https://heistatlas.com/en/guide/shops/) and asks, per
// row, whether the app already has a pin with that name in that area.
// A row is COVERED when a named place matches the base name AND the
// area; NAME-ONLY when the name matches but no pin sits in that area
// (a different branch, or a genuinely different place sharing a chain
// name); MISSING when no named place carries the name at all.
// Property/hideout rows are reported separately — garages and
// safehouses are not shop kinds in this import (out of scope by
// design, not a gap in it).
// Run with: node scripts/check-v0335-heistatlas-gap.mjs
import { readFileSync } from 'node:fs';
import { catalogueFromSnapshot } from '../src/data/catalogue.ts';
import { GENERATED_FBRITO_SHOP_PLACES } from '../src/data/shops-fbrito-pins.generated.ts';

const EXPECTED = {
  'Ammu-Nation': 24,
  Clothing: 84,
  Barber: 18,
  Tattoo: 11,
  'Mod shop': 33,
  Property: 19,
  Venue: 131,
};

const norm = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

// Row name -> base name: strip the " – <branch/area>" suffix and a
// leading "The " ("The Hog House Bar" is the same shop as a pin
// titled "Hog House Bar"). "Stock 305" keeps its number (it is the
// brand); a trailing branch number ("Acai Dreams Rooftop Bar 1") is
// handled by nameVariants, which compares with and without it, so two
// numbered branches at one hotel need two pins — greedy consumption
// enforces that.
const stripThe = (s) => s.replace(/^the\s+/i, '');
const baseName = (name) => norm(stripThe(name.split(' – ')[0].split(' - ')[0].trim()));

// Generic business words: a pin and a row name match when one is the
// other plus only these words ("Woodhatch" = "Woodhatch Gunsmith";
// "Delights Cabaret" = the "Delights" pin; "AU Courant" = "Au Courant
// Unisex Hair Salon"; "Jacob's Tavern" = "Jacob's Tavern Bar").
// Exact equality is tried first (pass 1); this prefix rule is pass 2,
// so an exact-name row always wins the pin over a fuzzy one.
const GENERIC_WORDS = new Set(
  'unisex hair salon barber barbershop shop shops store stores gunsmith gunsmiths guns gun firearms supply outlet tattoo tattoos customs motorsport motorsports auto garage garages bar bars restaurant restaurants cafe clubs club traders outfitters emporium goods apparel clothing shoes footwear gifts souvenirs market markets mart depot center centers centre centres workshop studio parlor parlour spa nails beauty cuts cutz fades ink co company bros brothers sons jr ltd inc cabaret outdoor waterside picnic area motel motels hotel hotels inn resort lounge bistro brasserie diner diners eatery grill tavern pub brewery vineyard winery distillery'.split(' '),
);
const namesMatch = (rowBase, pinBase, allowPrefix) => {
  if (rowBase === pinBase) return true;
  // Singular/plural: "Two Wheel Fury Motorsport" (row) is the same shop
  // as the pin "Two Wheel Fury Motorsports" — singularize only when the
  // stripped word is itself a known generic business word ("motorsports"
  // -> "motorsport", "tattoos" -> "tattoo"), so "customs" never becomes
  // "custom" and "james" never becomes "jame".
  const singularizeGeneric = (name) => name.split(' ').map((w) => (w.endsWith('s') && GENERIC_WORDS.has(w.slice(0, -1)) ? w.slice(0, -1) : w)).join(' ');
  const rs = singularizeGeneric(rowBase);
  const ps = singularizeGeneric(pinBase);
  if (rs === ps) return true;
  if (!allowPrefix) return false;
  const [shorter, longer] = rs.length <= ps.length ? [rs, ps] : [ps, rs];
  if (!longer.startsWith(`${shorter} `)) return false;
  return longer.slice(shorter.length + 1).split(' ').every((w) => GENERIC_WORDS.has(w));
};

// Name variants for matching: the name as-is, plus the name with a
// trailing branch number stripped ("acai dreams rooftop bar 1" also
// matches a pin titled "Acai Dreams Rooftop Bar").
const nameVariants = (name) => {
  const n = norm(name);
  const stripped = n.replace(/\s+\d+$/, '');
  return stripped === n ? [n] : [n, stripped];
};

// Row area -> { hood, county }: "Ocean Beach, Vice-Dale County" ->
// { hood: "ocean beach", county: "vice dale" }; a bare county
// ("Kelly County") -> { hood: null, county: "kelly" }. Directional
// prefixes on a neighbourhood are stripped ("Central Vice City" ->
// "vice city" — heistatlas's district labels for areas inside Vice
// City; a pin whose region just says "Vice City" is consistent with
// all of them). A first part that IS the county ("North Mariana
// County") leaves hood null.
const parseArea = (area) => {
  const countyMatch = area.match(/([A-Za-z][A-Za-z -]*?)\s+County/i);
  const county = countyMatch ? norm(countyMatch[1]) : null;
  let parts = area.split(',').map((p) => p.trim());
  // A first part that is a street ("Shore Drive", "Catalan Boulevard",
  // "Historic Route 628", "Shore Ct") is not the neighbourhood — use the
  // next part. Whole-word test only: a bare suffix regex matched
  // "Distri(ct)" and wrongly ate the "Decor District" rows (run 4).
  const STREET_WORDS = new Set(['drive', 'dr', 'street', 'st', 'avenue', 'ave', 'boulevard', 'blvd', 'road', 'rd', 'route', 'rte', 'court', 'ct', 'lane', 'ln', 'way', 'plaza', 'square', 'terrace', 'highway', 'hwy', 'alley', 'place', 'parkway', 'pkwy']);
  const firstWords = parts[0].split(/[\s.]+/).map((w) => norm(w)).filter(Boolean);
  if (parts.length > 1 && firstWords.some((w) => STREET_WORDS.has(w))) parts = parts.slice(1);
  let first = parts[0] ?? '';
  first = first.replace(/^(north|south|central|nw|northwest|west-|east-)\s+/i, '');
  first = first.replace(/^(south|central|north)\s+/i, '');
  const hoodNorm = norm(first);
  const hood = !hoodNorm || hoodNorm === county || hoodNorm.includes('county') ? null : hoodNorm;
  return { hood, county };
};

// A pin's branch, from its title suffix: "Callus - Decor District"
// -> "decor district"; GTADB titles are addresses, so the suffix
// after the first comma is the same thing ("Pawn & Gun, Port
// Gellhorn" -> "port gellhorn"). Plain titles have no suffix.
const pinSuffix = (title) => {
  const dash = title.split(' - ')[1] ?? title.split(' – ')[1];
  if (dash) return norm(dash);
  const comma = title.split(',').slice(1).join(',').trim();
  return norm(comma);
};

// Hood -> county, built from the rows themselves (each row asserts
// its neighbourhood's county): "ocean beach" -> "vice dale",
// "port gellhorn" -> "kelly", "capri" -> "mariana", ...
const hoodToCounty = new Map();

// The county a pin's region implies, via its own county name or via
// a neighbourhood in the hood map. "Leonida" (the whole state) and
// unknown strings imply nothing.
const countyOfRegion = (region) => {
  const r = norm(region ?? '');
  if (!r) return null;
  for (const c of ['vice dale', 'kelly', 'leonard', 'mariana', 'lummox']) {
    if (r.includes(c)) return c;
  }
  for (const [hood, county] of hoodToCounty) {
    if (r.includes(hood)) return county;
  }
  return null;
};

// Does this pin sit in the row's area? A neighbourhood row needs the
// hood — from the pin's title suffix ("Callus - Decor District") or
// its region ("Ocean Beach"). A county-only row needs the county,
// from the region (directly or via the hood map). Both are substring
// tests on normalized strings.
const areaMatches = (pin, { hood, county }) => {
  const suffix = pinSuffix(pin.title);
  const r = norm(pin.region ?? '');
  if (hood) {
    if (suffix && suffix.includes(hood)) return true;
    if (r.includes(hood)) return true;
    for (const alias of HOOD_ALIASES[hood] ?? []) {
      if ((suffix && suffix.includes(alias)) || r.includes(alias)) return true;
    }
    return false;
  }
  if (county) {
    if (suffix && suffix.includes(county)) return true;
    if (countyOfRegion(pin.region) === county) return true;
    return false;
  }
  return false;
};

// The unique-name fallback: when exactly ONE positioned pin in the
// whole app carries the base name, and that pin's region and title
// suffix name no specific place at all, the row is that pin. "No
// specific place" is judged against every place name the data knows
// — row areas AND pin regions — not just the county-paired hoods:
// a pin on "Gloriana Key" or in "Crosstown" names a real place, so it
// never falls back onto an "Ocean Beach" or "Little Cuba" row (those
// are genuine position disagreements, reported NAME-ONLY). Containers
// ("Leonida", "Vice City", "Vice Beach") name a whole state/city/
// district, never one shop's neighbourhood, so they never block.
const CONTAINERS = new Set(['leonida', 'vice city', 'vice beach']);
let KNOWN_PLACES = new Set();
const hasHoodKey = (pin, rowArea) => {
  const hay = `${pinSuffix(pin.title)} ${norm(pin.region ?? '')}`;
  for (const k of KNOWN_PLACES) {
    if (CONTAINERS.has(k)) continue;
    if (rowArea.hood && (k === rowArea.hood || k.includes(rowArea.hood) || rowArea.hood.includes(k))) continue;
    if (rowArea.county && (k === rowArea.county || k.includes(rowArea.county) || rowArea.county.includes(k))) continue;
    if (hay.includes(k)) return true;
  }
  return false;
};

// ---- data: the 320 rows, transcribed from the fetched page ----
// Format: lines "Name|Area" under a "## <Section>" header. The
// " – <area>" suffix in a name is redundant with the Area column and
// is stripped by baseName; branch numbers ("1", "2") likewise.
const RAW = `
## Ammu-Nation
Biff's Gun Supply|Ambrosia, Kelly County
Tactical Outlet Guns|Belville, Leonard County
Woodhatch|Capri, Mariana County
Jackson Firearms|Central Vice City, Vice-Dale County
Martez Empenos|Central Vice City, Vice-Dale County
Pawn & Gun – Crosstown|Central Vice City, Vice-Dale County
Quickscope|Central Vice City, Vice-Dale County
Tequesta Guns & Ammo|Central Vice City, Vice-Dale County
Vice City Gun & Pawn|Central Vice City, Vice-Dale County
Big Shots|Hamlet, Vice-Dale County
Hamlet Traders|Hamlet, Vice-Dale County
Chuck's Tackle & Shot|Key Lento, Mariana County
Barrage Gun Supply|Keys near Mile Zero Air Station, Mariana County
Rusty Willis Jr. Hunting Supplies|Mount Kalaga National Park, Lummox County
Black Eagle|NW Vice City, Vice-Dale County
Richardson Hunting Supplies|North Mariana County, Mariana County
Iron & Oak|North Vice City, Vice-Dale County
Zenon's Pawn Shop|North Vice City, Vice-Dale County
Gellhorn Outfitters|Port Gellhorn, Kelly County
Pawn & Gun – Port Gellhorn|Port Gellhorn, Kelly County
Vice City Firearms|South Central Vice City, Vice-Dale County
Prestige Firearms|Vice Beach, Vice-Dale County
Phil's Ammu-Nation|Vice City, Vice-Dale County
Guns Aplenty!|Watson, Mariana County
## Clothing
Callus – Capri|Capri, Mariana County
Ferruccio Tucci – Capri|Capri, Mariana County
Nola – Capri|Capri, Mariana County
Callus – Decor District|Decor District, Vice-Dale County
Ferruccio Tucci – Decor District|Decor District, Vice-Dale County
Nola – Decor District|Decor District, Vice-Dale County
Slinger – Decor District|Decor District, Vice-Dale County
This / That – Decor District|Decor District, Vice-Dale County
Alpha Sports – Downtown|Downtown, Vice-Dale County
Endzone – Downtown|Downtown, Vice-Dale County
Podium Sports – Downtown|Downtown, Vice-Dale County
Slinger – Downtown|Downtown, Vice-Dale County
WHS – Downtown 1|Downtown, Vice-Dale County
WHS – Downtown 2|Downtown, Vice-Dale County
Bargain World|Kelly County
WHS – Little Cuba|Little Cuba, Vice-Dale County
Billie's Key Lento Gift Shop|Mariana County
Flip Flop House|Mariana County
Key Lento Kahuna|Mariana County
Leroy's|Mariana County
Lost Mines Souvenirs|Mariana County
Nifty Threads Island Wear|Mariana County
The Wonder Whale|Mariana County
Alpha Sports – Ocean Beach 1|Ocean Beach, Vice-Dale County
Alpha Sports – Ocean Beach 2|Ocean Beach, Vice-Dale County
Alpha Sports – Ocean Beach 3|Ocean Beach, Vice-Dale County
Alpha Sports – Ocean Beach 4|Ocean Beach, Vice-Dale County
Callus – Ocean Beach 1|Ocean Beach, Vice-Dale County
Callus – Ocean Beach 2|Ocean Beach, Vice-Dale County
Endzone – Ocean Beach 1|Ocean Beach, Vice-Dale County
Endzone – Ocean Beach 2|Ocean Beach, Vice-Dale County
Ferruccio Tucci – Ocean Beach 1|Ocean Beach, Vice-Dale County
Ferruccio Tucci – Ocean Beach 2|Ocean Beach, Vice-Dale County
Mid – Ocean Beach 1|Ocean Beach, Vice-Dale County
Mid – Ocean Beach 2|Ocean Beach, Vice-Dale County
Nola – Ocean Beach 1|Ocean Beach, Vice-Dale County
Nola – Ocean Beach 2|Ocean Beach, Vice-Dale County
Podium Sports – Ocean Beach 1|Ocean Beach, Vice-Dale County
Podium Sports – Ocean Beach 2|Ocean Beach, Vice-Dale County
Slinger – Ocean Beach|Ocean Beach, Vice-Dale County
This / That – Ocean Beach 1|Ocean Beach, Vice-Dale County
This / That – Ocean Beach 2|Ocean Beach, Vice-Dale County
WHS – Ocean Beach|Ocean Beach, Vice-Dale County
Nola – Peacock Bay|Peacock Bay, Vice-Dale County
Slinger – Peacock Bay|Peacock Bay, Vice-Dale County
WHS – Port Gellhorn|Port Gellhorn, Kelly County
Podium Sports – Southside|Southside, Vice-Dale County
Slinger – Southside|Southside, Vice-Dale County
Stock 305|Stockyard, Vice City (Vice-Dale County)
Podium Sports – Tequesta|Tequesta, Vice-Dale County
Slinger – Tequesta|Tequesta, Vice-Dale County
Aline's Thrift Store|Vice-Dale County
Beach Please|Vice-Dale County
Coastal Souvenirs|Vice-Dale County
Coquina Box|Vice-Dale County
De'luge Swimwear|Vice-Dale County
Dock Ring Souvenirs|Vice-Dale County
Dollar Domain|Vice-Dale County
Dr Froogal|Vice-Dale County
Drip Drops|Vice-Dale County
Eris|Vice-Dale County
Gifts A GoGo|Vice-Dale County
Hamlet Thrift|Vice-Dale County
Island Gifts|Vice-Dale County
Knick Knack Paddle Shack|Vice-Dale County
Larry's Lagoon|Vice-Dale County
Little Cuba Souvenir Store|Vice-Dale County
Sea Swell Gifts|Vice-Dale County
Souvenir Shop|Vice-Dale County
Starboard Souvenirs|Vice-Dale County
Suburban|Vice-Dale County
Sunshine Sally's|Vice-Dale County
Telegraphe|Vice-Dale County
Urban Legendz|Vice-Dale County
Vice Style|Vice-Dale County
Washed Ashore Souvenirs|Vice-Dale County
Waves|Vice-Dale County
Alpha Sports – Waning Sands|Waning Sands, Leonard County
Callus – Waning Sands|Waning Sands, Leonard County
Ferruccio Tucci – Waning Sands|Waning Sands, Leonard County
Mid – Waning Sands|Waning Sands, Leonard County
Podium Sports – Waning Sands|Waning Sands, Leonard County
This / That – Waning Sands|Waning Sands, Leonard County
Endzone – Washington Beach|Washington Beach, Vice-Dale County
## Barber
Sara's Unisex Salon|Hamlet, Vice-Dale County
Captain Starlings Barber Shop|Kelly County
Pearl House Hair Salon|Kelly County
A Better You|Leonard County
Barnacle Beauties|Mariana County
Hair By Clair|Mariana County
Lori Scott Hair & Beauty|Mariana County
AU Courant|Vice-Dale County
Bellissima Hair Salon|Vice-Dale County
Clip & Fade|Vice-Dale County
Crosstown Cutz|Vice-Dale County
Fabiola's Unisex Salon|Vice-Dale County
Gabriel Wexler|Vice-Dale County
Kurt's Barber Shop|Vice-Dale County
Onyx Salon|Vice-Dale County
Oomph!|Vice-Dale County
Salon Belle|Vice-Dale County
Salon Pérez|Vice-Dale County
## Tattoo
Blood Sugar Tattoo|Ambrosia, Kelly County
Layin' Ink|Hamlet, Vice-Dale County
The Inked Mermaid|Key Lento, Mariana County
Freedom Tattoo|Port Gellhorn, Kelly County
Electric Fang Tattoo|Stockyard, Vice City, Vice-Dale County
Black Spot Tattoo|Vice Beach, Vice-Dale County
Cross My Heart|Vice City, Vice-Dale County
Dominion Ink|Vice City, Vice-Dale County
Hyper Ink|Vice City, Vice-Dale County
Inkomplete Tattoo Co.|Vice City, Vice-Dale County
Twa Ponya Tattoo|Vice City, Vice-Dale County
## Mod shop
Pay 'n' Spray|Ambrosia, Kelly County
Pay 'n' Spray|Balsero, Vice-Dale County
Stockyard Speedshop|Bohemia, Vice-Dale County
Capri Classic|Capri, Mariana County
Pay 'n' Spray|Downtown, Vice-Dale County
Pay 'n' Spray|Grassrivers, Mariana County
Pay 'n' Spray|Grayson, Lummox County
Pay 'n' Spray|Hamlet, Vice-Dale County
Coastal Auto Care|Key Lento, Mariana County
Pay 'n' Spray|Key Lento, Mariana County
Pay 'n' Spray|La Perle, Vice-Dale County
One-Eyed Willie's Auto Shop|Lake Leonida, Leonard County
Euroform Automotive|Little Cuba, Vice-Dale County
Lowballers Customs|Little Cuba, Vice-Dale County
Vice Auto Customs|Little Cuba, Vice-Dale County
Pay 'n' Spray|Millport, Lummox County
Pay 'n' Spray|Ocean Beach, Vice-Dale County
Two Wheel Fury Motorsport|Peacock Bay, Vice-Dale County
Dirt Merchants|Port Gellhorn, Kelly County
Pay 'n' Spray|Port Gellhorn, Kelly County
Wasteland Off-Road|Port Gellhorn, Kelly County
Whisler Motorsport|Port Gellhorn, Kelly County
Ledford Motorcycle Workshop|Redhill, Lummox County
Pay 'n' Spray|Salton, Vice-Dale County
Pay 'n' Spray|Southwind, Mariana County
Pay 'n' Spray|Stockyard, Vice-Dale County
Rideout Customs|Little Cuba, Vice-Dale County
Vice Vinyl|Vice-Dale County
Pay 'n' Spray|Waning Sands, Leonard County
Pay 'n' Spray|Washington Beach, Vice-Dale County
Pay 'n' Spray|Watson Bay, Mariana County
Pay 'n' Spray|Waxman Island, Vice-Dale County
Pay 'n' Spray|West-Vice Dale County, Vice-Dale County
## Property
Wyatt Motors|Allied Crystal, Ambrosia
Store n' Bolt|Ambrosia, Kelly County
Persistence Road Garage|Belville, Leonard County
Vela Rota Driver Garage|Capri, Mariana County
Bayside Safehouse|Catalan Boulevard, Bayside, Vice City
GTA+ Crosstown Garage|Crosstown, Vice City
Mitchell Auto Center|Historic Route 628, Kelly County
Leonida Keys Safehouse|Key Lento, Leonida Keys
Atlantic Court Garage|Ocean Beach, Vice Beach
Ocean Beach Safehouse|Ocean Beach, Vice Beach
Thompson Court Garage|Ocean Beach, Vice Beach
Port Gellhorn Station Garage|Port Gellhorn, Kelly County
Starlet Motel Safehouse|Port Gellhorn, Kelly County
7th Avenue Garage|Salton, Vice City
Shore Court Garage|Shore Drive, Ocean Beach
NE 15th Street Garage|Stockyard, Vice City
Pegassi Residences Garage|Tequesta Retreat, Vice City
Bonita Court Garage|Vice Beach
Paradise Garage|Watson Bay
## Venue
Jack of Hearts|Crosstown, Vice City
Ambrosia Raceway Park Bar|Kelly County
Anakala Sam's|Kelly County
Home Bar|Kelly County
Paradise Wines Vineyard Bar|Kelly County
The Hog House Bar|Kelly County
Thrillbilly Mud Club Bar|Kelly County
Thrillbilly Mud Club Drinks Tent|Kelly County
The Rusty Anchor|Key Lento
Milk King – Waning Sands|Leonard County
The Thirsty Wolf|Leonard County
Jacob's Tavern|Lummox County
The Steel Drop|Lummox County
Castenburg Hotel Poolside Bar|Mariana County
Chicky's Tiki Bar|Mariana County
La Costa Poolside Bar|Mariana County
La Medusa|Mariana County
Manatee's Rest|Mariana County
Nate's Bar|Mariana County
Paradise RV Park Bar|Mariana County
The Cheeky Mutineer|Mariana County
The Pier Hotel Poolside Bar|Mariana County
The Rusty Anchor Outdoor Bar|Mariana County
The Wonder Whale Picnic Area|Mariana County
Tiki Touchdown|Mariana County
Acai Dreams Balcony VIP Bar|Ocean Beach, Vice-Dale County
Acai Dreams Indoor Bar|Ocean Beach, Vice-Dale County
Acai Dreams Rooftop Bar 1|Ocean Beach, Vice-Dale County
Acai Dreams Rooftop Bar 2|Ocean Beach, Vice-Dale County
Acai Dreams Rooftop Pool Bar|Ocean Beach, Vice-Dale County
Acai Dreams VIP Bar|Ocean Beach, Vice-Dale County
Albany Hotel Outdoor Bar|Ocean Beach, Vice-Dale County
Albany Hotel Poolside Bar|Ocean Beach, Vice-Dale County
Barra Rosa Drinks Stand|Ocean Beach, Vice-Dale County
Barra Rosa Pool Bar|Ocean Beach, Vice-Dale County
Basica Living Bar|Ocean Beach, Vice-Dale County
Beach Club Cafe|Ocean Beach, Vice-Dale County
Beach Rose Apartments Poolside Bar 1|Ocean Beach, Vice-Dale County
Beach Rose Apartments Poolside Bar 2|Ocean Beach, Vice-Dale County
Brandy Carmine Hotel Bar|Ocean Beach, Vice-Dale County
Calique Rooftop Bar|Ocean Beach, Vice-Dale County
Calique Rooftop Pool Bar|Ocean Beach, Vice-Dale County
Cirque De Cuisine|Ocean Beach, Vice-Dale County
Crystal Beach Club Outdoor Bar|Ocean Beach, Vice-Dale County
Eden Grove|Ocean Beach, Vice-Dale County
Effluvia|Ocean Beach, Vice-Dale County
Fin & Farm Bar|Ocean Beach, Vice-Dale County
Glaims Hotel Rooftop Bar|Ocean Beach, Vice-Dale County
Golden Sands Poolside Bar|Ocean Beach, Vice-Dale County
Hamilton Hotel Rooftop Bar|Ocean Beach, Vice-Dale County
Harrison Harbor Rooftop Bar|Ocean Beach, Vice-Dale County
High Tide Hotel Poolside Bar|Ocean Beach, Vice-Dale County
High Tide Hotel Restaurant|Ocean Beach, Vice-Dale County
High Tide Hotel Rooftop Bar|Ocean Beach, Vice-Dale County
Hotel Sapphire Lounge Bar|Ocean Beach, Vice-Dale County
Hotel Sapphire Poolside Bar|Ocean Beach, Vice-Dale County
Hotel Valetta Poolside Bar|Ocean Beach, Vice-Dale County
Janus Bar|Ocean Beach, Vice-Dale County
La Cabine|Ocean Beach, Vice-Dale County
La Villette Poolside Bar|Ocean Beach, Vice-Dale County
La Villette Rooftop Bar|Ocean Beach, Vice-Dale County
Lickety Split|Ocean Beach, Vice-Dale County
Lucciano's|Ocean Beach, Vice-Dale County
Milk King – Ocean Beach|Ocean Beach, Vice-Dale County
Milk King – Ocean Beach 2|Ocean Beach, Vice-Dale County
Milk King – Ocean Beach 3|Ocean Beach, Vice-Dale County
Mojito Mae's|Ocean Beach, Vice-Dale County
Ocean Bay Apartments Rooftop Bar|Ocean Beach, Vice-Dale County
Ocean View Poolside Bar|Ocean Beach, Vice-Dale County
Ocean View Rooftop Bar|Ocean Beach, Vice-Dale County
Ocean West Poolside Bar|Ocean Beach, Vice-Dale County
Romeo Cole Beachside Bar|Ocean Beach, Vice-Dale County
Romeo Cole Cocktail Hut|Ocean Beach, Vice-Dale County
Romeo Cole Restaurant Bar|Ocean Beach, Vice-Dale County
The Atoll|Ocean Beach, Vice-Dale County
The Banana Hole|Ocean Beach, Vice-Dale County
The Banana Hole Main Bar|Ocean Beach, Vice-Dale County
The Emerald Rooftop Bar|Ocean Beach, Vice-Dale County
The Shores Poolsie Bar|Ocean Beach, Vice-Dale County
The Sumerian Poolside Bar|Ocean Beach, Vice-Dale County
Tipsy Palms Beach Bar|Ocean Beach, Vice-Dale County
Vice Rowing Club Bar|Ocean Beach, Vice-Dale County
Y Hotel Indoor Bar|Ocean Beach, Vice-Dale County
Y Hotel Outdoor Bar|Ocean Beach, Vice-Dale County
Zaffre Poolside Bar|Ocean Beach, Vice-Dale County
Delights Cabaret|Port Gellhorn
NINE1NINE|Vice City
The Vault|Vice City
Akio Hotel Poolside Bar|Vice-Dale County
Arcadian Bar|Vice-Dale County
Bogeda De Mora|Vice-Dale County
Bonds Bistro|Vice-Dale County
Conch King Outdoor Bar|Vice-Dale County
Courtyard Bar|Vice-Dale County
Dunk's Bar|Vice-Dale County
El Jardin|Vice-Dale County
El Rincon Notorio Restaurant|Vice-Dale County
Flavors Bar|Vice-Dale County
Full Plate Brasserie Bar|Vice-Dale County
Future Leonida Art Museum Bar|Vice-Dale County
Gino's Nitrogen Ice Cream|Vice-Dale County
Grand Majestic Lobby Bar|Vice-Dale County
Igigi Food & Wine|Vice-Dale County
Jagua Club Lounge|Vice-Dale County
La Terraza Bar|Vice-Dale County
La Vaca Sabrosa|Vice-Dale County
Lot6|Vice-Dale County
Mariposa Bar|Vice-Dale County
Milk King – Downtown|Vice-Dale County
Milk King – Peacock Bay|Vice-Dale County
Monezza Heights Deck Bar|Vice-Dale County
Neo Paloma Rooftop Bar|Vice-Dale County
Peacock Bay North Rooftop Bar|Vice-Dale County
Peacock Bay South Tower Rooftop Bar|Vice-Dale County
Pink Deck Bar|Vice-Dale County
Poppin' Caps|Vice-Dale County
Rico Huxley Hotels Poolside Bar|Vice-Dale County
Rico Huxley Hotels Rooftop Bar|Vice-Dale County
Riverbank Waterside Bar|Vice-Dale County
Spicy Mermaid Outdoor Bar|Vice-Dale County
Tamarro Bar|Vice-Dale County
Tequesta East Bar|Vice-Dale County
The Fitz-Gerald Rooftop Bar|Vice-Dale County
The Savannah Restaurant & Bar|Vice-Dale County
Tides Bar|Vice-Dale County
Trouble & Strife|Vice-Dale County
Vesper Rooftop Bar|Vice-Dale County
Vice Seven Condominiums Bar|Vice-Dale County
Voodoo Tiki|Vice-Dale County
Wildland Zoo Beach Bar|Vice-Dale County
Zotico's|Vice-Dale County
`;

// ---- parse ----
const rows = [];
let section = null;
for (const line of RAW.split('\n')) {
  const trimmed = line.trim();
  if (!trimmed) continue;
  if (trimmed.startsWith('## ')) {
    section = trimmed.slice(3).trim();
    continue;
  }
  const [name, area] = trimmed.split('|').map((s) => s.trim());
  rows.push({ section, name, area });
}
for (const [sec, expected] of Object.entries(EXPECTED)) {
  const got = rows.filter((r) => r.section === sec).length;
  if (got !== expected) throw new Error(`section ${sec}: transcribed ${got} rows, expected ${expected}`);
}
if (rows.length !== 320) throw new Error(`transcribed ${rows.length} rows, expected 320`);
// Neighbourhood -> county, asserted by the rows themselves.
for (const row of rows) {
  const { hood, county } = parseArea(row.area);
  if (hood && county && !hoodToCounty.has(hood)) hoodToCounty.set(hood, county);
}

// ---- catalogue ----
const snapshot = JSON.parse(
  readFileSync(new URL('../public/assets/street-leonida/maps/gtadb-landmarks-2e9e194.json', import.meta.url), 'utf8'),
);
const places = catalogueFromSnapshot(snapshot);
// A named place is a real title, not "?" and not an "Unnamed place"
// display title. Only positioned places can cover a row (a pin on
// the map); an unpositioned name match is NAME-ONLY.
const isNamed = (p) => p.title && !p.title.startsWith('?') && !p.title.startsWith('Unnamed');
const positioned = places.filter((p) => isNamed(p) && p.position);
const namedAll = places.filter((p) => isNamed(p));

// The generated shop pins are already spread into the catalogue at
// runtime (catalogue.ts), so catalogueFromSnapshot carries them; the
// explicit append below is belt-and-braces, deduped by id — without
// the dedupe the 806 pins were double-counted (8,404 vs 7,598 unique).
const shopPins = GENERATED_FBRITO_SHOP_PLACES.filter((p) => isNamed(p) && p.position);
const allPositioned = [...new Map([...positioned, ...shopPins].map((p) => [p.id, p])).values()];

// A pin's base name: the title before its area suffix. GTADB titles
// are full addresses ("Pawn & Gun, Port Gellhorn"); fbrito titles
// carry " - <area>" ("Endzone - Downtown"). Both reduce to the shop
// name, which is what a heistatlas row names.
const pinBase = (title) => norm(stripThe(title.split(',')[0].split(' – ')[0].split(' - ')[0].trim()));

// Neighbourhood aliases proven by the app's own source data: 364
// GTADB records read "X, Ocean Beach, Vice Beach" — Ocean Beach is
// the neighbourhood inside the Vice Beach district, and fbrito pins
// titled "X - Ocean Beach N" carry region "Vice Beach". A row naming
// Ocean Beach matches a pin whose region says Vice Beach, and vice
// versa.
const HOOD_ALIASES = { 'ocean beach': ['vice beach'], 'vice beach': ['ocean beach'] };


// ---- match (greedy: one pin covers one row; two passes) ----
// Pass 1: exact base-name + area only, so an exact-name row always
// wins its pin over a fuzzy one (a "Wonder Whale Picnic Area" venue
// row beats the "Wonder Whale" clothing row for the one pin).
// Pass 2: prefix matching (generic-remainder names) + the unique-name
// fallback, for the rows pass 1 left over.
const used = new Set();
const resolved = new Set();
const results = [];
const pinBases = (p) => nameVariants(pinBase(p.title));
const rowBases = (base) => nameVariants(base);
// A pin is a name candidate for a row when any variant of the row
// base matches any variant of the pin base (exact in pass 1, prefix
// with a generic remainder in pass 2).
const isNameCandidate = (rowBase, p, allowPrefix) =>
  rowBases(rowBase).some((rv) => pinBases(p).some((pb) => namesMatch(rv, pb, allowPrefix)));
const tryMatch = (row, allowPrefix) => {
  const base = baseName(row.name);
  const area = parseArea(row.area);
  for (const p of allPositioned) {
    if (used.has(p.id)) continue;
    if (isNameCandidate(base, p, allowPrefix) && areaMatches(p, area)) return p;
  }
  return null;
};
const allWithBase = (base, allowPrefix) =>
  [...new Map(allPositioned.filter((p) => isNameCandidate(base, p, allowPrefix)).map((p) => [p.id, p])).values()];
// Every place name the data knows: row hoods and counties, plus
// every part of every pin's region and every pin title suffix.
// Built here (after the catalogue loads) for hasHoodKey.
for (const row of rows) {
  const { hood, county } = parseArea(row.area);
  if (hood) KNOWN_PLACES.add(hood);
  if (county) KNOWN_PLACES.add(county);
}
for (const p of [...namedAll, ...shopPins]) {
  for (const part of (p.region ?? '').split(',')) {
    const n = norm(part);
    if (n.length >= 3) KNOWN_PLACES.add(n);
  }
  const suf = pinSuffix(p.title);
  if (suf.length >= 3) KNOWN_PLACES.add(suf);
}

// A pin whose base shares at least two words (each 3+ chars) with the
// row base, including at least one distinctive word (not a generic
// business word, a container, or a stopword) — for MISSING rows, so a
// near miss is visible instead of silent ("Starlet Motel Safehouse"
// vs the "Starlet Motel" pin; "The Shores Poolsie Bar" vs "The Shores
// Poolside Bar", a one-letter typo). "Poolside" is deliberately NOT a
// generic word here (adding it to GENERIC_WORDS let "La Costa Poolside
// Bar" prefix-match the geographic place "La Costa, Capri" — a false
// COVERED in run 6), so it counts as the distinctive word: the three
// Mariana poolside rows all note the "Crastenburg Hotel Poolside Bar"
// pin. For Castenburg that flags a real one-letter spelling question
// (heistatlas "Castenburg" vs app "Crastenburg"); for La Costa / Pier
// Hotel the note is just the nearest poolside bar, not a near-miss.
// Searches all named places, positioned or not; an unpositioned hit is
// (a named record with no pin — e.g. Shore Court Garage, L2980,
// coords null — is MISSING as a pin, honestly).
const STOPWORDS = new Set(['the', 'and', 'of', 'for', 'de', 'la', 'el', 'los', 'las', 'in', 'on', 'at', 'near']);
const wordsOf = (s) => new Set(norm(s).split(' ').filter((w) => w.length >= 3));
const nearNamePin = (base) => {
  const rw = wordsOf(base);
  const hit = [...namedAll, ...shopPins].find((p) => {
    const pw = wordsOf(pinBase(p.title));
    let shared = 0;
    let distinctive = 0;
    for (const w of rw) {
      if (!pw.has(w)) continue;
      shared++;
      if (!GENERIC_WORDS.has(w) && !CONTAINERS.has(w) && !STOPWORDS.has(w)) distinctive++;
    }
    return shared >= 2 && distinctive >= 1;
  });
  return hit ?? null;
};
for (const pass of [1, 2]) {
  rows.forEach((row, idx) => {
    if (resolved.has(idx)) return;
    const base = baseName(row.name);
    const area = parseArea(row.area);
    const pin = tryMatch(row, pass === 2);
    if (pin) {
      used.add(pin.id);
      resolved.add(idx);
      results.push({ ...row, verdict: 'COVERED', pin: pin.id, pinTitle: pin.title, pinRegion: pin.region, note: pass === 2 ? 'prefix match' : undefined });
      return;
    }
    if (pass === 2) {
      // Unique-name fallback (see hasHoodKey): one pin with this name
      // in the whole app, and its region names no neighbourhood at all.
      const sole = allWithBase(base, true);
      const one = sole.length === 1 ? sole[0] : null;
      if (one && !used.has(one.id) && !hasHoodKey(one, area) && (area.county === null || countyOfRegion(one.region) === null || countyOfRegion(one.region) === area.county)) {
        used.add(one.id);
        resolved.add(idx);
        results.push({ ...row, verdict: 'COVERED', pin: one.id, pinTitle: one.title, pinRegion: one.region, note: 'unique-name fallback (coarse region)' });
        return;
      }
      const anyName = sole.length > 0;
      const example = sole[0] ?? nearNamePin(base);
      resolved.add(idx);
      results.push({
        ...row,
        verdict: anyName ? 'NAME-ONLY' : 'MISSING',
        pin: null,
        pinTitle: example?.title ?? null,
        pinRegion: example?.region ?? null,
        note: !anyName && example ? `near-name: "${example.title}"${example.position ? '' : ' (unpositioned)'}` : undefined,
      });
    }
  });
}

// ---- report ----
console.log(`heistatlas gap-check: ${rows.length} rows vs ${allPositioned.length} positioned named places (${positioned.length} catalogue, incl. ${shopPins.length} shop pins)`);
for (const sec of Object.keys(EXPECTED)) {
  const rs = results.filter((r) => r.section === sec);
  const covered = rs.filter((r) => r.verdict === 'COVERED').length;
  const nameOnly = rs.filter((r) => r.verdict === 'NAME-ONLY').length;
  const missing = rs.filter((r) => r.verdict === 'MISSING').length;
  console.log(`${sec}: ${rs.length} rows — COVERED ${covered} · NAME-ONLY ${nameOnly} · MISSING ${missing}`);
}
const total = (v) => results.filter((r) => r.verdict === v).length;
console.log(`TOTAL: COVERED ${total('COVERED')} · NAME-ONLY ${total('NAME-ONLY')} · MISSING ${total('MISSING')}`);
for (const v of ['NAME-ONLY', 'MISSING']) {
  const list = results.filter((r) => r.verdict === v);
  if (!list.length) continue;
  console.log(`\n--- ${v} (${list.length}) ---`);
  for (const r of list) {
    console.log(`- [${r.section}] ${r.name} — ${r.area}${r.pinTitle ? ` (name in app as "${r.pinTitle}"${r.pinRegion ? `, ${r.pinRegion}` : ''})` : ''}${r.note ? ` [${r.note}]` : ''}`);
  }
}
const noted = results.filter((r) => r.verdict === 'COVERED' && r.note);
if (noted.length) {
  console.log(`\n--- COVERED VIA PREFIX / FALLBACK (${noted.length}) ---`);
  for (const r of noted) {
    console.log(`- [${r.section}] ${r.name} — ${r.area} -> "${r.pinTitle}" (${r.pinRegion}) [${r.note}]`);
  }
}

