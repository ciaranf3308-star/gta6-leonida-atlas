# ViceWire card-pictures audit — the 216 missing slots

**Date:** 2026-12-01 · **Auditor:** Track A Part 1 (research-only — nothing downloaded, bundled or changed) · **Baseline:** v0.33.7 card-art lane (480 slots: 238 front / 26 back-only / 216 missing; 269 files bundled from GTADB + Push Square + meowdb). Missing list reproduced exactly from `src/data/card-checklist.generated.ts` vs `src/data/card-art.generated.ts` and cross-checked against `hidden_files/v0337-cardart/COVERAGE.md`.

**Picture standard (from the task):** a still image showing the card's face/artwork, on a guide/wiki page the app could bundle with provenance. Location screenshots do NOT count. YouTube thumbnails and video frames do NOT count. Panini physical-card designs do NOT count — they are different artwork from the in-game card face.

## Headline verdict

- **Confirmed NEW face images found: 17** (16 with image URLs in hand + 1 variant-confirmed whose image URL was not captured in the text fetch — Funny Bones Orange, see §Follow-ups). 16 are from Push Square, 1 from thedailycheckpoint.
- **Revised missing count if all 17 hold: 216 → 199.** Front coverage 238 → 255 of 480.
- **The Flamingos (0/24) + America's Next Top Hooker (0/24) claim is FALSE.** Push Square published 4 Flamingos card faces on 2026-11-25 and 1 ANTH face on 2026-11-25 — both before the v0.33.7 lane ran on 2026-11-30 — and thedailycheckpoint published a 5th Flamingos front (Charlie Spears) on 2026-11-29. Flamingos goes 0/24 → 5/24; ANTH 0/24 → 1/24. **The lane missed Push Square's non-dancer set guides entirely** — it only ever checked the three dancer-set guides (Delights / Nine1Nine / Jack of Hearts). It also never checked PowerPyx, thedailycheckpoint, gta-nexus, lorenzone.fr or Leonida Wikis at all.
- **meowdb + GTADB re-checks found zero new pictures.** Their "no picture" positions for the dancer sets / ANTH / Flamingos still hold on those two sites.
- **Biggest unresolved lead: PowerPyx screenshots.** Up to ~91 further slots have a PowerPyx per-card screenshot attached; whether any given screenshot shows the card's face clearly enough to bundle is unverified (text fetch cannot render images). Same question for ~17 gta-nexus pins with attached images. Both need a live-browser visual check — see §Leads and §Follow-ups.
- **⚠️ Terms flag (new): Push Square visibly prohibits redistribution.** Its Terms of Use prohibit "any redistribution or reproduction of part or all of the contents in any form" except personal non-commercial extracts, and its Image Rights policy says it charges publishers who use its images without a licence, retrospectively via a recovery agent. The user's 2026-11-30 override ("scrape and bundle them anyway", provenance + takedown mandatory) was made before this was documented. The override is the user's call — but bundling 16 Push Square faces now carries a known, documented reuse prohibition. See §Terms / reuse notes.
- **Correction caught during verification:** three faces first read as finds turned out to be already covered, and are recorded as duplicates, NOT finds: The Educated Woman (White, Push Square Right Wing §14) and Great Uncle Sam & President Blunt (White, §35, titled "Red White & Boom") — `src/data/card-art.generated.ts` already holds fronts for both (the lane bundled them, evidently from meowdb rows); and Demario Richardson (Gold, thedailycheckpoint Vol. 1) — the art file already holds `demario-richardson--gold-front.webp` (the meowdb Penetrators section figure the lane bundled). And one genuine find was first mislabeled as covered: **Charlie Spears (standard, Flamingos)** — thedailycheckpoint Vol. 1 publishes its front and the art file has no record for the slot at all. The 17 above is the verified count; every find in this audit was checked against the art file, not just against the missing list.

## Totals by set (missing before → after this audit)

| Set | Was missing | Found | Still missing |
| --- | ---: | ---: | ---: |
| Nine1Nine Dancers | 29 | 0 | 29 |
| Jack of Hearts Dancers | 28 | 0 | 28 |
| Vice City Flamingos | 24 | 5 | 19 |
| America's Next Top Hooker | 24 | 1 | 23 |
| Right Wing: America's Hero | 24 | 4 | 20 |
| Liberty City Penetrators | 22 | 1 | 21 |
| Ed Comics Universe | 19 | 3 | 16 |
| Delights Dancers | 14 | 0 | 14 |
| Los Santos Corkers | 12 | 0 | 12 |
| The Legends of Ratface | 5 | 2 | 3 |
| Los Santos Panic | 4 | 0 | 4 |
| Vice City Manatees | 3 | 0 | 3 |
| Liberty City Swingers | 3 | 1 | 2 |
| Liberty City Wrath | 3 | 0 | 3 |
| Vice City Club De Fútbol | 2 | 0 | 2 |
| **Total** | **216** | **17** | **199** |

## How variants were determined (method)

Push Square numbers its sections #N and that number IS the in-game card number. PowerPyx's per-set guides give the in-game card number → variant mapping (e.g. Right Wing Card 22 = Immigrantasma Red, Card 14 = Educated Woman White, Card 35 = Great Uncle Sam & President Blunt White; Ratface Card 6 = Diddler Blue, Card 19 = Ratster Purple; ED Card 10 = Side Effect Blue, Card 27 = Funny Bones Orange, Card 34 = Right Wing Bronze). Every Push Square face in this audit was cross-checked against PowerPyx's card number and against GTADB's variant-labelled location tables and the repo checklist's own pickup directions (same place = same card). Naming note: PowerPyx calls standard variants "(White)" and the checklist's "Light Blue" = PowerPyx "(Blue)". Where a Push Square face could NOT be matched to a checklist slot it is recorded under §Faces with no slot, not counted as a find.

## Nine1Nine Dancers — 29 missing, 0 found, 29 still missing

Sources checked for this set: Push Square Nine1Nine guide (7 face sections, updated 2026-11-29 — no new faces beyond the 6 the lane bundled; §20 Jesenia = Silver, already covered); PowerPyx Nine1Nine (only Serena Gold named, rest "?"); GTADB hub Nine1Nine table + Aimie (Pink)/Jesenia (Silver) illustrated entries (already covered); meowdb rows (names-only); gta-nexus pins (Jesenia Silver + Meghan Gold have attached images — face-vs-location UNVERIFIED, see §Leads).

