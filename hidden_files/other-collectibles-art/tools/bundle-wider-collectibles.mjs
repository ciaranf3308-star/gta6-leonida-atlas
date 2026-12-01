#!/usr/bin/env node
/**
 * Bundle the wider-collectibles lane pictures (v0.34.x lane).
 *
 *   node hidden_files/other-collectibles-art/tools/bundle-wider-collectibles.mjs
 *
 * Copies the visually-confirmed picks from staged/ into
 * public/assets/other-collectibles/<slug>--front.jpg (original bytes,
 * no crop, no recolour) — except the two VicePulse .webp files, which
 * are converted to .jpg (format only; the test requires .jpg) — and
 * appends the 44 new records to
 * scripts/other-collectibles-art-manifest.json with bytes + sha256
 * computed from the bundled files. Existing 17 records untouched.
 *
 * Picks (all visually confirmed on contact sheets):
 *   20 PowerPyx magazines-guide held-up covers (last image of each
 *     section), 7 PowerPyx book-swap held-up books (last image),
 *   14 PowerPyx tattoos-guide studio shots of the unlocked design
 *     (last image of each section), VicePulse Square Goatee (034)
 *     and Dazzle (053), Middle East Gamer Martha & Lyle scrapbook.
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const staged = resolve(repoRoot, 'hidden_files', 'other-collectibles-art', 'staged');
const outDir = resolve(repoRoot, 'public', 'assets', 'other-collectibles');
const manifestPath = resolve(repoRoot, 'scripts', 'other-collectibles-art-manifest.json');

const PP_MAG_PAGE = 'https://www.powerpyx.com/gta-6-all-magazines-books-comics-locations/';
const PP_SWAP_PAGE = 'https://www.powerpyx.com/gta-6-all-book-swap-locations/';
const PP_TAT_PAGE = 'https://www.powerpyx.com/gta-6-all-magazine-tattoos-locations/';
const ppMag = (n) => `https://www.powerpyx.com/wp-content/uploads/gta6-magazines-books-comics-location-${n}.jpg`;
const ppTat = (n) => `https://www.powerpyx.com/wp-content/uploads/gta-6-magazine-tattoos-${n}.jpg`;

// [slug, stagedFile, itemId, title, sourceSite, sourcePage, imageUrl, how, note]
const PICKS = [
  // --- 20 readable titles: PowerPyx magazines guide, held-up cover (last image) ---
  ['orca', 'pp-mag-location-74.jpg', 'collectible:fbrito-magazine-035', 'Orca: A Whole Different Animal', 'PowerPyx', PP_MAG_PAGE, ppMag(74), 'cover',
    "Held-up ORCA book, 'A Whole Different Animal' by Robert Gray & Travis Cole, '100,000+ copies sold'; visually confirmed."],
  ['dicked-down-in-deep-space', 'pp-mag-location-82.jpg', 'collectible:fbrito-magazine-039', 'Dicked Down in Deep Space', 'PowerPyx', PP_MAG_PAGE, ppMag(82), 'cover',
    "Held-up 'Dicked Down in Deep Space: An Alien Love Saga' by Benjamin Williams, UFO cover; visually confirmed. The Key Lento pin book-swap-008 ('Book: An Alien Love Saga') is the same book at a second spot (covered-by-tier)."],
  ['bombazo', 'pp-mag-location-97.jpg', 'collectible:fbrito-magazine-011', '¡Bombazo! 3', 'PowerPyx', PP_MAG_PAGE, ppMag(97), 'cover',
    "Held-up ¡BOMBAZO! issue 2342, '¡AMOR CIEGO!' cover, read at the 247 - Hamlet magazine rack; visually confirmed."],
  ['body-copy', 'pp-mag-location-101.jpg', 'collectible:fbrito-magazine-010', 'Body Copy 3', 'PowerPyx', PP_MAG_PAGE, ppMag(101), 'cover',
    "Held-up BODY COPY issue 79, 'Beast Mode / Pump Action America' cover, read at the 247 - Hamlet magazine rack; visually confirmed."],
  ['law-and-litigation', 'pp-mag-location-106.jpg', 'collectible:fbrito-magazine-065', 'Law & Litigation in Leonida', 'PowerPyx', PP_MAG_PAGE, ppMag(106), 'cover',
    "Held-up 'Law & Litigation In Leonida', fourth edition by Patrick Swifte, 'Navigating Hard Time in the Good Time State'; visually confirmed."],
  ['two-pricks-in-the-bush', 'pp-mag-location-149.jpg', 'collectible:fbrito-magazine-057', 'Book: Two Pricks in the Bush', 'PowerPyx', PP_MAG_PAGE, ppMag(149), 'cover',
    "Held-up 'Two Pricks In The Bush' by Tiffany Pussoir, pink cover; visually confirmed."],
  ['driveshaft', 'pp-mag-location-110.jpg', 'collectible:fbrito-magazine-004', 'Drive Shaft 1', 'PowerPyx', PP_MAG_PAGE, ppMag(110), 'cover',
    "Held-up DriveShaft issue 193, 'The Deviant' yellow-car cover, read at the Xero Food Mart - Southside rack; visually confirmed."],
  ['peche', 'pp-mag-location-112.jpg', 'collectible:fbrito-magazine-016', 'Pêche 3', 'PowerPyx', PP_MAG_PAGE, ppMag(112), 'cover',
    "Held-up PÊCHE issue 69, Trisha Cortez cover, read at the Xero Food Mart - Southside rack; visually confirmed."],
  ['passion-bc', 'pp-mag-location-121.jpg', 'collectible:fbrito-magazine-056', 'Book: Passion B.C.', 'PowerPyx', PP_MAG_PAGE, ppMag(121), 'cover',
    "Held-up PASSION B.C. by Eloise Vermeulen, 'Watch as man truly discovers fire...'; visually confirmed."],
  ['ratface', 'pp-mag-location-125.jpg', 'collectible:fbrito-magazine-105', 'Legends of Ratface: Vermin Vigilante', 'PowerPyx', PP_MAG_PAGE, ppMag(125), 'cover',
    "Held-up RATFACE issue 1, 'Vermin Vigilante', ED Comics $1.25 #496 March, read at the Ron Stop 'N' Snack - Little Cuba rack; visually confirmed."],
  ['ashes-of-glory', 'pp-mag-location-130.jpg', 'collectible:fbrito-magazine-040', 'Ashes of Glory', 'PowerPyx', PP_MAG_PAGE, ppMag(130), 'cover',
    "Held-up 'Ashes of Glory' by Jacob Jordan Alexander; visually confirmed."],
  ['lights-camera-affirmative-action', 'pp-mag-location-135.jpg', 'collectible:fbrito-magazine-061', 'Lights, Camera, Affirmative Action', 'PowerPyx', PP_MAG_PAGE, ppMag(135), 'cover',
    "Held-up 'Lights, Camera, Affirmative Action' by Camila Fuentes; visually confirmed."],
  ['children-of-wizard-wang', 'pp-mag-location-177.jpg', 'collectible:fbrito-book-swap-009', 'Book: Children of Wizard Wang', 'PowerPyx', PP_MAG_PAGE, ppMag(177), 'cover',
    "Held-up 'Children of Wizard Wang' by Brenton Marshall, Leonida Echo Bestselling Author, read at Dr Froogal, Stockyard; visually confirmed. The guide spot is Stockyard while the app pin is Port Gellhorn — the book is the same title, and this is its only pin."],
  ['lethal-by-design', 'pp-mag-location-182.jpg', 'collectible:fbrito-magazine-041', 'Lethal by Design', 'PowerPyx', PP_MAG_PAGE, ppMag(182), 'cover',
    "Held-up 'Lethal by Design' by Tom Everett, 'A Liberty City Memoir', pistol-blueprint cover; visually confirmed. Distinct from Body Copy (magazine-026) — two different books in Jason's house, ~16u apart."],
  ['endowed', 'pp-mag-location-139.jpg', 'collectible:fbrito-magazine-007', 'Endowed 2', 'PowerPyx', PP_MAG_PAGE, ppMag(139), 'cover',
    "Held-up ENDOWED issue 27, 'The Investment Issue', 'The only magazine representing the 1% of the 1%'; visually confirmed."],
  ['eleven-fifty-nine', 'pp-mag-location-153.jpg', 'collectible:fbrito-magazine-002', '11:59 1', 'PowerPyx', PP_MAG_PAGE, ppMag(153), 'cover',
    "Held-up 11:59 issue 137, 'Survivalist Culture', 'Eat Prey F*ck — Regional Hunting Special', read at the Eager Beaver Express rack, Port Gellhorn; visually confirmed."],
  ['foiled', 'pp-mag-location-155.jpg', 'collectible:fbrito-magazine-008', 'Foiled 2', 'PowerPyx', PP_MAG_PAGE, ppMag(155), 'cover',
    "Held-up FOILED issue 329, 'America's Most Abducted Man', Skunk Ape cover, read at the Eager Beaver Express rack, Port Gellhorn; visually confirmed."],
  ['manly-gaze', 'pp-mag-location-160.jpg', 'collectible:fbrito-magazine-003', 'Manly Gaze', 'PowerPyx', PP_MAG_PAGE, ppMag(160), 'cover',
    "Held-up Manly Gaze issue 36, 'Legally for Ladies! | July 1982', found in the barn loft; visually confirmed."],
  ['cowboys-prayer', 'pp-mag-location-168.jpg', 'collectible:fbrito-magazine-030', "The Cowboy's Prayer", 'PowerPyx', PP_MAG_PAGE, ppMag(168), 'cover',
    "Held-up 'The Cowboy's Prayer Is To Die Young' by Elijah G. Rubens, 50¢, read at Jacob's Tavern; visually confirmed."],
  ['trigger-happy', 'pp-mag-location-172.jpg', 'collectible:fbrito-magazine-001', 'Trigger Happy 1', 'PowerPyx', PP_MAG_PAGE, ppMag(172), 'cover',
    "Held-up TRIGGER HAPPY issue 99, '#1 Firearms Magazine in America', 'Bad Bitch Edition'; visually confirmed."],
  // --- 7 book swaps: PowerPyx book-swap guide, held-up book (last image) ---
  ['wizards-ruin', 'pp-swap-guide-1-4.jpg', 'collectible:fbrito-book-swap-006', 'Book Swap 3', 'PowerPyx', PP_SWAP_PAGE, 'https://www.powerpyx.com/wp-content/uploads/gta-6-book-swaps-guide-1-4.jpg', 'cover',
    "Held-up 'The Wizard's Ruin: Loud Clap of the Night' ('Pick Your Path: Fantasy' by H. C. Griggs) at the Watson Bay book-swap box; visually confirmed."],
  ['killer-prom', 'pp-swap-guide-2-4.jpg', 'collectible:fbrito-book-swap-010', 'Book: Killer Prom', 'PowerPyx', PP_SWAP_PAGE, 'https://www.powerpyx.com/wp-content/uploads/gta-6-book-swaps-guide-2-4.jpg', 'cover',
    "Held-up 'Killer Prom' ('Pick Your Path: Horror' by H. C. Griggs) at the frog book-swap box, Key Lento; visually confirmed."],
  ['thighlander', 'pp-swap-guide-3-4.jpg', 'collectible:fbrito-book-swap-005', 'Book Swap 2', 'PowerPyx', PP_SWAP_PAGE, 'https://www.powerpyx.com/wp-content/uploads/gta-6-book-swaps-guide-3-4.jpg', 'cover',
    "Held-up 'Thighlander: A Tale of True Scotsmen' ('Pick Your Path: Romance' by H. C. Griggs) at the Southside book-swap box; visually confirmed."],
  ['goodnight-dollface', 'pp-swap-guide-4-4.jpg', 'collectible:fbrito-book-swap-003', 'Book Swap 5', 'PowerPyx', PP_SWAP_PAGE, 'https://www.powerpyx.com/wp-content/uploads/gta-6-book-swaps-guide-4-4.jpg', 'cover',
    "Held-up 'Goodnight, Dollface, Goodnight' ('Pick Your Path: Mystery' by H. C. Griggs) at the lighthouse book-swap box, Vespucci Island; visually confirmed."],
  ['outback-gas-junkie', 'pp-swap-location-4.jpg', 'collectible:fbrito-book-swap-002', 'Book Swap 6', 'PowerPyx', PP_SWAP_PAGE, 'https://www.powerpyx.com/wp-content/uploads/gta6-book-swap-location-4.jpg', 'cover',
    "Held-up 'Outback Gas Junkie' ('Pick Your Path: Survival' by H. C. Griggs) at the mushroom book-swap box, Waning Sands; visually confirmed."],
  ['humanity-vs-space', 'pp-swap-guide-6-4.jpg', 'collectible:fbrito-book-swap-001', 'Book Swap 7', 'PowerPyx', PP_SWAP_PAGE, 'https://www.powerpyx.com/wp-content/uploads/gta-6-book-swaps-guide-6-4.jpg', 'cover',
    "Held-up 'Humanity vs Space' ('Pick Your Path: Sci-Fi' by H. C. Griggs) at the boat book-swap box, Ambrosia; visually confirmed."],
  ['badlands-revenge', 'pp-swap-guide-7-4.jpg', 'collectible:fbrito-book-swap-004', 'Book Swap 4', 'PowerPyx', PP_SWAP_PAGE, 'https://www.powerpyx.com/wp-content/uploads/gta-6-book-swaps-guide-7-4.jpg', 'cover',
    "Held-up 'Badlands Revenge: Ride Like Hell' ('Pick Your Path: Western' by H. C. Griggs) at the coffin book-swap box, Capri; visually confirmed."],
  // --- 14 tattoos: PowerPyx tattoos guide, studio shot of the unlocked design (last image) ---
  ['freedom-raft', 'pp-tat-65.jpg', 'collectible:fbrito-magazine-050', 'Tattoo Magazine: The Freedom Raft', 'PowerPyx', PP_TAT_PAGE, ppTat(65), 'tattoo',
    "Tattoo-parlor shot of the unlocked 'The Freedom Raft' design ($565) on Jason's right arm; the guide publishes no held-up shot of the magazine itself — its spot shot shows the magazine at the WAiNK Curiosity beach, Permit Keys."],
  ['backyard-wrestler', 'pp-tat-77.jpg', 'collectible:fbrito-magazine-051', 'Tattoo Magazine: Backyard Wrestling Belt & Luchadora', 'PowerPyx', PP_TAT_PAGE, ppTat(77), 'tattoo',
    "Tattoo-parlor shot of the unlocked 'Luchadora' design ($1,580) on Lucia's left arm; the same magazine also unlocks the Backyard Wrestler Belt ($2,270, torso) — one file per item, the belt is named here. Spot: the BAM sofa, central Hamlet."],
  ['mermaid-tattoo', 'pp-tat-68.jpg', 'collectible:fbrito-magazine-064', 'Mermaid Tattoo Book', 'PowerPyx', PP_TAT_PAGE, ppTat(68), 'tattoo',
    "Tattoo-parlor shot of the unlocked 'Seductive Mermaid' design ($2,130) on Jason's back left leg; the same magazine also unlocks the Humanatee ($2,135, back right leg) — one file per item, named here. Spot: the storage room, eastern Catalan Key."],
  ['vice-city-monster', 'pp-tat-62.jpg', 'collectible:fbrito-magazine-111', 'Magazine (behind Neptune Rises)', 'PowerPyx', PP_TAT_PAGE, ppTat(62), 'tattoo',
    "Tattoo-parlor shot of the unlocked 'Vice City Monster Sculpture' design ($2,360) on Jason's right arm; the guide publishes no held-up shot of the magazine itself — its spot shot shows the magazine beside the broken chair under the bridge at Neptune Rises, Dominoe Street."],
  ['tower-tarot', 'pp-tat-85.jpg', 'collectible:fbrito-magazine-086', 'Tattoos - Tarot card', 'PowerPyx', PP_TAT_PAGE, ppTat(85), 'tattoo',
    "Tattoo-parlor shot of the unlocked 'The High Priestess Tarot' design ($1,350) on Jason's back left leg; the same magazine also unlocks The Tower Tarot ($1,350, back right leg) — one file per item, named here. Spot: the Hoffman Observatory mattress."],
  ['teed-off-dino', 'pp-tat-74.jpg', 'collectible:fbrito-magazine-047', "Tee'd Off Dino", 'PowerPyx', PP_TAT_PAGE, ppTat(74), 'tattoo',
    "Tattoo-parlor shot of the unlocked \"Tee'd Off Dino\" design ($1,190) on Lucia's torso; the guide publishes no held-up shot of the magazine itself — its spot shot shows the magazine at the stone tables behind Dino Golf."],
  ['bridge-to-enlightenment', 'pp-tat-61.jpg', 'collectible:fbrito-magazine-062', 'Tattoo Magazine (under the bridge)', 'PowerPyx', PP_TAT_PAGE, ppTat(61), 'tattoo',
    "Tattoo-parlor shot of the unlocked 'The Bridge to Enlightenment' design ($1,315) on Jason's left arm; the guide publishes no held-up shot of the magazine itself — its spot shot shows the magazine under the wooden bridge by the yellow tent at the homeless camp off Starlet Motel (GameSpot confirms the same camp). This pin is the lowest-numbered of the pair; magazine-078 is the same magazine at a second spot (covered-by-tier)."],
  ['circle-of-hell-skull', 'pp-tat-72.jpg', 'collectible:fbrito-magazine-042', 'Tattoo Magazine: Circles of Hell Skull', 'PowerPyx', PP_TAT_PAGE, ppTat(72), 'tattoo',
    "Tattoo-parlor shot of the unlocked 'Circles of Hell Skull' design ($410) on Lucia's head and neck; the guide publishes no held-up shot of the magazine itself — its spot shot shows the magazine by the house where the metal music plays."],
  ['home-sweet-home', 'pp-tat-64.jpg', 'collectible:fbrito-magazine-031', 'Tattoo Magazine: Home Street Home', 'PowerPyx', PP_TAT_PAGE, ppTat(64), 'tattoo',
    "Tattoo-parlor shot of the unlocked 'Home Street Home' design ($1,710) on Jason's right arm; the guide publishes no held-up shot of the magazine itself — its spot shot shows the magazine outside the trailer on Butternut Road."],
  ['hovercraft', 'pp-tat-75.jpg', 'collectible:fbrito-magazine-044', 'Tattoo Magazine: Hovercraft', 'PowerPyx', PP_TAT_PAGE, ppTat(75), 'tattoo',
    "Tattoo-parlor shot of the unlocked 'Glide or Die Hovercraft' design ($780) on Lucia's torso; the guide publishes no held-up shot of the magazine itself — its spot shot shows the magazine by the deck chairs at the crashed hovercraft, Borrachero Sound island."],
  ['beached-cargo', 'pp-tat-67.jpg', 'collectible:fbrito-magazine-073', 'Tattoo Magazine: Beached Cargo', 'PowerPyx', PP_TAT_PAGE, ppTat(67), 'tattoo',
    "Tattoo-parlor shot of the unlocked 'Beached Cargo' design ($1,540) on Jason's right leg; the guide publishes no held-up shot of the magazine itself — its spot shot shows the magazine inside the blue cargo container at the Wreck of the Meerwunder, Featherstone Islands."],
  ['wandering-cowboy', 'pp-tat-88.jpg', 'collectible:fbrito-magazine-096', 'Tattoo Magazine: Wandering Cowboy & Cowgirl', 'PowerPyx', PP_TAT_PAGE, ppTat(88), 'tattoo',
    "Tattoo-parlor shot of the unlocked 'Wandering Cowgirl' design ($1,110) on Lucia's right arm; the same magazine also unlocks the Wandering Cowboy ($1,110, Jason's right arm) — one file per item, named here. Spot: the Bonanza church."],
  ['graffiti-point', 'pp-tat-82.jpg', 'collectible:fbrito-magazine-055', 'Waink Tattoo Style (tower)', 'PowerPyx', PP_TAT_PAGE, ppTat(82), 'tattoo',
    "Tattoo-parlor shot of the unlocked 'Graffiti Point' design ($1,655) on Lucia's right arm; the guide publishes no held-up shot of the magazine itself — its spot shot shows the magazine in the fire-watch tower quarters, Mount Kalaga."],
  ['even-death', 'pp-tat-71.jpg', 'collectible:fbrito-magazine-066', 'Tattoo Magazine (lovers\' camp)', 'PowerPyx', PP_TAT_PAGE, ppTat(71), 'tattoo',
    "Tattoo-parlor shot of the unlocked \"Even Death Can't Part Us\" design ($1,710) on Jason's back right leg; the same magazine also unlocks 'One Life, One Love' ($1,710, Lucia's back right leg) — one file per item, named here. Spot: the red tent at Lover's Rock."],
  // --- 2 styles: VicePulse community screenshots ---
  ['square-goatee', 'vp-magazine-034.webp', 'collectible:fbrito-magazine-034', 'Styling Magazine: Square Goatee (Jason)', 'VicePulse', 'https://vicepulse.games/gta-6/map/places/magazine-034', 'https://vicepulse.games/images/leonida/magazine-034.webp', 'spot',
    "The Square Goatee magazine lying on the bed inside the Key Lento trailer; the magazine is small in frame — this is the best published shot of the pickup (community screenshot, 960x720). Cross-checked against space4games' style-guide hero, which shows the same trailer bedroom and the same magazine on the bed. Converted from the published .webp to .jpg for the bundle (format only; no crop, no recolour)."],
  ['dazzle', 'vp-magazine-053.webp', 'collectible:fbrito-magazine-053', 'Dazzle', 'VicePulse', 'https://vicepulse.games/gta-6/map/places/magazine-053', 'https://vicepulse.games/images/leonida/gta6-magazine-053.webp', 'spot',
    "The Dazzle magazine lying on the round ottoman at the Capri spot (3rd floor); community screenshot, 320x180, magazine small in frame — the best published shot found. The second Dazzle copy at Port Gellhorn (magazine-083) is the same magazine at a second spot (covered-by-tier); its community screenshot shows the pool area with no magazine visible. Converted from the published .webp to .jpg for the bundle (format only; no crop, no recolour)."],
  // --- 1 scrapbook: Middle East Gamer ---
  ['martha-and-lyles-scrapbook', 'meg-scrapbook.jpg', 'collectible:fbrito-magazine-110', "Book: Martha and Lyle's Scrapbook", 'Middle East Gamer', 'https://www.middleeastgamer.com/gta-6-bonnie-and-clyde-easter-egg/', 'https://www.middleeastgamer.com/wp-content/uploads/2026/11/gta-6-martha-lyle-scrapbook.jpg', 'spread',
    "Martha and Lyle's scrapbook open on the 'Leonida Lovebirds Strike Again' newspaper cutting, held in hands; visually confirmed. Found in the trunk of Martha's Vamos in the abandoned Bonanza shed."],
];

mkdirSync(outDir, { recursive: true });
const records = [];
for (const [slug, stagedFile, itemId, title, sourceSite, sourcePage, imageUrl, how, note] of PICKS) {
  const src = resolve(staged, stagedFile);
  if (!existsSync(src)) throw new Error(`staged file missing: ${stagedFile}`);
  const dest = resolve(outDir, `${slug}--front.jpg`);
  if (stagedFile.endsWith('.webp')) {
    // Format conversion only (the test requires .jpg): no crop, no recolour.
    execFileSync('python3', ['-c',
      `from PIL import Image; im = Image.open(${JSON.stringify(src)}).convert('RGB'); im.save(${JSON.stringify(dest)}, quality=95)`,
    ], { stdio: 'inherit' });
  } else {
    copyFileSync(src, dest);
  }
  const buf = readFileSync(dest);
  records.push({
    itemId, kind: 'magazine', title, view: 'front',
    sourceSite, sourcePage, imageUrl,
    localFile: `public/assets/other-collectibles/${slug}--front.jpg`,
    how, note,
    bytes: buf.length,
    sha256: createHash('sha256').update(buf).digest('hex'),
    format: 'jpg',
  });
  console.log(`bundled ${slug}--front.jpg (${buf.length} bytes) -> ${itemId}`);
}

const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const existing = new Set(manifest.resolved.map((r) => r.itemId));
for (const r of records) {
  if (existing.has(r.itemId)) throw new Error(`duplicate itemId already in manifest: ${r.itemId}`);
}
manifest.resolved.push(...records);
writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
console.log(`manifest now has ${manifest.resolved.length} resolved records (${records.length} new)`);