| Slot | Verdict | Source / evidence |
| --- | --- | --- |
| Aimie (Deep Red) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Aimie (purple) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Braelynn (pink) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Braelynn (purple) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Chrissie (Deep Red) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Chrissie (purple) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Clarissa (bronze) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Clarissa (gold) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Clarissa (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Georgia (Deep Red) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Georgia (pink) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Jesenia (bronze) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Jesenia (gold) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Julia (gold) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Julia (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Lavinia (Deep Red) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Lavinia (pink) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Lavinia (purple) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Lenora (Deep Red) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Lenora (pink) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Lenora (purple) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Louise (bronze) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Louise (gold) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Louise (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Meghan (bronze) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Meghan (gold) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Meghan (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Serena (bronze) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Serena (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |

## Jack of Hearts Dancers — 28 missing, 0 found, 28 still missing

Sources checked for this set: Push Square JoH guide (9 face sections, updated 2026-11-30 22:18 — §13 Malena (Red) is a checklist EXTRA, not a slot, so no new find; §20 Jesenia-equivalent n/a; the other 8 faces are the ones the lane bundled); PowerPyx JoH (all 36 named with screenshots — face visibility UNVERIFIED, see §Leads); GTADB hub JoH table + Pricilla Pace (Silver)/MonaLi$a (Gold) illustrated entries (already covered); meowdb rows (names-only); gta-nexus pins (Brianna Blue Deep Red / MonaLi$a Bronze + Gold / Pricilla Pace Silver have attached images — face-vs-location UNVERIFIED).

| Slot | Verdict | Source / evidence |
| --- | --- | --- |
| Brianna Blue (pink) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Brianna Blue (purple) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Christel (Deep Red) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Christel (pink) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Christel (purple) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Jada Watts (gold) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Jada Watts (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Jemila (Deep Red) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Jemila (pink) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Jemila (purple) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Kadisha (Deep Red) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Kadisha (pink) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Kadisha (purple) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Kelly (pink) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Kelly (purple) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Lexi Campbell (bronze) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Lexi Campbell (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Malena (Deep Red) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Malena (purple) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| MonaLi$a (bronze) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| MonaLi$a (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Pricilla Pace (bronze) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Pricilla Pace (gold) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Vanessa (bronze) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Vanessa (gold) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Vanessa (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Zaria “RI RI” Luckett (bronze) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Zaria “RI RI” Luckett (gold) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |

## Vice City Flamingos — 24 missing, 5 found, 19 still missing

Sources checked for this set: Push Square Flamingos guide (4 faces — all 4 are new finds, see table); PowerPyx Flamingos (all 24 named with screenshots — face visibility UNVERIFIED); GTADB Flamingos guide + hub (location tables only, no card images — see the Charlie Spears note in the finds table: the hub text claims card artwork for that entry but no image URL was retrievable); meowdb Flamingos section (names-only + Angel Cienfuegos Blue EXTRA figure); thedailycheckpoint Vol. 1 (5 Flamingos fronts shown — 4 duplicate the PS finds + Charlie Spears, NEW FIND; Elias Delgado Panini design does NOT count — different artwork); gta-nexus pins (Angel Cienfuegos / Elias Delgado / Harold Toye have attached images — face-vs-location UNVERIFIED, variants unlabeled).

| Slot | Verdict | Source / evidence |
| --- | --- | --- |
| Angel Cienfuegos (Light Blue) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Angel Cienfuegos (pink) | **FOUND** | [https://images.pushsquare.com/317785a7e239c/8-angel-cienfuegos-card-location-5.900x.jpg](https://images.pushsquare.com/317785a7e239c/8-angel-cienfuegos-card-location-5.900x.jpg) — Push Square Flamingos guide §8; variant = in-game Card 8 Pink (PowerPyx/GTADB location: Abismo Key restroom fence) |
| Angel Cienfuegos (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Bill Norton (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Charlie Spears (standard) | **FOUND** | [https://thedailycheckpoint.com/wp-content/uploads/2026/11/charlie-spears-standard-gemini.webp](https://thedailycheckpoint.com/wp-content/uploads/2026/11/charlie-spears-standard-gemini.webp) — thedailycheckpoint Vol. 1, "Charlie Spears Standard card front, Vice City Flamingos, in-game inspection capture" — captioned "In-game capture: GTADB". NOTE: the art file has no record for this slot at all (it is one of the 216). The GTADB hub text also claims its Charlie Spears entry has card artwork and lorenzone.fr links "Pickup, map and card front on GTADB" — but no Charlie image URL was retrievable from the GTADB hub/guide text fetch, so the bundlable still is the thedailycheckpoint-hosted file; the GTADB original is a possible second source, unverified. |
| Elias Delgado (Light Blue) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Elias Delgado (pink) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Elias Delgado (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Harold Toye (Light Blue) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Harold Toye (pink) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Harold Toye (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Jude Flores (standard) | **FOUND** | [https://images.pushsquare.com/e03c7644738ef/2-jude-flores-card-location-5.900x.jpg](https://images.pushsquare.com/e03c7644738ef/2-jude-flores-card-location-5.900x.jpg) — Push Square Flamingos guide §2 |
| Julian Cruz (bronze) | **FOUND** | [https://images.pushsquare.com/7e48ec2d36eb0/16-julian-cruz-card-location-5.900x.jpg](https://images.pushsquare.com/7e48ec2d36eb0/16-julian-cruz-card-location-5.900x.jpg) — Push Square Flamingos guide §16; variant = in-game Card 16 Bronze (PowerPyx: red/white mobile home bookshelf, Port Gellhorn) |
| Julian Cruz (gold) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Julian Cruz (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Julian Hall (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Mateo Caballero (bronze) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Mateo Caballero (gold) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Mateo Caballero (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Sammy Woodsworth (standard) | **FOUND** | [https://images.pushsquare.com/fe8ee7fe3c684/1-sammy-woodsworth-card-location-5.900x.jpg](https://images.pushsquare.com/fe8ee7fe3c684/1-sammy-woodsworth-card-location-5.900x.jpg) — Push Square Flamingos guide §1 ("This is what it looks like") |
| Thunder Lee (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Ulysses Whitlock (bronze) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Ulysses Whitlock (gold) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Ulysses Whitlock (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |

## America's Next Top Hooker — 24 missing, 1 found, 23 still missing

Sources checked for this set: Push Square ANTH guide (1 face — Drake Silver, new find); PowerPyx ANTH (only Kalvyn, Chastity, Kalisha Silver named, rest "?"); GTADB ANTH guide + hub (location tables only); meowdb ANTH section (names-only; page states the set shows no card art); IGN ANTH wiki guide (location text only, no images at all); thedailycheckpoint Vol. 2 preview promises "the single pictured card of America's Next Top Hooker" — volumes 2–4 not found in search as of 2026-12-01 (see §Leads); gta-nexus pins (Drake Bronze + Sapphire Gold have attached images — face-vs-location UNVERIFIED).

| Slot | Verdict | Source / evidence |
| --- | --- | --- |
| Angel (bronze) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Angel (gold) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Angel (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Bambi (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Beverly (bronze) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Beverly (gold) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Beverly (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Boris (bronze) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Boris (gold) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Boris (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Chastity (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Crystal (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Diego (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Drake (bronze) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Drake (gold) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Drake (silver) | **FOUND** | [https://images.pushsquare.com/26217a4e1db2b/14-drake-card-location-3.900x.jpg](https://images.pushsquare.com/26217a4e1db2b/14-drake-card-location-3.900x.jpg) — Push Square ANTH guide §14; variant = in-game Card 14 Silver (island E/SE of Key Lento, tent + deck chair; GTADB/IGN/exputer agree Silver) |
| Kalisha (bronze) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Kalisha (gold) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Kalisha (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Kalvyn (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Sapphire (bronze) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Sapphire (gold) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Sapphire (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Skyla (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |

## Right Wing: America's Hero — 24 missing, 4 found, 20 still missing

Sources checked for this set: Push Square Right Wing guide (6 faces — 4 are new finds, see table; The Educated Woman (White) §14 and Great Uncle Sam & President Blunt (White) §35 duplicate art the lane already bundled — see §Headline verdict correction); PowerPyx Right Wing (all 36 named with screenshots — face visibility UNVERIFIED); GTADB Right Wing guide + hub (location tables only; hub lists only Flamer Red/White + Right Wing Red); meowdb rows (imaged variants are a different subset from the missing ones); gta-nexus pins (Immigrantasma Red + Right Wing White have attached images — both duplicates of PS finds; President Quinn + an unlabeled Right Wing pin have images — face-vs-location UNVERIFIED, variant ambiguous).

| Slot | Verdict | Source / evidence |
| --- | --- | --- |
| Flamer (blue) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Flamer & Right Wing (red) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Flamer & Right Wing (white) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Great Uncle Sam (red) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Great Uncle Sam (white) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Great Uncle Sam & President Blunt (blue) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Great Uncle Sam & President Blunt (red) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Immigrantasma (red) | **FOUND** | [https://images.pushsquare.com/cc72fbf069ce2/22-immigrantasma-card-location-5.900x.jpg](https://images.pushsquare.com/cc72fbf069ce2/22-immigrantasma-card-location-5.900x.jpg) — Push Square Right Wing guide §22; variant = in-game Card 22 (PowerPyx; Abismo Key toilets, on top of toilet) |
| President Blunt (blue) | **FOUND** | [https://images.pushsquare.com/a207ee6d5fded/9-president-blunt-card-location-5.900x.jpg](https://images.pushsquare.com/a207ee6d5fded/9-president-blunt-card-location-5.900x.jpg) — Push Square Right Wing guide §9 (orange sofa, Old Post Rd bunker) |
| President Blunt (red) | **FOUND** | [https://images.pushsquare.com/c51ba9013923d/7-president-blunt-red-card-location-7.900x.jpg](https://images.pushsquare.com/c51ba9013923d/7-president-blunt-red-card-location-7.900x.jpg) — Push Square Right Wing guide §7 (I-404 billboard, Port Gellhorn) |
| President Blunt (white) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| President Quinn (blue) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| President Quinn (red) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| President Quinn (white) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Right Wing (blue) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Right Wing (red) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Right Wing (white) | **FOUND** | [https://images.pushsquare.com/b39ec04960834/right-wing-2.900x.jpg](https://images.pushsquare.com/b39ec04960834/right-wing-2.900x.jpg) — Push Square Right Wing guide §5; variant = in-game Card 5 (PowerPyx; bulletin board, Redshaw's Gas & General Store, Mount Kalaga) |
| Right Wing vs Left Wing (blue) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Right Wing vs Left Wing (white) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Right Wing's Truck (blue) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Right Wing's Truck (red) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Right Wing's Truck (white) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| They (blue) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| They (red) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |

## Liberty City Penetrators — 22 missing, 1 found, 21 still missing

Sources checked for this set: Push Square Penetrators guide (1 face — Remy Herbert Bright Orange, new find; Demario Richardson Gold face is the meowdb section figure, already covered); PowerPyx Penetrators (only 4 named, rest "?"); GTADB Penetrators guide + hub (location tables only; hub illustrates Noah Marcus Gold + Remy Herbert Orange, both already covered); meowdb rows (all 24 imageless); thedailycheckpoint Vol. 1 (Demario Richardson Gold + Noah Marcus Gold fronts — both already covered); gta-nexus pins (Noah Marcus has an attached image — face-vs-location UNVERIFIED, variant unlabeled; Noah Marcus Bronze + Silver are both missing).

| Slot | Verdict | Source / evidence |
| --- | --- | --- |
| Alexander Avain (Bright Orange) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Alexander Avain (Navy Blue) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Alexander Avain (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Asher Rodriguez (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| D'Angelou Miles (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Demario Richardson (bronze) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Demario Richardson (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Dimitri Petrov (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Lamont Berry (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Lev Volkov (bronze) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Lev Volkov (gold) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Lev Volkov (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Noah Marcus (bronze) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Noah Marcus (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Remy Herbert (Bright Orange) | **FOUND** | [https://images.pushsquare.com/c141770c5d505/12-remy-herbert-card-location-5.900x.jpg](https://images.pushsquare.com/c141770c5d505/12-remy-herbert-card-location-5.900x.jpg) — Push Square Penetrators guide §12; variant = in-game Card 12 (basketball cage, Surfside Dr, Key Lento, by backpack; GTADB hub + thedailycheckpoint confirm Orange at that court) |
| Remy Herbert (Navy Blue) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Remy Herbert (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Rion Yapa (Bright Orange) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Rion Yapa (Navy Blue) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Rion Yapa (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Taylor Blanc (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Wenyen Deng (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |

## Ed Comics Universe — 19 missing, 3 found, 16 still missing

Sources checked for this set: Push Square ED guide (3 faces — all 3 are new finds, see table); PowerPyx ED (all 36 named with screenshots — face visibility UNVERIFIED); GTADB ED guide (36-variant location table; only General Surgeon Pink pickup photos, already bundled) + hub (Femi-Nemesis Bronze illustrated, already covered); meowdb rows (exactly the 19 missing rows imageless); gta-nexus pins (Capsule + Great Uncle Sam have attached images — face-vs-location UNVERIFIED; "Great Uncle Sam" has no ED slot and is likely the Right Wing-set card misfiled).

| Slot | Verdict | Source / evidence |
| --- | --- | --- |
| Capsule (orange) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Capsule (pink) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Diagnosis (Light Blue) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Diagnosis (pink) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Dr. Placebo (Light Blue) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Dr. Placebo (pink) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Fornicator (Light Blue) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Funny Bones (orange) | **FOUND — IMAGE URL NOT CAPTURED** | Push Square ED guide §27; variant = in-game Card 27 (PowerPyx; water tower, northern Port Gellhorn, card by plastic chair). The text fetch of the §27 section carried no image link (Images footnote jumps 11 → 13) — the face image is on the page but its URL needs a live-browser re-check before bundling. |
| Funny Bones (pink) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| General Surgeon (Light Blue) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| General Surgeon (orange) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| MR.I (Light Blue) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Ratface (bronze) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Ratface (gold) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Right Wing (bronze) | **FOUND** | [https://images.pushsquare.com/1c2fb6918295f/34-right-wing-card-location-7.900x.jpg](https://images.pushsquare.com/1c2fb6918295f/34-right-wing-card-location-7.900x.jpg) — Push Square ED guide §34; variant = in-game Card 34 (PowerPyx; 247 Gas roof, Key Lento, next to slushy cup). NOTE: this is the ED Comics "Right Wing" card, NOT the Right Wing: America's Hero set card. |
| Right Wing (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Side Effect (Light Blue) | **FOUND** | [https://images.pushsquare.com/0071cca1f36e4/10-side-effect-card-location-5.900x.jpg](https://images.pushsquare.com/0071cca1f36e4/10-side-effect-card-location-5.900x.jpg) — Push Square ED guide §10; variant = in-game Card 10 "Blue" (PowerPyx; checklist "Light Blue" = PowerPyx "Blue"; bedroom, Port Gellhorn trailer) |
| Vaccerine (Light Blue) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Vaccerine (orange) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |

## Delights Dancers — 14 missing, 0 found, 14 still missing

Sources checked for this set: Push Square Delights guide (5 face sections, updated 2026-11-28 — Vicki/Harley/Thelma/Tracy already covered; §15 Officer XXX is a checklist EXTRA, not a slot); PowerPyx Delights (only Vicki, Harley, Amber, Tracy, Nevaeh named — Amber + Nevaeh screenshots exist, face visibility UNVERIFIED); GTADB Delights guide (Vicki front+back, already bundled) + hub table (18 named, no other images); meowdb Delights section (names-only; page states the set shows no card art); gta-nexus pins (Cleo Standard + Nevaeh Standard have attached images — face-vs-location UNVERIFIED).

| Slot | Verdict | Source / evidence |
| --- | --- | --- |
| Amber (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Chip (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Cleo (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Crystal (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Cyrus (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Daisy (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Jason (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Kandi (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Lance (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Lucky (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Mario (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Nevaeh (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Nicole (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Perla (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |

## Los Santos Corkers — 12 missing, 0 found, 12 still missing

Sources checked for this set: Push Square Corkers guide (only Victor Maravilla face — already covered); GTADB Corkers guide (Victor Maravilla front+back, already bundled); meowdb rows (the 12 missing rows imageless); metaforge Corkers list (Franklin Turner Bronze + Carlos Larios Bronze/Gold locations in text, no face images seen); gta-nexus pins (Franklin Turner / Miguel Ayala / Victor Maravilla / Xavier Gomez — no attached image flagged for the missing slots).

| Slot | Verdict | Source / evidence |
| --- | --- | --- |
| Anthony Herndon (gold) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Carlos Larios (bronze) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Carlos Larios (gold) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Franklin Turner (bronze) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Jonah Clemmons (Deep Red) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Jonah Clemmons (Navy Blue) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Samuel Buono (Deep Red) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Samuel Buono (Navy Blue) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Samuel Buono (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Terrence Jackson (Navy Blue) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Terrence Jackson (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Xavier Gomez (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |

## The Legends of Ratface — 5 missing, 2 found, 3 still missing

Sources checked for this set: Push Square Ratface guide (2 faces — both new finds, see table; plus Wokester Blue / Swallow Purple / Death of Swallow Blue faces, all already covered); PowerPyx Ratface (all 36 named with screenshots — face visibility UNVERIFIED; remaining missing iFred Blue / iFred Maroon / Wokester Purple all have screenshots attached); GTADB hub Ratface table (4 named, no images); meowdb rows (the 5 missing rows imageless — no Ratface section on the page); thedailycheckpoint Facebook post 2026-11-29 shows a Wokester Ratface card front, variant not determinable from the post text (Wokester Blue covered, Wokester Purple missing — see §Leads); gta-nexus pins (Ratster ×2 + Todd Lang + Captain Kreuks have attached images — face-vs-location UNVERIFIED; Ratster Purple duplicates the PS find).

| Slot | Verdict | Source / evidence |
| --- | --- | --- |
| Diddler (blue) | **FOUND** | [https://images.pushsquare.com/054f84132bf38/6-diddler-card-location-5.900x.jpg](https://images.pushsquare.com/054f84132bf38/6-diddler-card-location-5.900x.jpg) — Push Square Ratface guide §6; variant = in-game Card 6 (PowerPyx; locker beneath bleachers, Aqua Stadium, Gloriana Key) |
| iFred (blue) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| iFred (Maroon) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| The Ratster (purple) | **FOUND** | [https://images.pushsquare.com/12de891cc3a72/the-ratster-6.900x.jpg](https://images.pushsquare.com/12de891cc3a72/the-ratster-6.900x.jpg) — Push Square Ratface guide §19; variant = in-game Card 19 (PowerPyx; rail at top of Buckskin Swamp lookout tower) |
| Wokester (purple) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |

## Los Santos Panic — 4 missing, 0 found, 4 still missing

Sources checked for this set: Push Square Panic guide (only Marquise Bernard / Santiago Lopez / Christian Freeman-type faces — all already covered; no face for Jackson Belton, Nikkander Orlov Purple, Quinton Allen Silver or Terrance Ericks Gold); GTADB hub Panic entries (Marquise Bernard illustrated, already covered); meowdb rows (the 4 missing rows imageless); gta-nexus pins (an unlabeled Panic Gold card + Jackson Belton + Quinton Allen have attached images — face-vs-location UNVERIFIED; the Gold pin may be Terrance Ericks Gold but the person is unlabeled).

| Slot | Verdict | Source / evidence |
| --- | --- | --- |
| Jackson Belton (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Nikkander Orlov (purple) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Quinton Allen (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Terrance Ericks (gold) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |

## Vice City Manatees — 3 missing, 0 found, 3 still missing

Sources checked for this set: Push Square Manatees guide (only Georgie Macklerath Silver face — already covered); PowerPyx Manatees (all 24 named with screenshots — face visibility UNVERIFIED; Gouwan Marcus standard + Dominic Brizzolato Bronze + Georgie Macklerath Bronze all have screenshots); meowdb rows (the 3 missing rows imageless); thedailycheckpoint Vol. 1 (Georgie Macklerath Silver front — already covered; Maleek Rivers Panini design does NOT count); gta-nexus pins (Georgie Macklerath has an attached image — face-vs-location UNVERIFIED, but the pin note matches the Bronze location: "terrace deck of the big house on the water, by the boat dock" = Corsair Key pier deck per lorenzone).

| Slot | Verdict | Source / evidence |
| --- | --- | --- |
| Dominic Brizzolato (bronze) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Georgie Macklerath (bronze) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Gouwan Marcus (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |

## Liberty City Swingers — 3 missing, 1 found, 2 still missing

Sources checked for this set: Push Square Swingers guide (1 face — Ichiro Yamada Silver, new find; Christian Freeman face already covered); PowerPyx Swingers (only 4 named, rest "?"); GTADB Swingers guide + hub (location tables only); meowdb rows (Duke King Navy Blue + Ichiro Yamada Gold/Silver imageless); thedailycheckpoint Vol. 1 (Ichiro Yamada Silver front — duplicates the PS find; Christian Freeman Silver front — already covered).

| Slot | Verdict | Source / evidence |
| --- | --- | --- |
| Duke King (Navy Blue) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Ichiro Yamada (gold) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Ichiro Yamada (silver) | **FOUND** | [https://images.pushsquare.com/53fc410c90354/ichiro-yamada-card-location-7.900x.jpg](https://images.pushsquare.com/53fc410c90354/ichiro-yamada-card-location-7.900x.jpg) — Push Square Swingers guide §23; variant = in-game Card 23 (PowerPyx; Port VC Terminal E baggage room, big wooden table; GTADB/exputer/thegameswiki/showgamer/retrobroker confirm Silver) |

## Liberty City Wrath — 3 missing, 0 found, 3 still missing

Sources checked for this set: Push Square Wrath guide (Dartanyon Pearson face only — already covered; Armando Ibarra Jr. has location shots only, no face image); GTADB hub Wrath entries (no images); meowdb rows (Armando Ibarra Jr. / James Bowery Navy Blue / Robbie Stine Gold imageless); gta-nexus pins (Robbie Stine has an attached image — face-vs-location UNVERIFIED, variant unlabeled; Robbie Stine Silver pin exists separately and is already covered).

| Slot | Verdict | Source / evidence |
| --- | --- | --- |
| Armando Ibarra Jr. (standard) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| James Bowery (Navy Blue) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Robbie Stine (gold) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |

## Vice City Club De Fútbol — 2 missing, 0 found, 2 still missing

Sources checked for this set: Push Square Club de Fútbol guide (Lupin Juarez / Ayokunumi Kasimu / Anne Florence faces — all already covered); GTADB hub (Lupin Juarez illustrated, already covered); meowdb rows (Ellie Burke Teal + Ian Harris Silver imageless); thedailycheckpoint Vol. 1 (Lupin Juarez + Anne Florence Teal + Ayokunumi Kasimu fronts — all already covered); gta-nexus pins (one unlabeled Club de Fútbol pin has an attached image — face-vs-location UNVERIFIED, person/variant unresolvable from text).

| Slot | Verdict | Source / evidence |
| --- | --- | --- |
| Ellie Burke (teal) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |
| Ian Harris (silver) | CONFIRMED-UNPUBLISHED | No still face image found on any source checked for this set (see sources line above). |

## Faces found on guide pages that map to NO slot (not counted)

| Face | Where | Why not a find |
| --- | --- | --- |
| Malena (Red), Jack of Hearts | Push Square JoH guide §13 — https://images.pushsquare.com/d77c6cd96712c/13-malena-red-card-location-6.900x.jpg | The checklist has Malena Red as `checklistSlot: false` (an extra, not one of the 480 slots). PowerPyx confirms it is in-game Card 13, but the app has no slot for it. |
| Officer XXX, Delights | Push Square Delights guide §15 — https://images.pushsquare.com/bba6512eaf9ed/15-officer-xxx-card-location-5.900x.jpg | No checklist slot (already recorded as unmapped by the v0.33.7 lane). |
| Angel Cienfuegos (Blue), Flamingos | meowdb Flamingos section figure | Blue is an EXTRA, not one of the 480 slots (already recorded by the lane). |
| Armando Ibarra Jr., Wrath | Push Square Wrath guide | Location shots only — no "what it looks like" face image. Still no slot picture. |
| Jesenia #20, Nine1Nine | Push Square Nine1Nine guide §20 — https://images.pushsquare.com/b149934196e07/gta-6-jesenia-card-location-5.900x.jpg | Resolved as Jesenia (Silver), already covered: the location (sandbar off the north coast of Permit Keys, parasol / pink-umbrella table) matches the checklist's Jesenia Silver spotDescription exactly ("Red circular table surrounded by short log stools on the beach, sandbar off the north coast, Permit Keys"). Duplicate, not a find. |

## Duplicates confirmed while auditing (face exists, slot already covered)

Push Square faces that duplicate already-bundled art: Right Wing vs Left Wing (Red) #28, Wokester (Blue) #27 Ratface, Swallow (Purple) #16 Ratface, Death of Swallow (Blue) #30 Ratface, General Surgeon (Pink) #5 ED, Femi-Nemesis (Bronze) #28 ED, Demario Richardson (Gold) #21 Penetrators (meowdb figure), Georgie Macklerath (Silver) #17 Manatees, Christian Freeman (Swingers), Marquise Bernard + Santiago Lopez (Panic), Lionel Taber + Bingo Johnson (Pounders), Bryson Powers + Carl Kasey + Leroy Rook + Kyle Lewicki + Beck R. Heffer (Narcos), Dartanyon Pearson (Wrath), Lupin Juarez + Ayokunumi Kasimu + Anne Florence (Club de Fútbol), all 12 Backyard Wrestling cards, Victor Maravilla (Corkers), Vicki (Delights), **The Educated Woman (White) #14 Right Wing** and **Great Uncle Sam & President Blunt (White) #35 Right Wing (titled "Red White & Boom")** — both first read as finds and corrected during verification against `card-art.generated.ts` (fronts already bundled). GTADB hub illustrated entries are all duplicates of already-covered slots (Carl Kasey, Lupin Juarez, Dartanyon Pearson, Remy Herbert Orange, Noah Marcus Gold, Santiago Lopez, Carl Camp, Marquise Bernard, Laki Maivia Bronze, Pricilla Pace Silver, MonaLi$a Gold, Aimie Pink, Jesenia Silver, Femi-Nemesis Bronze). (Charlie Spears is NOT in this list: the hub text claims card artwork for that entry, but no image URL was retrievable from the hub fetch and the lane bundled nothing for it — see the Charlie Spears find note.) thedailycheckpoint Vol. 1 duplicates: Carl Kasey, Beck R. Heffer Orange, Bryson Powers, Kyle Lewicki Silver, Leroy Rook Silver, Georgie Macklerath Silver, Lupin Juarez, Anne Florence Teal, Ayokunumi Kasimu, Christian Freeman Silver, Noah Marcus Gold, Demario Richardson Gold, Remy Herbert Orange, Victor Maravilla, Vicki.

## Leads — images that may exist but are UNVERIFIED (need a live-browser visual check)

None of these is counted in the 17 finds. Each needs a human/visual look at the actual image to answer one question: does it show the card's FACE clearly enough to bundle, or only the location/pickup?

### 1. PowerPyx per-card screenshots — up to ~91 slots

PowerPyx set guides attach 3–4 screenshots to (nearly) every card. The text fetch gives filenames only (e.g. `gta-6-right-wing-americas-hero-5-1…5-4-300x169.jpg`) and no alt text, so face visibility cannot be established from text. Slots with a PowerPyx screenshot attached, by set (counts are the still-missing slots after the 17 finds):

- **Vice City Flamingos — 19 remaining**: Angel Cienfuegos Light Blue/Silver, Bill Norton, Elias Delgado Light Blue/Pink/Silver, Harold Toye Light Blue/Pink/Silver, Julian Cruz Gold/Silver, Julian Hall, Mateo Caballero Bronze/Gold/Silver, Thunder Lee, Ulysses Whitlock Bronze/Gold/Silver. Guide: https://www.powerpyx.com/gta-6-vice-city-flamingos-collectible-card-set-locations/
- **Right Wing: America's Hero — 20 remaining**: Flamer & Right Wing Red/White, Flamer Blue, Great Uncle Sam & President Blunt Blue/Red, Great Uncle Sam Red/White, President Blunt White, President Quinn Blue/Red/White, Right Wing vs Left Wing Blue/White, Right Wing Blue/Red, Right Wing's Truck Blue/Red/White, They Blue/Red. Guide: https://www.powerpyx.com/gta-6-right-wing-americas-hero-collectible-card-set-locations/
- **Ed Comics Universe — 16 remaining**: Capsule Orange/Pink, Diagnosis Light Blue/Pink, Dr. Placebo Light Blue/Pink, Fornicator Light Blue, Funny Bones Pink, General Surgeon Light Blue/Orange, MR.I Light Blue, Ratface Bronze/Gold, Right Wing Silver, Vaccerine Light Blue/Orange. (Right Wing Silver is PowerPyx Card 35.) Guide: https://www.powerpyx.com/gta-6-ed-comics-universe-collectible-card-set-locations/
- **The Legends of Ratface — 3 remaining**: iFred Blue, iFred Maroon, Wokester Purple. Guide: https://www.powerpyx.com/gta-6-the-legends-of-ratface-collectible-card-set-locations/
- **Vice City Manatees — 3 remaining**: Gouwan Marcus (standard), Dominic Brizzolato Bronze, Georgie Macklerath Bronze. Guide: https://www.powerpyx.com/gta-6-vice-city-manatees-collectible-card-set-locations/
- **Delights Dancers — 2**: Amber (standard), Nevaeh (standard). Guide: https://www.powerpyx.com/gta-6-delights-dancers-collectible-card-set-locations/ (only 5 cards named; the other 13 Delights slots are "?" with no screenshots).
- **Jack of Hearts Dancers — 28 remaining**: PowerPyx JoH names all 36 with screenshots; the 8 already-covered faces are Kelly Deep Red, Brianna Blue Deep Red, Malena Pink, Zaria Silver, MonaLi$a Gold, Lexi Campbell Gold, Pricilla Pace Silver, Jada Watts Bronze. Guide: https://www.powerpyx.com/gta-6-jack-of-hearts-dancers-collectible-card-set-locations/
- **Liberty City Penetrators / Swingers / America's Next Top Hooker**: PowerPyx names only 4 / 4 / 3 cards respectively and the named ones are already covered — no further PowerPyx lead for these sets.
- **Nine1Nine Dancers**: PowerPyx names only Serena (Gold); rest "?" — no lead.

### 2. gta-nexus.com pins with attached images — ~17 missing slots (face-vs-location unverified)

gta-nexus is a community interactive map (5,531 locations, 959 photo references). 171 pins carry an "Image available" flag, but the text fetch exposes no image URLs and the pin detail is a JS map the text fetch cannot render — so whether any attached photo shows a card face or only the pickup spot is unverified. Pins whose card maps to a still-missing slot (page: https://www.gta-nexus.com/gta-6/collectible-cards/):

- **America's Next Top Hooker**: Drake (Bronze) — "In the bathroom"; Sapphire (Gold) — "On top of the tower".
- **Delights Dancers**: Cleo (Standard) — "small warehouse besides a river" (also Capri + Port Gellhorn pins with images); Nevaeh (Standard) — also a Key Lento pin with image ("yellow box on top of the cabinet").
- **Jack of Hearts Dancers**: MonaLi$a (Bronze).
- **Liberty City Penetrators**: Noah Marcus (variant unlabeled, "In the garage" — Bronze and Silver both missing).
- **Liberty City Wrath**: Robbie Stine (variant unlabeled, "Break in through the garage door: it is on the table" — Gold is the missing variant; Silver pin exists separately and is covered).
- **Los Santos Panic**: unlabeled Panic (Gold) card ("In the garage" — Terrance Ericks Gold is the missing Gold slot, but the person is unlabeled); Jackson Belton; Quinton Allen (variant unlabeled — Silver is the missing variant).
- **Vice City Flamingos**: Angel Cienfuegos (variant unlabeled — Light Blue and Silver missing, Pink found); Elias Delgado (variant unlabeled — all three variants missing); Harold Toye (variant unlabeled — all three variants missing).
- **Vice City Manatees**: Georgie Macklerath (variant unlabeled, but the pin note — "terrace deck of the big house on the water, by the boat dock" — matches the Bronze location per lorenzone: Corsair Key pier deck).
- **Ed Comics Universe**: Capsule (variant unlabeled — Orange and Pink missing); "Great Uncle Sam" (no ED slot; likely the Right Wing-set card misfiled).
- **Right Wing: America's Hero**: President Quinn (variant unlabeled — Blue/Red/White all missing; one pin "On top of the billboard by the road" has an image, one "In the office" does not); unlabeled Right Wing pin ("At the top of the tower, in a corner" — Blue/Red/White all missing).
- **Nine1Nine Dancers**: Meghan (Gold) — image attached.
- **Vice City Club De Fútbol**: one unlabeled pin with image (person/variant unresolvable from text; only Ellie Burke Teal + Ian Harris Silver are missing).
- Duplicates on gta-nexus (image attached, slot already covered): Immigrantasma Red, Right Wing White, Ratster (×2), Jesenia Silver, Brianna Blue Deep Red, MonaLi$a Gold, Pricilla Pace Silver, Femi-Nemesis, General Surgeon, Laki Maivia, Maximus Goldbart, Leroy Rook Gold, Todd Lang, Captain Kreuks, Thien Trinh Silver, all Backyard Wrestling pins.

### 3. Leonida Wikis (leonidawikis.com) — per-card pages with IGN screenshots; scope unknown

Each card gets a page (e.g. https://leonidawikis.com/en/collectibles/collectible-cards/vice-city-flamingos-sammy-woodsworth) with a hosted screenshot credited "Screenshots: IGN". The Sammy Woodsworth image is described by lorenzone.fr as "the in-game card front" — but that is the one card already found via Push Square, so it proves the format, not a new find. Unknown: how many of the 480 cards have pages, and whether their screenshots show faces. Needs a scope check (site index / search for the missing cards by name).

### 4. thedailycheckpoint Volumes 2–4 — not found (as of 2026-12-01)

Volume 1 (2026-11-29, updated 2026-11-30) claims 75 fronts across 4 volumes and previews: Volume 2 = Wrath, Corkers, Panic, Pounders + all 12 Backyard Wrestling + "the single pictured card of America's Next Top Hooker"; Volume 3 = dancer sets; Volume 4 = comics sets (Ratface, Right Wing, ED). No trace of volumes 2–4 in search as of 2026-12-01 — they may not be published yet. Re-check: if they appear, they are the most likely source for the remaining Wrath (3), Corkers (12), Panic (4) and ANTH (23) faces, since the author only prints cards he can show.
Also unresolved from this site: a Daily Checkpoint Facebook post (2026-11-29) shows a Wokester (Legends of Ratface) card front, "card 1 of 36" — variant not determinable from the post text. Wokester Blue is covered; Wokester Purple is missing. Needs a look at the image/article to resolve.

### 5. Video-only — does NOT count under the picture standard (recorded so it is not re-chased as stills)

- lorenzone.fr checklist (updated 2026-12-01): "See 32 card fronts on video" — all timestamped video, no still face images of its own. Its links point to GTADB / PowerPyx / gta6zero / Leonida Wikis. One useful pointer: Sammy Woodsworth front via Leonida Wikis (see §3).
- Cavaliers Gaming video (per lorenzone changelog 2026-11-27): map + pickup + card front for Demario Richardson Gold (already covered — meowdb figure; thedailycheckpoint front duplicates it), General Surgeon Pink (covered), Ratster Purple (found via Push Square). Video only.
- NIXNE video: Vicki + Bryson Powers fronts (both covered). Video only.
- lorenzone "8 collector photographs, 4 pickup diagrams": pickup photos/diagrams, not card faces (e.g. Marquise Bernard photo shows the person, described as "Bernard wears a yellow jersey on the card front" — the photo is of the pickup, and the GTADB front for that card is already bundled).

### 6. Panini physical cards — do NOT count (different artwork)

thedailycheckpoint Vol. 1 interleaves licensed Panini physical-trading-card designs (Elias Delgado Pink special, Carl Kasey, Anne Florence Super Speed, Maleek Rivers Elite Autograph, Mario Rugama) with in-game fronts. The Panini designs are visibly different artwork from the in-game card faces (see also the Rockstar × Panini promo collages circulating on Facebook, 2026-11-25). They must never be bundled as a slot's picture — that would be an invented face. Same for any "official design" that is not the in-game inspection capture.

## Terms / reuse notes (per source — what was visibly found, not assumed)

| Source | Visible reuse position |
| --- | --- |
| **Push Square** (Hookshot Media Ltd) | **PROHIBITS redistribution.** Terms of Use (pushsquare.com/terms): "Any redistribution or reproduction of part or all of the contents in any form is prohibited" except printing/downloading extracts for personal non-commercial use, or copying to individual third parties for personal use with acknowledgement as source. "You may not, except with our express written permission, distribute or commercially exploit the content. Nor may you transmit it or store it in any other website or other form of electronic retrieval system." Ownership policy / Image Rights: Push Square "wish[es] to protect the copyright of our images"; images are sometimes licensed for a fee, "or a fee will be charged to publishers who use our images without license retrospectively using a recovery agent." **This covers the 16 Push Square faces in the 17 finds.** The images are also Rockstar game captures, a second rights layer. |
| **GTADB** | No reuse prohibition seen on the guide/hub pages checked. Images carry an on-page credit line: "© Rockstar Games · GTADB · PlayCentral PS5 gameplay". (The v0.33.7 lane already bundled 7 GTADB files under the user's override.) |
| **meowdb / NiaDB** | Footer credit request, not a prohibition: "Using this data on your site, in an app or through an AI tool? Credit NiaDB with a link to this page." No card-face images found here for the missing slots anyway. |
| **PowerPyx** | No reuse prohibition seen on the set-guide pages checked. No terms page reviewed in this audit. |
| **thedailycheckpoint** | No reuse prohibition seen on the Vol. 1 page. Images are captioned with their capture source ("In-game capture: GTADB / Push Square") where borrowed. No terms page reviewed. |
| **gta-nexus** | Self-describes as an "Independent fan companion. Community locations are source-linked and not independently verified." No reuse prohibition seen on the pages checked. Contributor photos; provenance would be the pin, not a publisher. |
| **IGN** | No reuse prohibition seen on the ANTH wiki guide page checked (location text only, no images). No terms page reviewed. |
| **lorenzone.fr** | No reuse prohibition seen. The page is a location checklist; its "32 card fronts" are video timestamps, not stills. |
| **Leonida Wikis** | Screenshots credited to IGN on-page ("Screenshots: IGN"). No terms page reviewed. |

Standing licence context: GTADB/meowdb DATA must never be imported into the app dataset (study for UX only). PICTURES are under the user's 2026-11-30 override (bundle with provenance + takedown mandatory, never presented as licensed/verified, never an invented face). This audit documents the Push Square prohibition so the override is applied with eyes open — it does not re-decide it.

## Sources checked (full list)

- **meowdb** — https://meowdb.com/gta6/collectibles/cards (crawled 2026-12-01 16:19 UTC; footer "Last updated 2026-11-30"). Fully read, 1,463 lines. No new images.
- **GTADB** — hub https://gtadb.net/articles/gta-6-collectible-cards-locations-guide/ (fully read, 823 lines); Flamingos / ANTH / Right Wing set guides; ED Comics guide https://gtadb.net/articles/gta-6-ed-comics-universe-trading-card-locations/ (only General Surgeon Pink photos — already bundled). Location tables only; no new faces.
- **Push Square** — index https://www.pushsquare.com/guides/gta-6-collectible-card-locations + all 18 set guides, fully read (published 2026-11-18/20/25/26, updated 2026-11-28/29/30). The source of 16 of the 17 finds. Dancer guides re-checked post-lane: no new faces (JoH §13 Malena Red is an extra; Nine1Nine §20 Jesenia is Silver, already covered; Delights §15 Officer XXX is an extra).
- **PowerPyx** — overview https://www.powerpyx.com/gta-6-all-collectible-card-sets-locations/ + set guides for Flamingos, Ratface, ED, Manatees, Penetrators, Swingers, ANTH, JoH, Nine1Nine, Delights (variant key + screenshot inventory; face visibility unverified).
- **IGN** — ANTH wiki guide https://openweb-ign.cdn.zephr.com/wikis/gta-6/All_America%27s_Next_Top_Hooker_Novelty_Card_Locations (location text only, no images).
- **thedailycheckpoint** — Vol. 1 https://thedailycheckpoint.com/gta-6-collectible-card-locations/ (2026-11-29, updated 2026-11-30; 19 pictured fronts, 1 new find — Charlie Spears standard; Demario Richardson Gold duplicates the meowdb figure the lane already bundled; all others duplicate already-covered art). Volumes 2–4 searched for, not found.
- **gta-nexus** — https://www.gta-nexus.com/gta-6/collectible-cards/ (4,194 lines; unique pins in lines 0–1219, regional repeats after; 171 "Image available" pins; face-vs-location unverified).
- **lorenzone.fr** — https://lorenzone.fr/blogs/news/gta-6-collectible-card-checklist-images-locations (updated 2026-12-01; location checklist; "32 card fronts on video" only).
- **Leonida Wikis** — https://leonidawikis.com/en/collectibles/collectible-cards/vice-city-flamingos-sammy-woodsworth (per-card page, IGN screenshot; scope unknown).
- **Spot-checked, no face images found**: GTA BOOM https://www.gtaboom.com/gta-6-collectible-card-locations-bbf1 (6 pickups, text only, all covered); Game8 (guide marked incomplete; no card-face guide found); showgamer.com (location tables + map, no faces); exputer https://gta.exputer.com/gta-6/collectibles/collectible-card-locations/ (137 pickup spots, location text); gta6info.com/wiki/Collectible_Cards (map screenshots = locations; sources Push Square); gta6land.com/en/map/card-locations (map, GTADB-sourced, no faces); metaforge.app/gta-6/gta-6-collectible-cards-all-sets (text + map pins, no faces seen); kingy.wiki (spots from PowerPyx/Push Square, no faces); evergamer gta6.evergamer.com/collectible-card-locations (tables from IGN/PowerPyx/GTABase, no faces); gta6zoom.com (table "includes images where available" — rows shown are "—" or map links, no card faces evidenced); dexerto.com/wikis/gta-6/collectible-card-locations/ (interactive map, no faces evidenced); gta.guide (text guide); digitalnexus.pl (text + one video frame); allthings.how/gta-6-collectible-cards-list/ (in-game descriptions only); gamemapa / nerdsnack / pro-gamer.gg / vicepulse / gta6collectiblesmap.com (text guides; no card pins/faces); gta.fandom.com (no card-face page surfaced in search).

## Follow-ups for a live-browser check (this subagent cannot do these)

1. **Capture the Funny Bones (Orange) image URL** — Push Square ED guide §27 (https://www.pushsquare.com/guides/gta-6-ed-comics-universe-card-locations). The face image is on the page; the text fetch dropped its link. Without the URL it cannot be bundled.
2. **PowerPyx face-visibility sweep** — open the PowerPyx set guides above and look at the per-card screenshots for the ~91 slots in §Leads-1. Record per slot: face clearly visible / location only / unclear. Prioritise Flamingos (19), Right Wing (20), ED (16), JoH (28).
3. **gta-nexus pin-photo sweep** — open the gta-nexus map pins listed in §Leads-2 and look at each attached photo: card face or pickup spot? Prioritise Drake Bronze, Sapphire Gold, Cleo, Nevaeh, MonaLi$a Bronze, Georgie Macklerath Bronze, Jackson Belton, Meghan Gold.
4. **Leonida Wikis scope check** — does the site have per-card pages (with face screenshots) for the still-missing cards, or only a handful? Search the site for the missing names.
5. **thedailycheckpoint Volumes 2–4 watch** — re-search in a few days; Volume 2 (Wrath/Corkers/Panic/Pounders/Backyard/ANTH single) and Volume 3 (dancers) are the most likely next finds. Also resolve the Wokester Facebook-post variant (Blue = covered, Purple = missing).
6. **Push Square terms decision** — confirm with the user that the 2026-11-30 override still stands now that Push Square's prohibition + retrospective-fee policy is documented, before bundling the 16 Push Square faces.

## What this audit did NOT do

No images downloaded, no files bundled, no code changed, no repo files modified (this report is the only file written). The 26 back-only slots were out of scope (they have art, just no front). The separate on-device report (user, 2026-12-01 12:28: no card image showing at all on his phone) is a live-serving issue, not this audit's scope — but it means even the 17 finds here should be verified on-device after any bundling lane, not assumed visible.
