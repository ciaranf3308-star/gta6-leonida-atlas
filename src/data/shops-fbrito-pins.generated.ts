/**
 * GENERATED — do not edit by hand. Rebuild with:
 *   node scripts/apply-fbrito-shops-import.mjs
 *
 * Candidate shop pins from the Open GTA 6 Map (fbritoferreira/gta6),
 * pinned commit 77cd5024140f8ff857363998a210750191d9c777 (downloaded 2026-11-30,
 * 2,048,012 bytes, SHA-256
 * 289628ee…e3a1631, 5,838 records,
 * CC BY 4.0), cross-referenced against gtatown's public API
 * (https://gtatown.com/api/v1 — no key). Positions always come from
 * fbrito, never from gtatown's compilation, except the 11
 * gtatown-API pins (no fbrito record within 100u — see the manifest).
 * See hidden_files/v0335-shops/JOIN-REPORT.md (provenance note +
 * takedown procedure) and scripts/fbrito-shops-manifest.json
 * (the per-record join: fbrito id, kind, gt cross-reference).
 *
 * These are CANDIDATE pins, evidence "approximate": the pin sits on the
 * converted coordinate, not on a verified in-game position. Never move
 * a host-pinned slot to match one. No pin carries 'enterable': fbrito
 * never states enterability per shop, so no robbery-shop / interior
 * opportunity derives from these pins. No screenshots or printed text
 * are bundled. Counts: 806 pins — street-food 159, restaurant 132, bar 128, clothes 75, convenience-store 69, gas-station 45, arcade 31, weapons 20, pay-n-spray 19, pawn-shop 17, electronics 17, shoe-shop 17, pool 17, hair-salon 15, liquor-store 13, tattoo 10, mod-shop 8, car-wash 7, vehicle-rental 5, mini-golf 2.
 */
import type { Place } from '../domain/types';

export const GENERATED_FBRITO_SHOP_PLACES: Place[] = [
  {
    "id": "shop:fbrito-convenience-store-002",
    "title": "247 - Key Lento",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0u).",
    "category": "food-drink",
    "position": {
      "x": -2000,
      "y": -5344
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-003",
    "title": "Xero Food Mart - Southside",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1667.2,
      "y": -2192
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-004",
    "title": "Waning Sands Gas Station",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Stays as its own pin 30u from L3287 \"Gas Station\" — a different opportunity at the same building.",
    "category": "vehicles",
    "position": {
      "x": -291.2,
      "y": 4211.2
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Waning Sands",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-vehicle-mod-shop-004",
    "title": "Whisler Motorsport",
    "description": "Vehicle mod shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -6422.4,
      "y": 2604.8
    },
    "layerId": "shops-vehicles",
    "tags": [
      "mod-shop",
      "#modshop",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-007",
    "title": "Leonida Key Lento Mini Mart",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": -2800,
      "y": -6294.4
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-fence-002",
    "title": "La Perle Pawn Shop",
    "description": "Pawn shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 4.6u).",
    "category": "food-drink",
    "position": {
      "x": -617.6,
      "y": 1654.4
    },
    "layerId": "shops-pawn",
    "tags": [
      "pawn-shop",
      "#fence",
      "retail",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-ammu-nation-003",
    "title": "Vice City Gun & Pawn",
    "description": "Ammu-Nation gun shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "weapons",
    "position": {
      "x": -1248,
      "y": 646.4
    },
    "layerId": "shops-weapons",
    "tags": [
      "weapons",
      "#guns",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-fence-004",
    "title": "Hamlet Pawn",
    "description": "Pawn shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 6.3u).",
    "category": "food-drink",
    "position": {
      "x": -2547.2,
      "y": -3628.8
    },
    "layerId": "shops-pawn",
    "tags": [
      "pawn-shop",
      "#fence",
      "retail",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-008",
    "title": "Hamlet Convenience Store",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -2755.2,
      "y": -3350.4
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-005",
    "title": "Lost Mines Souvenirs",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "style",
    "position": {
      "x": -6252.8,
      "y": -691.2
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-tattoo-002",
    "title": "The Inked Mermaid",
    "description": "Tattoo parlour. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -2112,
      "y": -5484.8
    },
    "layerId": "shops-style",
    "tags": [
      "tattoo",
      "#tattoos",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-016",
    "title": "Southside Gas Station (North)",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "vehicles",
    "position": {
      "x": -1699.2,
      "y": -1756.8
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-010",
    "title": "247 - Waning Sands",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -297.6,
      "y": 4236.8
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Waning Sands",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-ammu-nation-004",
    "title": "Iron & Oak",
    "description": "Ammu-Nation gun shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "weapons",
    "position": {
      "x": -256,
      "y": 1846.4
    },
    "layerId": "shops-weapons",
    "tags": [
      "weapons",
      "#guns",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-food-and-drink-015",
    "title": "Cluckin' Bell",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1753.6,
      "y": -2505.6
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-food-and-drink-016",
    "title": "Bayshore Burger Shot",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1465.6,
      "y": 1817.6
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-017",
    "title": "Ron Gas",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -86.4,
      "y": 1923.2
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-011",
    "title": "RON Stop'N'Snack - Bayside",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -67.2,
      "y": 1936
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-car-wash-008",
    "title": "RON Car Wash - Bayside",
    "description": "Car wash. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "vehicles",
    "position": {
      "x": -54.4,
      "y": 1936
    },
    "layerId": "shops-vehicles",
    "tags": [
      "car-wash",
      "#carwash",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-ammu-nation-005",
    "title": "Barrage Gun Supply",
    "description": "Ammu-Nation gun shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "weapons",
    "position": {
      "x": -6422.4,
      "y": -6348.8
    },
    "layerId": "shops-weapons",
    "tags": [
      "weapons",
      "#guns",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-ammu-nation-006",
    "title": "Chuck’s Tackle & Shot",
    "description": "Ammu-Nation gun shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "weapons",
    "position": {
      "x": -2131.2,
      "y": -5539.2
    },
    "layerId": "shops-weapons",
    "tags": [
      "weapons",
      "#guns",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-ammu-nation-007",
    "title": "Guns Aplenty!",
    "description": "Ammu-Nation gun shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "weapons",
    "position": {
      "x": -4835.2,
      "y": -3372.8
    },
    "layerId": "shops-weapons",
    "tags": [
      "weapons",
      "#guns",
      "fbrito-import"
    ],
    "region": "Watson Bay",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-ammu-nation-008",
    "title": "Richardson Hunting Supplies",
    "description": "Ammu-Nation gun shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "weapons",
    "position": {
      "x": -5564.8,
      "y": -1443.2
    },
    "layerId": "shops-weapons",
    "tags": [
      "weapons",
      "#guns",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-ammu-nation-010",
    "title": "Big Shots",
    "description": "Ammu-Nation gun shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "weapons",
    "position": {
      "x": -2310.4,
      "y": -3401.6
    },
    "layerId": "shops-weapons",
    "tags": [
      "weapons",
      "#guns",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-ammu-nation-011",
    "title": "Hamlet Traders",
    "description": "Ammu-Nation gun shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "weapons",
    "position": {
      "x": -2572.8,
      "y": -3049.6
    },
    "layerId": "shops-weapons",
    "tags": [
      "weapons",
      "#guns",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-ammu-nation-012",
    "title": "Tequesta Guns & Ammo",
    "description": "Ammu-Nation gun shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "weapons",
    "position": {
      "x": -1174.4,
      "y": -1196.8
    },
    "layerId": "shops-weapons",
    "tags": [
      "weapons",
      "#guns",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-ammu-nation-013",
    "title": "Vice City Firearms",
    "description": "Ammu-Nation gun shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "weapons",
    "position": {
      "x": -1353.6,
      "y": -595.2
    },
    "layerId": "shops-weapons",
    "tags": [
      "weapons",
      "#guns",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-ammu-nation-014",
    "title": "Martez Empenos",
    "description": "Ammu-Nation gun shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "weapons",
    "position": {
      "x": -1206.4,
      "y": 134.4
    },
    "layerId": "shops-weapons",
    "tags": [
      "weapons",
      "#guns",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-ammu-nation-015",
    "title": "Jackson Firearms",
    "description": "Ammu-Nation gun shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "weapons",
    "position": {
      "x": -1708.8,
      "y": 422.4
    },
    "layerId": "shops-weapons",
    "tags": [
      "weapons",
      "#guns",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-ammu-nation-016",
    "title": "Pawn & Gun - Crosstown",
    "description": "Ammu-Nation gun shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "weapons",
    "position": {
      "x": -748.8,
      "y": 656
    },
    "layerId": "shops-weapons",
    "tags": [
      "weapons",
      "#guns",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-ammu-nation-017",
    "title": "Quickscope",
    "description": "Ammu-Nation gun shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "weapons",
    "position": {
      "x": -652.8,
      "y": 217.6
    },
    "layerId": "shops-weapons",
    "tags": [
      "weapons",
      "#guns",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-ammu-nation-018",
    "title": "Black Eagle",
    "description": "Ammu-Nation gun shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "weapons",
    "position": {
      "x": -2563.2,
      "y": 1376
    },
    "layerId": "shops-weapons",
    "tags": [
      "weapons",
      "#guns",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-ammu-nation-019",
    "title": "Zenon’s Pawn Shop",
    "description": "Ammu-Nation gun shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "weapons",
    "position": {
      "x": -1116.8,
      "y": 1318.4
    },
    "layerId": "shops-weapons",
    "tags": [
      "weapons",
      "#guns",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-ammu-nation-021",
    "title": "Prestige Firearms",
    "description": "Ammu-Nation gun shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "weapons",
    "position": {
      "x": 1683.2,
      "y": 1379.2
    },
    "layerId": "shops-weapons",
    "tags": [
      "weapons",
      "#guns",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-ammu-nation-022",
    "title": "Tactical Outlet Guns",
    "description": "Ammu-Nation gun shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "weapons",
    "position": {
      "x": -2012.8,
      "y": 2812.8
    },
    "layerId": "shops-weapons",
    "tags": [
      "weapons",
      "#guns",
      "fbrito-import"
    ],
    "region": "Ambrosia",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-ammu-nation-024",
    "title": "Biff’s Gun Supply",
    "description": "Ammu-Nation gun shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "weapons",
    "position": {
      "x": -3296,
      "y": 4246.4
    },
    "layerId": "shops-weapons",
    "tags": [
      "weapons",
      "#guns",
      "fbrito-import"
    ],
    "region": "Ambrosia",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-ammu-nation-025",
    "title": "Rusty Willis Jr. Hunting Supplies",
    "description": "Ammu-Nation gun shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "weapons",
    "position": {
      "x": -3155.2,
      "y": 6963.2
    },
    "layerId": "shops-weapons",
    "tags": [
      "weapons",
      "#guns",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-car-wash-002",
    "title": "RON Car Wash - Salton",
    "description": "Car wash. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "vehicles",
    "position": {
      "x": -1984,
      "y": 198.4
    },
    "layerId": "shops-vehicles",
    "tags": [
      "car-wash",
      "#carwash",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-car-wash-003",
    "title": "Park N Glow",
    "description": "Car wash. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -1776,
      "y": -83.2
    },
    "layerId": "shops-vehicles",
    "tags": [
      "car-wash",
      "#carwash",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-car-wash-004",
    "title": "RON Car Wash - Balsero",
    "description": "Car wash. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "vehicles",
    "position": {
      "x": -2028.8,
      "y": 1148.8
    },
    "layerId": "shops-vehicles",
    "tags": [
      "car-wash",
      "#carwash",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-car-wash-005",
    "title": "Xero Car Wash - Southside",
    "description": "Car wash. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "vehicles",
    "position": {
      "x": -1696,
      "y": -2166.4
    },
    "layerId": "shops-vehicles",
    "tags": [
      "car-wash",
      "#carwash",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-car-wash-006",
    "title": "Xero Car Wash - La Perle",
    "description": "Car wash. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -588.8,
      "y": 1888
    },
    "layerId": "shops-vehicles",
    "tags": [
      "car-wash",
      "#carwash",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-006",
    "title": "Slinger - Southside",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "style",
    "position": {
      "x": -1756.8,
      "y": -2425.6
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-007",
    "title": "Slinger - Peacock Bay",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 11.7u).",
    "category": "style",
    "position": {
      "x": -1292.8,
      "y": -1641.6
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-008",
    "title": "Slinger - Tequesta",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "style",
    "position": {
      "x": -886.4,
      "y": -1033.6
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-009",
    "title": "Slinger - Downtown",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "style",
    "position": {
      "x": -758.4,
      "y": -281.6
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-010",
    "title": "Suburban",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "style",
    "position": {
      "x": -540.8,
      "y": -41.6
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-011",
    "title": "Urban Legendz",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "style",
    "position": {
      "x": -636.8,
      "y": 1174.4
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-012",
    "title": "Drip Drops",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -1004.8,
      "y": 1494.4
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-013",
    "title": "Slinger - Decor District",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -336,
      "y": 2099.2
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-014",
    "title": "This / That - Decor District",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "style",
    "position": {
      "x": -227.2,
      "y": 2323.2
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-015",
    "title": "Slinger - Ocean Beach",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": 1683.2,
      "y": 1344
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-016",
    "title": "Mid - Ocean Beach 1",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "style",
    "position": {
      "x": 1792,
      "y": 1350.4
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-017",
    "title": "This / That - Ocean Beach 1",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": 1744,
      "y": 579.2
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-018",
    "title": "Mid - Ocean Beach 2",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "style",
    "position": {
      "x": 1638.4,
      "y": 224
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-019",
    "title": "This / That - Ocean Beach 2",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "style",
    "position": {
      "x": 1705.6,
      "y": -150.4
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-020",
    "title": "This / That - Waning Sands",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "style",
    "position": {
      "x": -233.6,
      "y": 3958.4
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Waning Sands",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-021",
    "title": "Mid - Waning Sands",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "style",
    "position": {
      "x": -147.2,
      "y": 4032
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Waning Sands",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-022",
    "title": "Alpha Sports - Downtown",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -659.2,
      "y": -281.6
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-023",
    "title": "Endzone - Downtown",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "style",
    "position": {
      "x": -163.2,
      "y": -99.2
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-024",
    "title": "Eris",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -179.2,
      "y": 409.6
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-025",
    "title": "Alpha Sports - Ocean Beach 1",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": 1731.2,
      "y": -150.4
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-026",
    "title": "Endzone - Ocean Beach 1",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "style",
    "position": {
      "x": 1584,
      "y": 217.6
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-027",
    "title": "Alpha Sports - Ocean Beach 2",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": 1596.8,
      "y": 240
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-028",
    "title": "Endzone - Ocean Beach 2",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": 1744,
      "y": 435.2
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-029",
    "title": "Alpha Sports - Ocean Beach 3",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": 1737.6,
      "y": 1180.8
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-030",
    "title": "Alpha Sports - Ocean Beach 4",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "style",
    "position": {
      "x": 1827.2,
      "y": 1315.2
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-031",
    "title": "Endzone - Washington Beach",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": 1888,
      "y": 1372.8
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-032",
    "title": "Alpha Sports - Waning Sands",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "style",
    "position": {
      "x": -147.2,
      "y": 3958.4
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Waning Sands",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-033",
    "title": "Nola - Capri",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "style",
    "position": {
      "x": -6892.8,
      "y": 275.2
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-034",
    "title": "Ferruccio Tucci - Capri",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -6934.4,
      "y": 371.2
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-035",
    "title": "Nola - Peacock Bay",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -1302.4,
      "y": -1635.2
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-036",
    "title": "Nola - Ocean Beach 1",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "style",
    "position": {
      "x": 1763.2,
      "y": -147.2
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-037",
    "title": "Ferruccio Tucci - Ocean Beach 1",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": 1865.6,
      "y": 691.2
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-038",
    "title": "Nola - Ocean Beach 2",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": 1676.8,
      "y": 1318.4
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-039",
    "title": "Ferruccio Tucci - Ocean Beach 2",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "style",
    "position": {
      "x": 1596.8,
      "y": 1308.8
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-040",
    "title": "Nola - Decor District",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -236.8,
      "y": 2176
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-041",
    "title": "Ferruccio Tucci - Decor District",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -243.2,
      "y": 2214.4
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-042",
    "title": "Ferruccio Tucci - Waning Sands",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "style",
    "position": {
      "x": -176,
      "y": 4051.2
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Waning Sands",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-043",
    "title": "Leroy’s",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -3168,
      "y": -6659.2
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-045",
    "title": "Billie’s Key Lento Gift Shop",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -2380.8,
      "y": -5862.4
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-046",
    "title": "Key Lento Kahuna",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "style",
    "position": {
      "x": -2166.4,
      "y": -5769.6
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-047",
    "title": "Souvenir Shop",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "style",
    "position": {
      "x": -2777.6,
      "y": 784
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-048",
    "title": "Dollar Domain",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -2777.6,
      "y": 732.8
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-049",
    "title": "Little Cuba Souvenir Store",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -1206.4,
      "y": 19.2
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-050",
    "title": "Telegraphe",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "style",
    "position": {
      "x": -310.4,
      "y": 156.8
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-051",
    "title": "Sea Swell Gifts",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0u).",
    "category": "style",
    "position": {
      "x": -304,
      "y": 32
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-052",
    "title": "Starboard Souvenirs",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 17.3u).",
    "category": "style",
    "position": {
      "x": -304,
      "y": 0
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-053",
    "title": "Vice Style",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "style",
    "position": {
      "x": -297.6,
      "y": 0
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-054",
    "title": "Sunshine Sally’s",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "style",
    "position": {
      "x": -300.8,
      "y": -12.8
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-055",
    "title": "Dock Ring Souvenirs",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "style",
    "position": {
      "x": -297.6,
      "y": -16
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-056",
    "title": "Coquina Box",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "style",
    "position": {
      "x": -272,
      "y": -41.6
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-057",
    "title": "Knick Knack Paddle Shack",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -262.4,
      "y": -51.2
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-058",
    "title": "Island Gifts",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -259.2,
      "y": -48
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-059",
    "title": "Washed Ashore Souvenirs",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "style",
    "position": {
      "x": -204.8,
      "y": -67.2
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-060",
    "title": "Coastal Souvenirs",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": 1817.6,
      "y": 508.8
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-061",
    "title": "De’luge Swimwear",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": 1884.8,
      "y": 857.6
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-062",
    "title": "Larry’s Lagoon",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "style",
    "position": {
      "x": 1852.8,
      "y": 1308.8
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-063",
    "title": "Waves",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": 1852.8,
      "y": 1350.4
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-064",
    "title": "Gifts A GoGo",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "style",
    "position": {
      "x": 1696,
      "y": 1241.6
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-065",
    "title": "Beach Please",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": 1580.8,
      "y": 1305.6
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-066",
    "title": "Nifty Threads Island Wear",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "style",
    "position": {
      "x": -2672,
      "y": -6118.4
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-067",
    "title": "Hamlet Thrift",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "style",
    "position": {
      "x": -2601.6,
      "y": -3593.6
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-068",
    "title": "Aline’s Thrift Store",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -1011.2,
      "y": 1430.4
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-069",
    "title": "Dr Froogal",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -374.4,
      "y": 1811.2
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-070",
    "title": "Bargain World",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -6358.4,
      "y": 2780.8
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-electronics-001",
    "title": "Zekes Gadgets (Hamlet)",
    "description": "Electronics shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u). Same name as a GTADB place >1000u away (chain / generic name) — imported as its own place with the area suffix.",
    "category": "food-drink",
    "position": {
      "x": -2592,
      "y": -3171.2
    },
    "layerId": "shops-food",
    "tags": [
      "electronics",
      "#electronics",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-electronics-002",
    "title": "Tech Point - Tequesta",
    "description": "Electronics shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": -681.6,
      "y": -838.4
    },
    "layerId": "shops-food",
    "tags": [
      "electronics",
      "#electronics",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-electronics-003",
    "title": "Electronick",
    "description": "Electronics shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -764.8,
      "y": -278.4
    },
    "layerId": "shops-food",
    "tags": [
      "electronics",
      "#electronics",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-electronics-004",
    "title": "Simply Sound",
    "description": "Electronics shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "food-drink",
    "position": {
      "x": -851.2,
      "y": 99.2
    },
    "layerId": "shops-food",
    "tags": [
      "electronics",
      "#electronics",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-electronics-005",
    "title": "Super Friki Inc.",
    "description": "Electronics shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -1235.2,
      "y": 288
    },
    "layerId": "shops-food",
    "tags": [
      "electronics",
      "#electronics",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-electronics-006",
    "title": "Cell Phone Zone",
    "description": "Electronics shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -729.6,
      "y": 892.8
    },
    "layerId": "shops-food",
    "tags": [
      "electronics",
      "#electronics",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-electronics-007",
    "title": "Electric Boulevard",
    "description": "Electronics shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -368,
      "y": 1564.8
    },
    "layerId": "shops-food",
    "tags": [
      "electronics",
      "#electronics",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-electronics-008",
    "title": "Best Priced Electrical Supplies",
    "description": "Electronics shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "food-drink",
    "position": {
      "x": -931.2,
      "y": 1644.8
    },
    "layerId": "shops-food",
    "tags": [
      "electronics",
      "#electronics",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-electronics-009",
    "title": "Tech Point - Ocean Beach",
    "description": "Electronics shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 19.4u).",
    "category": "food-drink",
    "position": {
      "x": 1462.4,
      "y": 1315.2
    },
    "layerId": "shops-food",
    "tags": [
      "electronics",
      "#electronics",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-electronics-010",
    "title": "Beta Audio and Electronics",
    "description": "Electronics shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": 1798.4,
      "y": 1315.2
    },
    "layerId": "shops-food",
    "tags": [
      "electronics",
      "#electronics",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-electronics-011",
    "title": "Easy Electronics",
    "description": "Electronics shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": 1849.6,
      "y": 1206.4
    },
    "layerId": "shops-food",
    "tags": [
      "electronics",
      "#electronics",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-electronics-012",
    "title": "ACPC",
    "description": "Electronics shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": 1779.2,
      "y": 905.6
    },
    "layerId": "shops-food",
    "tags": [
      "electronics",
      "#electronics",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-electronics-013",
    "title": "Aural Expert",
    "description": "Electronics shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "food-drink",
    "position": {
      "x": 1587.2,
      "y": 515.2
    },
    "layerId": "shops-food",
    "tags": [
      "electronics",
      "#electronics",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-electronics-014",
    "title": "Empowered Electronics",
    "description": "Electronics shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -1305.6,
      "y": 2899.2
    },
    "layerId": "shops-food",
    "tags": [
      "electronics",
      "#electronics",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-food-and-drink-017",
    "title": "Pollo Diablo - Hamlet",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 11.4u).",
    "category": "food-drink",
    "position": {
      "x": -2352,
      "y": -3257.6
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-food-and-drink-018",
    "title": "Frank’s Waffles",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1206.4,
      "y": -1228.8
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-food-and-drink-019",
    "title": "Marbles - Salton",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1286.4,
      "y": -809.6
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-food-and-drink-020",
    "title": "Pollo Diablo - VCIA",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1616,
      "y": -483.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-food-and-drink-021",
    "title": "Chacey’s - Salton",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2313.6,
      "y": 169.6
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-food-and-drink-022",
    "title": "Marbles - West Vice-Dale County",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -4416,
      "y": 246.4
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-food-and-drink-024",
    "title": "Burger Shot - Ocean Beach",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1721.6,
      "y": 179.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-food-and-drink-025",
    "title": "Pollo Diablo - Ocean Beach",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1648,
      "y": 291.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-food-and-drink-026",
    "title": "Taco Bomb - Belville",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1299.2,
      "y": 2540.8
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-food-and-drink-027",
    "title": "Peewees - Belville",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1382.4,
      "y": 2873.6
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-food-and-drink-028",
    "title": "Taco Bomb - Waning Sands",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -22.4,
      "y": 4217.6
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Waning Sands",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-food-and-drink-029",
    "title": "Pollo Diablo - Waning Sands",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -611.2,
      "y": 4851.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Waning Sands",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-food-and-drink-031",
    "title": "Marbles - Ambrosia",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -3081.6,
      "y": 4316.8
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Ambrosia",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-food-and-drink-032",
    "title": "Taco Bomb - West Kalaga",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -4259.2,
      "y": 7171.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-food-and-drink-033",
    "title": "Pollo Diablo - Millport",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1382.4,
      "y": 6438.4
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-fence-005",
    "title": "Brian's Lockup",
    "description": "Pawn shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -3251.2,
      "y": -6553.6
    },
    "layerId": "shops-pawn",
    "tags": [
      "pawn-shop",
      "#fence",
      "retail",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-fence-006",
    "title": "Donnie",
    "description": "Pawn shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2681.6,
      "y": -6054.4
    },
    "layerId": "shops-pawn",
    "tags": [
      "pawn-shop",
      "#fence",
      "retail",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-fence-007",
    "title": "Moses",
    "description": "Pawn shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6444.8,
      "y": 3283.2
    },
    "layerId": "shops-pawn",
    "tags": [
      "pawn-shop",
      "#fence",
      "retail",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-fence-008",
    "title": "Dunk's Trailer",
    "description": "Pawn shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6432,
      "y": 3696
    },
    "layerId": "shops-pawn",
    "tags": [
      "pawn-shop",
      "#fence",
      "retail",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-fence-009",
    "title": "Randy",
    "description": "Pawn shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2633.6,
      "y": 854.4
    },
    "layerId": "shops-pawn",
    "tags": [
      "pawn-shop",
      "#fence",
      "retail",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-footwear-001",
    "title": "Flip Flop House",
    "description": "Shoe shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "style",
    "position": {
      "x": -2419.2,
      "y": -5891.2
    },
    "layerId": "shops-style",
    "tags": [
      "shoe-shop",
      "#shoes",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-footwear-002",
    "title": "Callus - Capri",
    "description": "Shoe shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "style",
    "position": {
      "x": -6937.6,
      "y": 329.6
    },
    "layerId": "shops-style",
    "tags": [
      "shoe-shop",
      "#shoes",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-footwear-003",
    "title": "WHS - Downtown 1",
    "description": "Shoe shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -556.8,
      "y": -70.4
    },
    "layerId": "shops-style",
    "tags": [
      "shoe-shop",
      "#shoes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-footwear-004",
    "title": "Podium Sports - Downtown",
    "description": "Shoe shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "style",
    "position": {
      "x": -313.6,
      "y": 118.4
    },
    "layerId": "shops-style",
    "tags": [
      "shoe-shop",
      "#shoes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-footwear-005",
    "title": "WHS - Downtown 2",
    "description": "Shoe shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -310.4,
      "y": 243.2
    },
    "layerId": "shops-style",
    "tags": [
      "shoe-shop",
      "#shoes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-footwear-006",
    "title": "Callus - Decor District",
    "description": "Shoe shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "style",
    "position": {
      "x": -204.8,
      "y": 2243.2
    },
    "layerId": "shops-style",
    "tags": [
      "shoe-shop",
      "#shoes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-footwear-007",
    "title": "Callus - Ocean Beach 1",
    "description": "Shoe shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 22.6u).",
    "category": "style",
    "position": {
      "x": 1443.2,
      "y": 1289.6
    },
    "layerId": "shops-style",
    "tags": [
      "shoe-shop",
      "#shoes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-footwear-008",
    "title": "Podium Sports - Ocean Beach 1",
    "description": "Shoe shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": 1465.6,
      "y": 1292.8
    },
    "layerId": "shops-style",
    "tags": [
      "shoe-shop",
      "#shoes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-footwear-009",
    "title": "WHS - Ocean Beach",
    "description": "Shoe shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "style",
    "position": {
      "x": 1584,
      "y": 1225.6
    },
    "layerId": "shops-style",
    "tags": [
      "shoe-shop",
      "#shoes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-footwear-010",
    "title": "Callus - Ocean Beach 2",
    "description": "Shoe shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "style",
    "position": {
      "x": 1776,
      "y": 633.6
    },
    "layerId": "shops-style",
    "tags": [
      "shoe-shop",
      "#shoes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-footwear-011",
    "title": "Podium Sports - Ocean Beach 2",
    "description": "Shoe shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "style",
    "position": {
      "x": 1632,
      "y": 214.4
    },
    "layerId": "shops-style",
    "tags": [
      "shoe-shop",
      "#shoes",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-footwear-012",
    "title": "Podium Sports - Waning Sands",
    "description": "Shoe shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "style",
    "position": {
      "x": -275.2,
      "y": 3964.8
    },
    "layerId": "shops-style",
    "tags": [
      "shoe-shop",
      "#shoes",
      "fbrito-import"
    ],
    "region": "Waning Sands",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-footwear-013",
    "title": "Callus - Waning Sands",
    "description": "Shoe shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "style",
    "position": {
      "x": -230.4,
      "y": 4038.4
    },
    "layerId": "shops-style",
    "tags": [
      "shoe-shop",
      "#shoes",
      "fbrito-import"
    ],
    "region": "Waning Sands",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-footwear-014",
    "title": "WHS - Port Gellhorn",
    "description": "Shoe shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "style",
    "position": {
      "x": -6364.8,
      "y": 3891.2
    },
    "layerId": "shops-style",
    "tags": [
      "shoe-shop",
      "#shoes",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-haircut-004",
    "title": "Barnacle Beauties",
    "description": "Hair salon / barber. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -3203.2,
      "y": -6688
    },
    "layerId": "shops-style",
    "tags": [
      "hair-salon",
      "#hair",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-haircut-005",
    "title": "Lori Scott Hair & Beauty",
    "description": "Hair salon / barber. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -4953.6,
      "y": -3356.8
    },
    "layerId": "shops-style",
    "tags": [
      "hair-salon",
      "#hair",
      "fbrito-import"
    ],
    "region": "Watson Bay",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-haircut-006",
    "title": "Hair By Clair",
    "description": "Hair salon / barber. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -6937.6,
      "y": 179.2
    },
    "layerId": "shops-style",
    "tags": [
      "hair-salon",
      "#hair",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-haircut-008",
    "title": "Salon Pérez",
    "description": "Hair salon / barber. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -1052.8,
      "y": 150.4
    },
    "layerId": "shops-style",
    "tags": [
      "hair-salon",
      "#hair",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-haircut-009",
    "title": "Bellissima Hair Salon",
    "description": "Hair salon / barber. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -2806.4,
      "y": 755.2
    },
    "layerId": "shops-style",
    "tags": [
      "hair-salon",
      "#hair",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-haircut-010",
    "title": "Salon Belle",
    "description": "Hair salon / barber. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -1299.2,
      "y": 816
    },
    "layerId": "shops-style",
    "tags": [
      "hair-salon",
      "#hair",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-haircut-011",
    "title": "Fabiola’s Unisex Salon",
    "description": "Hair salon / barber. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "style",
    "position": {
      "x": -1206.4,
      "y": 1129.6
    },
    "layerId": "shops-style",
    "tags": [
      "hair-salon",
      "#hair",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-haircut-012",
    "title": "Crosstown Cutz",
    "description": "Hair salon / barber. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "style",
    "position": {
      "x": -624,
      "y": 1190.4
    },
    "layerId": "shops-style",
    "tags": [
      "hair-salon",
      "#hair",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-haircut-013",
    "title": "Clip & Fade",
    "description": "Hair salon / barber. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -291.2,
      "y": 1808
    },
    "layerId": "shops-style",
    "tags": [
      "hair-salon",
      "#hair",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-haircut-014",
    "title": "Oomph!",
    "description": "Hair salon / barber. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": 1910.4,
      "y": 1619.2
    },
    "layerId": "shops-style",
    "tags": [
      "hair-salon",
      "#hair",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-haircut-015",
    "title": "Gabriel Wexler",
    "description": "Hair salon / barber. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": 1852.8,
      "y": 598.4
    },
    "layerId": "shops-style",
    "tags": [
      "hair-salon",
      "#hair",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-haircut-016",
    "title": "A Better You",
    "description": "Hair salon / barber. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -1232,
      "y": 2899.2
    },
    "layerId": "shops-style",
    "tags": [
      "hair-salon",
      "#hair",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-haircut-017",
    "title": "Pearl House Hair Salon",
    "description": "Hair salon / barber. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "style",
    "position": {
      "x": -6326.4,
      "y": 3289.6
    },
    "layerId": "shops-style",
    "tags": [
      "hair-salon",
      "#hair",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-haircut-018",
    "title": "Captain Starlings Barber Shop",
    "description": "Hair salon / barber. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -2774.4,
      "y": 4339.2
    },
    "layerId": "shops-style",
    "tags": [
      "hair-salon",
      "#hair",
      "fbrito-import"
    ],
    "region": "Ambrosia",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-liquor-store-001",
    "title": "One Stop Liquor - Key Lento",
    "description": "Liquor store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -3091.2,
      "y": -6521.6
    },
    "layerId": "shops-food",
    "tags": [
      "liquor-store",
      "#liquor",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-liquor-store-002",
    "title": "Three Sheets Liquor",
    "description": "Liquor store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -2476.8,
      "y": -5974.4
    },
    "layerId": "shops-food",
    "tags": [
      "liquor-store",
      "#liquor",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-liquor-store-003",
    "title": "Discount Liquors",
    "description": "Liquor store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -1980.8,
      "y": -2160
    },
    "layerId": "shops-food",
    "tags": [
      "liquor-store",
      "#liquor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-liquor-store-004",
    "title": "Uncle Jack’s Liquor - Tequesta",
    "description": "Liquor store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -812.8,
      "y": -969.6
    },
    "layerId": "shops-food",
    "tags": [
      "liquor-store",
      "#liquor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-liquor-store-005",
    "title": "Liquor Store (Vice City)",
    "description": "Liquor store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u). Same name as a GTADB place >1000u away (chain / generic name) — imported as its own place with the area suffix.",
    "category": "food-drink",
    "position": {
      "x": -1296,
      "y": -396.8
    },
    "layerId": "shops-food",
    "tags": [
      "liquor-store",
      "#liquor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-liquor-store-006",
    "title": "Palmis Liquor",
    "description": "Liquor store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": -1065.6,
      "y": 1270.4
    },
    "layerId": "shops-food",
    "tags": [
      "liquor-store",
      "#liquor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-liquor-store-007",
    "title": "Dutch Courage",
    "description": "Liquor store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": -646.4,
      "y": 1216
    },
    "layerId": "shops-food",
    "tags": [
      "liquor-store",
      "#liquor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-liquor-store-008",
    "title": "Uncle Jack’s Liquor - Bayside",
    "description": "Liquor store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": -390.4,
      "y": 1257.6
    },
    "layerId": "shops-food",
    "tags": [
      "liquor-store",
      "#liquor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-liquor-store-009",
    "title": "Zak’s Liquor",
    "description": "Liquor store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "food-drink",
    "position": {
      "x": -748.8,
      "y": 1788.8
    },
    "layerId": "shops-food",
    "tags": [
      "liquor-store",
      "#liquor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-liquor-store-010",
    "title": "One Stop Liquor - Ocean Beach",
    "description": "Liquor store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "food-drink",
    "position": {
      "x": 1788.8,
      "y": 1395.2
    },
    "layerId": "shops-food",
    "tags": [
      "liquor-store",
      "#liquor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-liquor-store-011",
    "title": "Corked Wine Bank",
    "description": "Liquor store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": 1744,
      "y": 1014.4
    },
    "layerId": "shops-food",
    "tags": [
      "liquor-store",
      "#liquor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-liquor-store-012",
    "title": "Ocean Beach Liquor",
    "description": "Liquor store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": 1696,
      "y": 390.4
    },
    "layerId": "shops-food",
    "tags": [
      "liquor-store",
      "#liquor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-liquor-store-013",
    "title": "Ambrosia Liquors",
    "description": "Liquor store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "food-drink",
    "position": {
      "x": -3219.2,
      "y": 4259.2
    },
    "layerId": "shops-food",
    "tags": [
      "liquor-store",
      "#liquor",
      "fbrito-import"
    ],
    "region": "Ambrosia",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-vehicle-mod-shop-006",
    "title": "Coastal Auto Care",
    "description": "Vehicle mod shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "vehicles",
    "position": {
      "x": -3084.8,
      "y": -6611.2
    },
    "layerId": "shops-vehicles",
    "tags": [
      "mod-shop",
      "#modshop",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-vehicle-mod-shop-008",
    "title": "Two Wheel Fury Motorsports",
    "description": "Vehicle mod shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "vehicles",
    "position": {
      "x": -2057.6,
      "y": -2105.6
    },
    "layerId": "shops-vehicles",
    "tags": [
      "mod-shop",
      "#modshop",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-vehicle-mod-shop-009",
    "title": "Vice Auto Customs",
    "description": "Vehicle mod shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "vehicles",
    "position": {
      "x": -1606.4,
      "y": 390.4
    },
    "layerId": "shops-vehicles",
    "tags": [
      "mod-shop",
      "#modshop",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-vehicle-mod-shop-010",
    "title": "Lowballers Customs",
    "description": "Vehicle mod shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "vehicles",
    "position": {
      "x": -2246.4,
      "y": 294.4
    },
    "layerId": "shops-vehicles",
    "tags": [
      "mod-shop",
      "#modshop",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-vehicle-mod-shop-012",
    "title": "Stockyard Speedshop",
    "description": "Vehicle mod shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -246.4,
      "y": 1948.8
    },
    "layerId": "shops-vehicles",
    "tags": [
      "mod-shop",
      "#modshop",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-vehicle-mod-shop-013",
    "title": "Dirt Merchants",
    "description": "Vehicle mod shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "vehicles",
    "position": {
      "x": -6406.4,
      "y": 2790.4
    },
    "layerId": "shops-vehicles",
    "tags": [
      "mod-shop",
      "#modshop",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-vehicle-mod-shop-016",
    "title": "Ledford Motorcycle Workshop",
    "description": "Vehicle mod shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -5516.8,
      "y": 6950.4
    },
    "layerId": "shops-vehicles",
    "tags": [
      "mod-shop",
      "#modshop",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pay-n-spray-001",
    "title": "Pay 'n' Spray - Southwind",
    "description": "Pay 'n' Spray. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "vehicles",
    "position": {
      "x": -6432,
      "y": -6281.6
    },
    "layerId": "shops-vehicles",
    "tags": [
      "pay-n-spray",
      "#pay'n'spray",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pay-n-spray-002",
    "title": "Pay 'n' Spray - Key Lento",
    "description": "Pay 'n' Spray. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -2480,
      "y": -6044.8
    },
    "layerId": "shops-vehicles",
    "tags": [
      "pay-n-spray",
      "#pay'n'spray",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pay-n-spray-003",
    "title": "Pay 'n' Spray - Watson Bay",
    "description": "Pay 'n' Spray. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "vehicles",
    "position": {
      "x": -4979.2,
      "y": -3443.2
    },
    "layerId": "shops-vehicles",
    "tags": [
      "pay-n-spray",
      "#pay'n'spray",
      "fbrito-import"
    ],
    "region": "Watson Bay",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pay-n-spray-004",
    "title": "Pay 'n' Spray - Grassrivers",
    "description": "Pay 'n' Spray. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "vehicles",
    "position": {
      "x": -6304,
      "y": -665.6
    },
    "layerId": "shops-vehicles",
    "tags": [
      "pay-n-spray",
      "#pay'n'spray",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pay-n-spray-005",
    "title": "Pay 'n' Spray - Hamlet",
    "description": "Pay 'n' Spray. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "vehicles",
    "position": {
      "x": -2956.8,
      "y": -3443.2
    },
    "layerId": "shops-vehicles",
    "tags": [
      "pay-n-spray",
      "#pay'n'spray",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pay-n-spray-006",
    "title": "Pay 'n' Spray - Salton",
    "description": "Pay 'n' Spray. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -1571.2,
      "y": -1632
    },
    "layerId": "shops-vehicles",
    "tags": [
      "pay-n-spray",
      "#pay'n'spray",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pay-n-spray-007",
    "title": "Pay 'n' Spray - West Vice-Dale County",
    "description": "Pay 'n' Spray. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -4204.8,
      "y": -262.4
    },
    "layerId": "shops-vehicles",
    "tags": [
      "pay-n-spray",
      "#pay'n'spray",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pay-n-spray-008",
    "title": "Pay 'n' Spray - Downtown",
    "description": "Pay 'n' Spray. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "vehicles",
    "position": {
      "x": -627.2,
      "y": -252.8
    },
    "layerId": "shops-vehicles",
    "tags": [
      "pay-n-spray",
      "#pay'n'spray",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pay-n-spray-009",
    "title": "Pay 'n' Spray - Balsero",
    "description": "Pay 'n' Spray. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "vehicles",
    "position": {
      "x": -1824,
      "y": 358.4
    },
    "layerId": "shops-vehicles",
    "tags": [
      "pay-n-spray",
      "#pay'n'spray",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pay-n-spray-010",
    "title": "Pay 'n' Spray - La Perle",
    "description": "Pay 'n' Spray. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "vehicles",
    "position": {
      "x": -1126.4,
      "y": 1209.6
    },
    "layerId": "shops-vehicles",
    "tags": [
      "pay-n-spray",
      "#pay'n'spray",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pay-n-spray-011",
    "title": "Pay 'n' Spray - Stockyard",
    "description": "Pay 'n' Spray. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "vehicles",
    "position": {
      "x": -435.2,
      "y": 1747.2
    },
    "layerId": "shops-vehicles",
    "tags": [
      "pay-n-spray",
      "#pay'n'spray",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pay-n-spray-012",
    "title": "Pay 'n' Spray - Waxman Island",
    "description": "Pay 'n' Spray. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": 137.6,
      "y": 291.2
    },
    "layerId": "shops-vehicles",
    "tags": [
      "pay-n-spray",
      "#pay'n'spray",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pay-n-spray-013",
    "title": "Pay 'n' Spray - Ocean Beach",
    "description": "Pay 'n' Spray. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": 1836.8,
      "y": 918.4
    },
    "layerId": "shops-vehicles",
    "tags": [
      "pay-n-spray",
      "#pay'n'spray",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pay-n-spray-014",
    "title": "Pay 'n' Spray - Washington Beach",
    "description": "Pay 'n' Spray. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": 1494.4,
      "y": 2147.2
    },
    "layerId": "shops-vehicles",
    "tags": [
      "pay-n-spray",
      "#pay'n'spray",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pay-n-spray-015",
    "title": "Pay 'n' Spray - Waning Sands",
    "description": "Pay 'n' Spray. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": 320,
      "y": 3756.8
    },
    "layerId": "shops-vehicles",
    "tags": [
      "pay-n-spray",
      "#pay'n'spray",
      "fbrito-import"
    ],
    "region": "Waning Sands",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pay-n-spray-016",
    "title": "Pay 'n' Spray - Port Gellhorn",
    "description": "Pay 'n' Spray. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -6582.4,
      "y": 3907.2
    },
    "layerId": "shops-vehicles",
    "tags": [
      "pay-n-spray",
      "#pay'n'spray",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pay-n-spray-017",
    "title": "Pay 'n' Spray - Ambrosia",
    "description": "Pay 'n' Spray. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -2700.8,
      "y": 4016
    },
    "layerId": "shops-vehicles",
    "tags": [
      "pay-n-spray",
      "#pay'n'spray",
      "fbrito-import"
    ],
    "region": "Ambrosia",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pay-n-spray-018",
    "title": "Pay 'n' Spray - Grayson",
    "description": "Pay 'n' Spray. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -5747.2,
      "y": 6640
    },
    "layerId": "shops-vehicles",
    "tags": [
      "pay-n-spray",
      "#pay'n'spray",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pay-n-spray-019",
    "title": "Pay 'n' Spray - Millport",
    "description": "Pay 'n' Spray. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "vehicles",
    "position": {
      "x": -1081.6,
      "y": 6521.6
    },
    "layerId": "shops-vehicles",
    "tags": [
      "pay-n-spray",
      "#pay'n'spray",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-tattoo-003",
    "title": "Layin’ Ink",
    "description": "Tattoo parlour. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "style",
    "position": {
      "x": -2553.6,
      "y": -3449.6
    },
    "layerId": "shops-style",
    "tags": [
      "tattoo",
      "#tattoos",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-tattoo-004",
    "title": "Dominion Ink",
    "description": "Tattoo parlour. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "style",
    "position": {
      "x": -793.6,
      "y": -297.6
    },
    "layerId": "shops-style",
    "tags": [
      "tattoo",
      "#tattoos",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-tattoo-005",
    "title": "Hyper Ink",
    "description": "Tattoo parlour. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "style",
    "position": {
      "x": -1363.2,
      "y": 403.2
    },
    "layerId": "shops-style",
    "tags": [
      "tattoo",
      "#tattoos",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-tattoo-006",
    "title": "Cross My Heart Tattoos",
    "description": "Tattoo parlour. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "style",
    "position": {
      "x": -739.2,
      "y": 940.8
    },
    "layerId": "shops-style",
    "tags": [
      "tattoo",
      "#tattoos",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-tattoo-007",
    "title": "Inkomplete Tattoo Co.",
    "description": "Tattoo parlour. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "style",
    "position": {
      "x": -1177.6,
      "y": 1129.6
    },
    "layerId": "shops-style",
    "tags": [
      "tattoo",
      "#tattoos",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-tattoo-008",
    "title": "Twa Ponya Tattoo",
    "description": "Tattoo parlour. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -1046.4,
      "y": 1395.2
    },
    "layerId": "shops-style",
    "tags": [
      "tattoo",
      "#tattoos",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-tattoo-009",
    "title": "Black Spot Tattoo",
    "description": "Tattoo parlour. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": 1804.8,
      "y": 969.6
    },
    "layerId": "shops-style",
    "tags": [
      "tattoo",
      "#tattoos",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-tattoo-010",
    "title": "Blood Sugar Tattoo",
    "description": "Tattoo parlour. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "style",
    "position": {
      "x": -2739.2,
      "y": 4364.8
    },
    "layerId": "shops-style",
    "tags": [
      "tattoo",
      "#tattoos",
      "fbrito-import"
    ],
    "region": "Ambrosia",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-tattoo-011",
    "title": "Freedom Tattoo",
    "description": "Tattoo parlour. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "style",
    "position": {
      "x": -6396.8,
      "y": 3628.8
    },
    "layerId": "shops-style",
    "tags": [
      "tattoo",
      "#tattoos",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-005",
    "title": "The Fitz-Gerald Rooftop Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -1289.6,
      "y": -1939.2
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-006",
    "title": "Peacock Bay South Tower Rooftop Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "food-drink",
    "position": {
      "x": -1132.8,
      "y": -2060.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-007",
    "title": "Bar · Vice City",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1123.2,
      "y": -2137.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-008",
    "title": "Paradise RV Park Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -4089.6,
      "y": -3091.2
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Watson Bay",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-009",
    "title": "Bar · Hamlet",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2566.4,
      "y": -3324.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-010",
    "title": "Maximo Grill",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -2556.8,
      "y": -3369.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-011",
    "title": "Nate's Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "food-drink",
    "position": {
      "x": -4988.8,
      "y": -3596.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Watson Bay",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-012",
    "title": "Skeeter's",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": -2598.4,
      "y": -3888
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-013",
    "title": "Manatee's Rest",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": -1897.6,
      "y": -5504
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-014",
    "title": "The Cheeky Mutineer",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": -2528,
      "y": -5718.4
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-015",
    "title": "The Wonder Whale Picnic Area",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u). Stays as its own pin 47.2u from L332 \"Wonder Whale\" — a different opportunity at the same building.",
    "category": "food-drink",
    "position": {
      "x": -2899.2,
      "y": -6390.4
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-016",
    "title": "Crastenburg Hotel Poolside Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -2739.2,
      "y": -6416
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-017",
    "title": "La Medusa",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "food-drink",
    "position": {
      "x": -3308.8,
      "y": -6595.2
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-018",
    "title": "Chicky's Tiki Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6332.8,
      "y": -6540.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-020",
    "title": "Bar · Vice City",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2860.8,
      "y": 880
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-021",
    "title": "Zotico's",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": -2838.4,
      "y": 841.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-022",
    "title": "Mariposa Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -2745.6,
      "y": 700.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-023",
    "title": "La Vaca Sabrosa",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": -1206.4,
      "y": 25.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-025",
    "title": "Trouble & Strife",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": -1158.4,
      "y": 217.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-027",
    "title": "Bar · Capri",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -7136,
      "y": -89.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-028",
    "title": "Bar · Capri",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -7110.4,
      "y": 25.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-029",
    "title": "Bar · Capri",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6080,
      "y": -614.4
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-030",
    "title": "Bar · Capri",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6073.6,
      "y": -547.2
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-031",
    "title": "Bodega De Mora",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": -1174.4,
      "y": -1734.4
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-032",
    "title": "Bonds Bistro",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -1273.6,
      "y": -1628.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-033",
    "title": "Bar · Vice City",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1174.4,
      "y": -2121.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-034",
    "title": "Albany Hotel Poolside Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u). Stays as its own pin 36.4u from L13 \"Albany Hotel\" — a different opportunity at the same building.",
    "category": "food-drink",
    "position": {
      "x": 1971.2,
      "y": 1779.2
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-035",
    "title": "High Tide Hotel Rooftop Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": 1968,
      "y": 1875.2
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-036",
    "title": "Zaffre Poolside Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": 1852.8,
      "y": 2102.4
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-037",
    "title": "La Villette Rooftop Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "food-drink",
    "position": {
      "x": 1900.8,
      "y": 1907.2
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-038",
    "title": "Albany Hotel Outdoor Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u). Stays as its own pin 64.9u from L13 \"Albany Hotel\" — a different opportunity at the same building.",
    "category": "food-drink",
    "position": {
      "x": 2022.4,
      "y": 1785.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-039",
    "title": "High Tide Hotel Poolside Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "food-drink",
    "position": {
      "x": 2012.8,
      "y": 1884.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-040",
    "title": "Courtyard Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "food-drink",
    "position": {
      "x": -355.2,
      "y": 1740.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-041",
    "title": "Tamarro Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -444.8,
      "y": 1769.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-042",
    "title": "Lot6",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -473.6,
      "y": 1795.2
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-043",
    "title": "Bar · Vice City",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -441.6,
      "y": 1670.4
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-044",
    "title": "Hotel Sapphire Lounge Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1680,
      "y": 1852.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-045",
    "title": "Hotel Sapphire Poolside Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1750.4,
      "y": 1833.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-046",
    "title": "Y Hotel Outdoor Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 2064,
      "y": 1606.4
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-047",
    "title": "Y Hotel Indoor Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 2000,
      "y": 1584
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-048",
    "title": "Bar · Vice Beach",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1820.8,
      "y": 1350.4
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-049",
    "title": "Hotel Valetta Poolside Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Stays as its own pin 43.3u from L324 \"Hotel Valetta\" — a different opportunity at the same building.",
    "category": "food-drink",
    "position": {
      "x": 1830.4,
      "y": 1587.2
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-051",
    "title": "Bar · Vice Beach",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 2060.8,
      "y": 1200
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-052",
    "title": "Calique Rooftop Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 34.7u).",
    "category": "food-drink",
    "position": {
      "x": 1913.6,
      "y": 812.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-053",
    "title": "The Banana Hole Main Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1948.8,
      "y": 489.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-054",
    "title": "Ocean Bay Apartments Rooftop Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 2080,
      "y": 966.4
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-055",
    "title": "Ocean View Poolside Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0u).",
    "category": "food-drink",
    "position": {
      "x": 1952,
      "y": 640
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-056",
    "title": "The Shores Poolside Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": 1974.4,
      "y": 873.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-057",
    "title": "Ocean View Rooftop Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 31.5u).",
    "category": "food-drink",
    "position": {
      "x": 1964.8,
      "y": 668.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-058",
    "title": "Glamis Hotel Rooftop Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1958.4,
      "y": 720
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-059",
    "title": "Eden Grove",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1980.8,
      "y": 1081.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-060",
    "title": "The Banana Hole",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1942.4,
      "y": 483.2
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-061",
    "title": "The Emerald Rooftop Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1702.4,
      "y": 1052.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-062",
    "title": "Beach Rose Apartments Poolside Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1174.4,
      "y": 998.4
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-063",
    "title": "Igigi Food & Wine",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -323.2,
      "y": 864
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-064",
    "title": "Beach Rose Apartments Poolside Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1334.4,
      "y": 739.2
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-065",
    "title": "Dunk's Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -201.6,
      "y": 425.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-066",
    "title": "Future Leonida Art Museum Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -163.2,
      "y": 620.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-067",
    "title": "Jagua Club Lounge",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -201.6,
      "y": 448
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-068",
    "title": "Wildland Zoo Beach Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 118.4,
      "y": 576
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-069",
    "title": "Ocean West Poolside Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": 1241.6,
      "y": 457.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-070",
    "title": "Bar · Vice Beach",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1632,
      "y": 300.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-071",
    "title": "The Savannah Restaurant & Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 473.6,
      "y": 220.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-072",
    "title": "Harrison Harbor Rooftop Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1388.8,
      "y": 240
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-073",
    "title": "Arcadian Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -646.4,
      "y": 115.2
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-074",
    "title": "Básica Living Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1820.8,
      "y": 60.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-075",
    "title": "Acai Dreams Balcony VIP Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 26.2u).",
    "category": "food-drink",
    "position": {
      "x": 2006.4,
      "y": -313.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-076",
    "title": "Bar · Vice Beach",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1904,
      "y": -147.2
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-077",
    "title": "Acai Dreams Indoor Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 11.8u).",
    "category": "food-drink",
    "position": {
      "x": 1974.4,
      "y": -316.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-078",
    "title": "Barra Rosa Drinks Stand",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 18.8u).",
    "category": "food-drink",
    "position": {
      "x": 2060.8,
      "y": -262.4
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-079",
    "title": "Acai Dreams Rooftop Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 26.6u).",
    "category": "food-drink",
    "position": {
      "x": 1974.4,
      "y": -332.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-080",
    "title": "Romeo Cole Beachside Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 2025.6,
      "y": -57.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-081",
    "title": "Flavors Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -508.8,
      "y": -140.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-082",
    "title": "Spicy Mermaid Outdoor Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -470.4,
      "y": -211.2
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-083",
    "title": "Lucciano's",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1561.6,
      "y": -182.4
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-084",
    "title": "La Terraza Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -380.8,
      "y": -563.2
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-085",
    "title": "Rico Huxley Hotels Rooftop Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -576,
      "y": -592
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-086",
    "title": "El Jardin",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -259.2,
      "y": -521.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-087",
    "title": "Rico Huxley Hotels Poolside Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -512,
      "y": -585.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-088",
    "title": "Vice Seven Condominiums Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1027.2,
      "y": -1014.4
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-089",
    "title": "Neo Paloma Rooftop Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -889.6,
      "y": -793.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-090",
    "title": "Tides Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -499.2,
      "y": -812.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-091",
    "title": "Vesper Rooftop Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -752,
      "y": -1065.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-092",
    "title": "Akio Hotel Poolside Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u). Stays as its own pin 49.5u from L387 \"Akio Hotel\" — a different opportunity at the same building.",
    "category": "food-drink",
    "position": {
      "x": -380.8,
      "y": -1257.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-093",
    "title": "Full Plate Brasserie Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1084.8,
      "y": -1385.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-094",
    "title": "Grand Majestic Lobby Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Stays as its own pin 4.3u from L240 \"Grand Majestic\" — a different opportunity at the same building.",
    "category": "food-drink",
    "position": {
      "x": -1065.6,
      "y": -1321.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-095",
    "title": "Tequesta East Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -825.6,
      "y": -1427.2
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-096",
    "title": "Beach Club Cafe",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1667.2,
      "y": -1651.2
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-097",
    "title": "Vice Rowing Club Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 710.4,
      "y": -1792
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Gloriana Key",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-098",
    "title": "Mojito Mae's",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 409.6,
      "y": -1939.2
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Gloriana Key",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-099",
    "title": "Tipsy Palms Beach Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 595.2,
      "y": -2112
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Gloriana Key",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-100",
    "title": "Brandy Carmine Hotel Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1580.8,
      "y": 2592
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-101",
    "title": "Crystal Beach Club Outdoor Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 2086.4,
      "y": 1372.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-103",
    "title": "Fin & Farm Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1804.8,
      "y": -486.4
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-104",
    "title": "Bar · Vice City",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -176,
      "y": -64
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-105",
    "title": "Bar · Vice City",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -988.8,
      "y": -988.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-106",
    "title": "Voodoo Tiki",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1267.2,
      "y": -1632
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-107",
    "title": "Ambrosia Raceway Park Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Stays as its own pin 16.8u from L590 \"Ambrosia Raceway Park\" — a different opportunity at the same building.",
    "category": "food-drink",
    "position": {
      "x": -2963.2,
      "y": 4636.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Ambrosia",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-108",
    "title": "Bar · Waning Sands",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -182.4,
      "y": 4009.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Waning Sands",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-109",
    "title": "Bar · Ambrosia",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -3171.2,
      "y": 3958.4
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Ambrosia",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-111",
    "title": "Golden Sands Poolside Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 2102.4,
      "y": 1040
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-112",
    "title": "Paradise Wines Vineyard Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -3344,
      "y": 5344
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-113",
    "title": "Thrillbilly Mud Club Drinks Tent",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -3766.4,
      "y": 4915.2
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-114",
    "title": "Thrillbilly Mud Club Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -3852.8,
      "y": 4976
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-115",
    "title": "Bar · Ambrosia",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2032,
      "y": 3958.4
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Ambrosia",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-001",
    "title": "Blend Coffee House",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1241.6,
      "y": -1619.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-002",
    "title": "Los Bollos - Peacock Bay",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1216,
      "y": -1814.4
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-003",
    "title": "Reggie's Family Soul Food",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1971.2,
      "y": -2000
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-004",
    "title": "The Cherry Popper",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -4073.6,
      "y": -2518.4
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Watson Bay",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-005",
    "title": "Mariana's Caféteria",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2588.8,
      "y": -3180.8
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-006",
    "title": "Carla's Pantry",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -4870.4,
      "y": -3427.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Watson Bay",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-007",
    "title": "Valentín's Cuban Cuisine",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2540.8,
      "y": -3449.6
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-008",
    "title": "Cafe",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -5235.2,
      "y": -3532.8
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Watson Bay",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-009",
    "title": "Grassrivers Cafe & Deli",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2662.4,
      "y": -4723.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-010",
    "title": "Cafe",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2665.6,
      "y": -6188.8
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-011",
    "title": "Shrimp & Save",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2809.6,
      "y": -6323.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-012",
    "title": "Calypso's Crab House",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1036.8,
      "y": 1593.6
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-013",
    "title": "The Chomp Stop",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -3292.8,
      "y": 1459.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-014",
    "title": "Kowaachobee Cafe & Bar",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -4134.4,
      "y": 1004.8
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-015",
    "title": "Galina Ballet Opera House Deli",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Stays as its own pin 38.4u from L186 \"Galina Ballet Opera House\" — a different opportunity at the same building.",
    "category": "food-drink",
    "position": {
      "x": -489.6,
      "y": 691.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-016",
    "title": "Pizza Pete",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -595.2,
      "y": 678.4
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-017",
    "title": "Cafe",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -518.4,
      "y": 896
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-018",
    "title": "Bump & Grind Coffee",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Stays as its own pin 7.3u from L1099 \"Bump & Grind\" — a different opportunity at the same building.",
    "category": "food-drink",
    "position": {
      "x": -1372.8,
      "y": 800
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-019",
    "title": "La Madre Cafeteria",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1206.4,
      "y": 691.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-020",
    "title": "Aletha's Panaderia Y Cafeteria",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2835.2,
      "y": 764.8
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-021",
    "title": "Cuban Food Counter",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2787.2,
      "y": 736
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-022",
    "title": "Adventure Golf Desk Deli",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -3872,
      "y": 707.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-023",
    "title": "VIVI's Vegan Deli & Bakery",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6886.4,
      "y": 182.4
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-024",
    "title": "Volcano Coffee Co. - Capri",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6963.2,
      "y": 467.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-025",
    "title": "Mezzasega Espresso - Capri",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6796.8,
      "y": 377.6
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-026",
    "title": "Cafe",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6864,
      "y": 96
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-027",
    "title": "Brewtiful Coffee Co. - Capri",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6809.6,
      "y": 198.4
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-028",
    "title": "Aleja's Cafe",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1225.6,
      "y": 217.6
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-030",
    "title": "Rosita's Cuban Cafe",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 5.6u).",
    "category": "food-drink",
    "position": {
      "x": -1283.2,
      "y": 400
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-031",
    "title": "Safia Restaurant",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1052.8,
      "y": 144
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-032",
    "title": "Cafe",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1094.4,
      "y": 150.4
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-033",
    "title": "Cafe",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -793.6,
      "y": 6.4
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-034",
    "title": "Cafe",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -572.8,
      "y": 201.6
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-035",
    "title": "Cafe",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -588.8,
      "y": -86.4
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-036",
    "title": "Down Time Café",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -806.4,
      "y": -240
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-038",
    "title": "Volcano Coffee Co. - Downtown",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -492.8,
      "y": -208
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-039",
    "title": "Bimyou",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -771.2,
      "y": -566.4
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-040",
    "title": "Cafe",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6070.4,
      "y": -585.6
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-041",
    "title": "Mamma Cita's Cafe - Tequesta",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 78u).",
    "category": "food-drink",
    "position": {
      "x": -934.4,
      "y": -988.8
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-042",
    "title": "Tasty Temaki - Tequesta",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -908.8,
      "y": -1075.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-043",
    "title": "Spin-Itch! - Tequesta",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1059.2,
      "y": -1241.6
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-044",
    "title": "Los Bollos - Tequesta",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1158.4,
      "y": -1193.6
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-045",
    "title": "Gator Shack",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -5555.2,
      "y": -1449.6
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-046",
    "title": "Robinsons Bakery",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -291.2,
      "y": 2300.8
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-047",
    "title": "Sipster",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -326.4,
      "y": 2313.6
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-048",
    "title": "Mezzasega Espresso - Decor District",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -332.8,
      "y": 2086.4
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-049",
    "title": "Pith Heads",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -240,
      "y": 1798.4
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-050",
    "title": "Fresco",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -329.6,
      "y": 1728
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-051",
    "title": "Cafe",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1443.2,
      "y": 1654.4
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-053",
    "title": "Taco Jonudo",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1740.8,
      "y": 1059.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-054",
    "title": "Homeslice - Ocean Beach",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1427.2,
      "y": 1260.8
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-055",
    "title": "Urban Edge Food Counter",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1507.2,
      "y": 1347.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-056",
    "title": "Milk King - Ocean Beach",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1833.6,
      "y": 1350.4
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-057",
    "title": "Craw Mama!",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1715.2,
      "y": 1244.8
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-058",
    "title": "Chido! - Ocean Beach",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 2u).",
    "category": "food-drink",
    "position": {
      "x": 1657.6,
      "y": 1340.8
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-059",
    "title": "Aunt Zola's Soul Food",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -934.4,
      "y": 1308.8
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-060",
    "title": "Chez Lovelie Restaurant",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1244.8,
      "y": 1184
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-061",
    "title": "Alderney Joe's - Bayside",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -419.2,
      "y": 867.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-062",
    "title": "Promenade Bistro",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1747.2,
      "y": 547.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-063",
    "title": "Robusta Coffee House",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1798.4,
      "y": 473.6
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-064",
    "title": "Yuma Taco",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1766.4,
      "y": 755.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-065",
    "title": "Brewtiful Coffee Co. - Downtown",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -294.4,
      "y": 156.8
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-066",
    "title": "Torreri Bread - Downtown",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -329.6,
      "y": 233.6
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-067",
    "title": "Milk King - Downtown",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -195.2,
      "y": -86.4
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-068",
    "title": "Fate's Brew",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1740.8,
      "y": -147.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-069",
    "title": "Milk King - Ocean Beach",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1932.8,
      "y": -172.8
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-070",
    "title": "Cafe",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1177.6,
      "y": -1596.8
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Gloriana Key",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-071",
    "title": "The Sweetie Pie Cafe",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2736,
      "y": 4387.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Ambrosia",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-072",
    "title": "Lola's Cantina",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -3196.8,
      "y": 4275.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Ambrosia",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-073",
    "title": "Tasty Temaki - Waning Sands",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 23.7u).",
    "category": "food-drink",
    "position": {
      "x": -198.4,
      "y": 3996.8
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Waning Sands",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-074",
    "title": "Cafe",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -342.4,
      "y": 3664
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Waning Sands",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-075",
    "title": "Health, Self & Happiness",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1315.2,
      "y": 2896
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-076",
    "title": "Cafe",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -547.2,
      "y": 748.8
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-077",
    "title": "Cafe",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1296,
      "y": 800
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-078",
    "title": "Asian Fusion",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6326.4,
      "y": 3299.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-079",
    "title": "Cafe",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -3744,
      "y": 2864
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-080",
    "title": "Black Bear Cafe",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -4105.6,
      "y": 2806.4
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-012",
    "title": "RON Stop'N'Snack - Southside",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1702.4,
      "y": -1772.8
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-013",
    "title": "Wells Rosa",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1264,
      "y": -1766.4
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-014",
    "title": "Xero Food Mart - Grassrivers",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -4096,
      "y": -2371.2
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Watson Bay",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-015",
    "title": "Leonida Truck Stop",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -3273.6,
      "y": -2956.8
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-016",
    "title": "LTD Food Mart - Hamlet",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -2579.2,
      "y": -3049.6
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-017",
    "title": "Jim's Mini Mart",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -5139.2,
      "y": -3184
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Watson Bay",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-018",
    "title": "247 - Hamlet",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -2227.2,
      "y": -3184
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-019",
    "title": "Ramon's Groceries",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "food-drink",
    "position": {
      "x": -2579.2,
      "y": -3292.8
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-020",
    "title": "Globe Oil Food Center - Hamlet",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -2812.8,
      "y": -3424
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-021",
    "title": "Poppers Convenience Store",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -4928,
      "y": -3424
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Watson Bay",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-022",
    "title": "Randy's Big Gas Mart",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -4841.6,
      "y": -3382.4
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Watson Bay",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-023",
    "title": "Xero Food Mart - Southwind",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": -6384,
      "y": -6409.6
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-024",
    "title": "247 - Bayside",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": -422.4,
      "y": 1632
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-025",
    "title": "RON Stop'N'Snack - Balsero",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": -2064,
      "y": 1145.6
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-026",
    "title": "Xero Food Mart - South Kelly County",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -5312,
      "y": 1100.8
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-027",
    "title": "RON Stop'N'Snack - Balsero",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2752,
      "y": 921.6
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-028",
    "title": "Xero Food Mart - Buckskin Swamp 1",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": -3625.6,
      "y": 736
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-029",
    "title": "LTD Food Mart - Capri",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -6851.2,
      "y": 544
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-030",
    "title": "Delgado & Sons",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": -1830.4,
      "y": 377.6
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-031",
    "title": "247 - West Vice-Dale County",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -4483.2,
      "y": 230.4
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-032",
    "title": "247 - Downtown",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -899.2,
      "y": 102.4
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-033",
    "title": "RON Stop'N'Snack - Little Cuba",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1049.6,
      "y": 211.2
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-034",
    "title": "RON Stop'N'Snack - Salton",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1974.4,
      "y": 176
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-035",
    "title": "Xero Food Mart - Salton",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1561.6,
      "y": -86.4
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-036",
    "title": "Xero Food Mart - Capri",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -6534.4,
      "y": -188.8
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-037",
    "title": "Quick Picks Mini Mart",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -790.4,
      "y": -268.8
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-039",
    "title": "Xero Food Mart - Grassrivers",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -6233.6,
      "y": -780.8
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-040",
    "title": "Xero Food Mart - Tequesta",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1100.8,
      "y": -889.6
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-041",
    "title": "Xero Food Mart - La Perle",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -620.8,
      "y": 1916.8
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-042",
    "title": "RON Stop'N'Snack - Washington Beach",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": 1654.4,
      "y": 1734.4
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-043",
    "title": "A&L Surf Mart",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": 1948.8,
      "y": 1312
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-044",
    "title": "Hugo's Quick-Mart",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "food-drink",
    "position": {
      "x": -876.8,
      "y": 892.8
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-045",
    "title": "XYZ Market",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -777.6,
      "y": 992
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-046",
    "title": "Xero Food Mart - Rockridge",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1286.4,
      "y": 1001.6
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-047",
    "title": "Rico's Convenience Store",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1280,
      "y": 809.6
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-048",
    "title": "Emilio's Auto Center Food Store",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -1088,
      "y": 732.8
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-049",
    "title": "Globe Oil Food Center - Crosstown",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -761.6,
      "y": 659.2
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-050",
    "title": "247 - Ocean Beach",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": 1817.6,
      "y": 313.6
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-051",
    "title": "LTD Food Mart - Ocean Beach",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": 1622.4,
      "y": 121.6
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-052",
    "title": "¡Superprecios! Market",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": 1801.6,
      "y": 44.8
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-053",
    "title": "Xero Food Mart - Waning Sands",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 169.6,
      "y": 4035.2
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Waning Sands",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-054",
    "title": "Alpha Convenience Store - Belville",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -787.2,
      "y": 2937.6
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-055",
    "title": "247 - Washington Beach",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "food-drink",
    "position": {
      "x": 947.2,
      "y": 2908.8
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-056",
    "title": "247 - Belville",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0u).",
    "category": "food-drink",
    "position": {
      "x": -1792,
      "y": 2704
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-057",
    "title": "Xero Food Mart - Belville",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1417.6,
      "y": 2518.4
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-058",
    "title": "247 - Millport",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "food-drink",
    "position": {
      "x": -1420.8,
      "y": 6364.8
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-059",
    "title": "Xero Food Mart - Millport",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": -1270.4,
      "y": 6352
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-060",
    "title": "Cane Grocery",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": -2793.6,
      "y": 4374.4
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Ambrosia",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-061",
    "title": "Xero Food Mart - Ambrosia",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -2656,
      "y": 4156.8
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Ambrosia",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-062",
    "title": "247 - Emerald Springs",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": -3369.6,
      "y": 2816
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-063",
    "title": "Bunch Farms Country Store",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": -4000,
      "y": 5718.4
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-064",
    "title": "Alpha Convenience Store - Gellhorn",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -5280,
      "y": 3580.8
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-065",
    "title": "Sarena's Bargain Store",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -6540.8,
      "y": 3606.4
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-066",
    "title": "247 - Port Gellhorn",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -6358.4,
      "y": 3532.8
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-067",
    "title": "Dale's Shopwell",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": -6326.4,
      "y": 3302.4
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-068",
    "title": "Tucker's Citrus Farms",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -3753.6,
      "y": 2947.2
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-070",
    "title": "Redshaw's General Store",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -3155.2,
      "y": 6976
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-071",
    "title": "Huck's Pump N Go",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "food-drink",
    "position": {
      "x": -5756.8,
      "y": 6620.8
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-018",
    "title": "Xero Gas - Hamlet",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "vehicles",
    "position": {
      "x": -3251.2,
      "y": -2956.8
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-019",
    "title": "LTD Gas - Hamlet",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -2579.2,
      "y": -3040
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-020",
    "title": "Globe Oil Gas - Watson Bay",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "vehicles",
    "position": {
      "x": -4825.6,
      "y": -3395.2
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Watson Bay",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-021",
    "title": "Globe Oil Gas - Hamlet",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "vehicles",
    "position": {
      "x": -2803.2,
      "y": -3427.2
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-022",
    "title": "Arrow Gas - Hamlet",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -2345.6,
      "y": -3484.8
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-023",
    "title": "247 Gas - Key Lento",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -2012.8,
      "y": -5350.4
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-024",
    "title": "Xero Gas - Southwind",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -6396.8,
      "y": -6406.4
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-025",
    "title": "Xero Gas - South Kelly County",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -5321.6,
      "y": 1116.8
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-027",
    "title": "Xero Gas - Buckskin Swamp 1",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -3632,
      "y": 748.8
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-028",
    "title": "LTD Gas - Capri",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -6860.8,
      "y": 544
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-029",
    "title": "247 Gas - West Vice-Dale County",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -4483.2,
      "y": 240
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-030",
    "title": "RON Gas - Salton",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "vehicles",
    "position": {
      "x": -1993.6,
      "y": 176
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-031",
    "title": "Xero Gas - Salton",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "vehicles",
    "position": {
      "x": -1555.2,
      "y": -60.8
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-032",
    "title": "Arrow Gas - VCIA",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -1590.4,
      "y": -668.8
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-033",
    "title": "Arrow Gas - Decor District",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -16,
      "y": 2220.8
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-034",
    "title": "Xero Gas - La Perle",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "vehicles",
    "position": {
      "x": -640,
      "y": 1913.6
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-035",
    "title": "RON Gas - Washington Beach",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "vehicles",
    "position": {
      "x": 1657.6,
      "y": 1744
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-036",
    "title": "Arrow Gas - La Perle",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "vehicles",
    "position": {
      "x": -979.2,
      "y": 1596.8
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-037",
    "title": "RON Gas - Balsero",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -2054.4,
      "y": 1132.8
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-038",
    "title": "Vargo's Gas",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "vehicles",
    "position": {
      "x": -876.8,
      "y": 883.2
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-039",
    "title": "Emilio's Auto Center Gas",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -1084.8,
      "y": 720
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-040",
    "title": "Globe Oil Gas - Crosstown",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "vehicles",
    "position": {
      "x": -748.8,
      "y": 668.8
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-041",
    "title": "Ron Gas - Little Cuba",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "vehicles",
    "position": {
      "x": -1049.6,
      "y": 201.6
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-042",
    "title": "LTD Gas - Ocean Beach",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "vehicles",
    "position": {
      "x": 1635.2,
      "y": 131.2
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-043",
    "title": "Xero Gas - Tequesta",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "vehicles",
    "position": {
      "x": -1075.2,
      "y": -899.2
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-045",
    "title": "Alpha Gas - Belville",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -771.2,
      "y": 2928
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-046",
    "title": "Xero Gas - Washington Beach",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": 944,
      "y": 2899.2
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-047",
    "title": "247 Gas - Belville",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "vehicles",
    "position": {
      "x": -1820.8,
      "y": 2707.2
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Ambrosia",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-048",
    "title": "Xero Gas - Belville",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "vehicles",
    "position": {
      "x": -1420.8,
      "y": 2496
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-049",
    "title": "RON Gas - Balsero",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "vehicles",
    "position": {
      "x": -2742.4,
      "y": 918.4
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-050",
    "title": "Jackson's Tire Co.",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -2812.8,
      "y": 4486.4
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Ambrosia",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-051",
    "title": "Vortex & Percy's General Store",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "vehicles",
    "position": {
      "x": -3264,
      "y": 4249.6
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Ambrosia",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-052",
    "title": "Oyster Point Gas Stop",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "vehicles",
    "position": {
      "x": -6547.2,
      "y": 3123.2
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-053",
    "title": "247 Gas - Emerald Springs",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -3356.8,
      "y": 2800
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-055",
    "title": "Xero Gas - Millport",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "vehicles",
    "position": {
      "x": -1289.6,
      "y": 6361.6
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-056",
    "title": "247 Gas - Millport",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -1398.4,
      "y": 6348.8
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-057",
    "title": "Buck Creek Country Store",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -3305.6,
      "y": 8003.2
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-058",
    "title": "Redshaw's Gasoline",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "vehicles",
    "position": {
      "x": -3142.4,
      "y": 6982.4
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-059",
    "title": "Globe Oil Gas - Grayson",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "vehicles",
    "position": {
      "x": -5766.4,
      "y": 6620.8
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-001",
    "title": "Chihuahua Hotdogs - Southside",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1600,
      "y": -1948.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-002",
    "title": "Chihuahua Hotdogs - Grassrivers",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -3552,
      "y": -2992
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-003",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -3558.4,
      "y": -3084.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-004",
    "title": "Marshland Burger Shack",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -3584,
      "y": -2912
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-005",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -5206.4,
      "y": -3334.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Watson Bay",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-006",
    "title": "LaDonna's Soul Food",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2937.6,
      "y": -3257.6
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-007",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -4848,
      "y": -3449.6
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Watson Bay",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-008",
    "title": "Kiosk",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2617.6,
      "y": -4694.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-009",
    "title": "Chihuahua Hotdogs - Key Lento",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2172.8,
      "y": -5753.6
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-010",
    "title": "Chihuahua Hotdogs - Balsero",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2828.8,
      "y": 707.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-011",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2854.4,
      "y": 470.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-012",
    "title": "Elena's Fruit Market",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2876.8,
      "y": 755.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-013",
    "title": "Flea Market BBQ Stand",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2796.8,
      "y": 694.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-014",
    "title": "J'American Roots",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2844.8,
      "y": 700.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-015",
    "title": "Tisha-Wocka Soul Food",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2764.8,
      "y": 688
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-016",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6537.6,
      "y": 355.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-017",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6422.4,
      "y": 284.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-018",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6825.6,
      "y": 137.6
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-019",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6918.4,
      "y": 192
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-020",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -7004.8,
      "y": 192
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-021",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6838.4,
      "y": 224
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-022",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6880,
      "y": 54.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-023",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6604.8,
      "y": 198.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-024",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1977.6,
      "y": 67.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-025",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1049.6,
      "y": 92.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-026",
    "title": "Watering Hole Coffee",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -4483.2,
      "y": 108.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-027",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -5926.4,
      "y": -92.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-028",
    "title": "Volcano Coffee Co. - Salton",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1513.6,
      "y": -192
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-029",
    "title": "The Best Burgers",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -4281.6,
      "y": -339.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-030",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6070.4,
      "y": -550.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-031",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6083.2,
      "y": -620.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Capri",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-032",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1520,
      "y": -694.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-033",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -5606.4,
      "y": -1523.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-034",
    "title": "Chihuahua Hotdogs - Salton",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1427.2,
      "y": -1472
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-035",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1308.8,
      "y": -1708.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-036",
    "title": "Lucky Longhorn",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1683.2,
      "y": -1788.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-037",
    "title": "Wine Stall",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -297.6,
      "y": 2153.6
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-038",
    "title": "Juice Stall",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -313.6,
      "y": 2150.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-039",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -326.4,
      "y": 2032
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-040",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 2134.4,
      "y": 1760
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-041",
    "title": "La Sombrilla - Washington Beach",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 2147.2,
      "y": 1904
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-042",
    "title": "Basic Beach - Washington Beach",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 2147.2,
      "y": 1836.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-043",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -307.2,
      "y": 1702.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-044",
    "title": "Crust Fund - Stockyard",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -243.2,
      "y": 1827.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-045",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -940.8,
      "y": 1462.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-046",
    "title": "Juice Hut - Ocean Beach",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 2172.8,
      "y": 758.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-047",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 2198.4,
      "y": 940.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-048",
    "title": "Basic Beach - Ocean Beach",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 2201.6,
      "y": 867.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-049",
    "title": "Refreshments Stand",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 2156.8,
      "y": 585.6
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-050",
    "title": "Juice Hut - Ocean Beach",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 95.3u).",
    "category": "food-drink",
    "position": {
      "x": 2211.2,
      "y": 992
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-051",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 62.4u).",
    "category": "food-drink",
    "position": {
      "x": 2121.6,
      "y": 224
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-052",
    "title": "Ice City Creamery",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 2153.6,
      "y": 476.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-053",
    "title": "La Sombrilla - Ocean Beach",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 28.2u).",
    "category": "food-drink",
    "position": {
      "x": 2134.4,
      "y": 313.6
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-054",
    "title": "Basic Beach - Ocean Beach",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 2144,
      "y": 409.6
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-055",
    "title": "Chihuahua Hotdogs - Waxman Island",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 272,
      "y": 505.6
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-056",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 265.6,
      "y": 406.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-057",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -217.6,
      "y": 358.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-058",
    "title": "Slushsquatch",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -300.8,
      "y": 166.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-059",
    "title": "Chihuahua Hotdogs - Downtown",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -352,
      "y": -156.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-060",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -182.4,
      "y": -140.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-061",
    "title": "Brodies Snack Bar - Downtown",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -300.8,
      "y": 16
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-062",
    "title": "Cup & Squeeze",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -304,
      "y": 102.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-063",
    "title": "Crust Fund - Downtown",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -384,
      "y": 323.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-064",
    "title": "Claws N' All",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -336,
      "y": 28.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-065",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1590.4,
      "y": 201.6
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-066",
    "title": "Blazed Burgers",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -19.2,
      "y": 73.6
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-067",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -38.4,
      "y": -22.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-068",
    "title": "Juice Hut - Ocean Beach",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 45.8u).",
    "category": "food-drink",
    "position": {
      "x": 2147.2,
      "y": -38.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-069",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 2153.6,
      "y": -192
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-071",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -361.6,
      "y": -249.6
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-072",
    "title": "Señorite Co.",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -572.8,
      "y": -236.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-073",
    "title": "Slushsquatch",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 67.2,
      "y": -1696
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-074",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 60.8,
      "y": -1795.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Gloriana Key",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-075",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -4508.8,
      "y": -3699.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Watson Bay",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-076",
    "title": "Home Grown Produce",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -4531.2,
      "y": 3158.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-077",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -3331.2,
      "y": 2822.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-078",
    "title": "Orange Juice Stall",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -4105.6,
      "y": 2534.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-079",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -4118.4,
      "y": 2444.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-080",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -4204.8,
      "y": 2576
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-081",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1734.4,
      "y": 2435.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-082",
    "title": "Tamarro - Washington Beach",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1737.6,
      "y": 2524.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-083",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 2179.2,
      "y": 1321.6
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-084",
    "title": "Déjà Brew Coffee",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -275.2,
      "y": 1104
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-085",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -608,
      "y": 246.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-086",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -252.8,
      "y": 236.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-087",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -473.6,
      "y": 220.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-088",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -537.6,
      "y": 288
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-089",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -560,
      "y": 166.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-090",
    "title": "Ice City Creamery",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 2163.2,
      "y": -361.6
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-091",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1299.2,
      "y": 6313.6
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-092",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -3254.4,
      "y": 4272
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Ambrosia",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-093",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2777.6,
      "y": 4038.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Ambrosia",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-094",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -105.6,
      "y": 3904
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Waning Sands",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-095",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -355.2,
      "y": 3920
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Waning Sands",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-096",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -211.2,
      "y": 3929.6
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Waning Sands",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-097",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2329.6,
      "y": 3705.6
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Ambrosia",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-098",
    "title": "Refreshments Stand",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1571.2,
      "y": 2748.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-099",
    "title": "Ice City Creamery",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 2185.6,
      "y": 1414.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-100",
    "title": "Produce Stall",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -5820.8,
      "y": 5280
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-101",
    "title": "Thrillbilly Mud Club BBQ Tent",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Stays as its own pin 94.9u from L512 \"Thrillbilly Mud Club\" — a different opportunity at the same building.",
    "category": "food-drink",
    "position": {
      "x": -4089.6,
      "y": 4710.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-102",
    "title": "Dicken Buns",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -5705.6,
      "y": 4246.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-103",
    "title": "Wine Stand",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -5744,
      "y": 4249.6
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-104",
    "title": "Grill Seekers Bar & Grill",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6572.8,
      "y": 3760
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-105",
    "title": "Po' Co Po'Boys",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6332.8,
      "y": 3491.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-106",
    "title": "Chihuahua Hotdogs - Emerald Springs",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -4192,
      "y": 2652.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-107",
    "title": "Cody's Famous Fresh Road Grill - Gellhorn",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -7392,
      "y": 2201.6
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-108",
    "title": "Boiled Peanuts Stand",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -4835.2,
      "y": 1900.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-109",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -5174.4,
      "y": 6812.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-110",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -4899.2,
      "y": 6563.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-111",
    "title": "Street Food Vendor",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -4784,
      "y": 4355.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pool-001",
    "title": "Tiki Touchdown",
    "description": "Pool table. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "activities",
    "position": {
      "x": -2483.2,
      "y": -5660.8
    },
    "layerId": "activities-arcade",
    "tags": [
      "pool",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-001",
    "title": "Bang For Your Buck",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "activities",
    "position": {
      "x": -1875.2,
      "y": 7990.4
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-002",
    "title": "Bang For Your Buck",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "activities",
    "position": {
      "x": -5145.6,
      "y": 6896
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-003",
    "title": "Bang For Your Buck",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "activities",
    "position": {
      "x": -1100.8,
      "y": 6492.8
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-004",
    "title": "Street Trash 3: Dezombifier",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "activities",
    "position": {
      "x": -2787.2,
      "y": 4512
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Ambrosia",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-005",
    "title": "Bang For Your Buck",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "activities",
    "position": {
      "x": -2022.4,
      "y": 3897.6
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Ambrosia",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-006",
    "title": "Street Trash 3: Dezombifier",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "activities",
    "position": {
      "x": -2022.4,
      "y": 3897.6
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Ambrosia",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-007",
    "title": "Bang For Your Buck",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "activities",
    "position": {
      "x": -6368,
      "y": 3878.4
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-008",
    "title": "Street Trash 3: Dezombifier",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "activities",
    "position": {
      "x": -6368,
      "y": 3878.4
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-009",
    "title": "Bang For Your Buck",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "activities",
    "position": {
      "x": -6355.2,
      "y": 2768
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-010",
    "title": "Street Trash 3: Dezombifier",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "activities",
    "position": {
      "x": 1852.8,
      "y": 1878.4
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-011",
    "title": "Street Trash 3: Dezombifier",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "activities",
    "position": {
      "x": -377.6,
      "y": 1814.4
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-012",
    "title": "Bang For Your Buck",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "activities",
    "position": {
      "x": -387.2,
      "y": 1568
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-013",
    "title": "Bang For Your Buck",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "activities",
    "position": {
      "x": -5318.4,
      "y": 1084.8
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-014",
    "title": "Street Trash 3: Dezombifier",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "activities",
    "position": {
      "x": -1097.6,
      "y": 732.8
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-015",
    "title": "Street Trash 3: Dezombifier",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0u).",
    "category": "activities",
    "position": {
      "x": -2752,
      "y": 704
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-016",
    "title": "Street Trash 3: Dezombifier",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "activities",
    "position": {
      "x": 284.8,
      "y": 524.8
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-017",
    "title": "Street Trash 3: Dezombifier",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "activities",
    "position": {
      "x": 1600,
      "y": 300.8
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-018",
    "title": "Bang For Your Buck",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "activities",
    "position": {
      "x": 1600,
      "y": 300.8
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-019",
    "title": "Bang For Your Buck",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "activities",
    "position": {
      "x": -278.4,
      "y": -44.8
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-020",
    "title": "Street Trash 3: Dezombifier",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "activities",
    "position": {
      "x": -278.4,
      "y": -44.8
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-021",
    "title": "Bang For Your Buck",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "activities",
    "position": {
      "x": -678.4,
      "y": -102.4
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-022",
    "title": "Street Trash 3: Dezombifier",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "activities",
    "position": {
      "x": -678.4,
      "y": -102.4
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-023",
    "title": "Street Trash 3: Dezombifier",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "activities",
    "position": {
      "x": 508.8,
      "y": -496
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-024",
    "title": "Bang For Your Buck",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "activities",
    "position": {
      "x": -1728,
      "y": -2428.8
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-025",
    "title": "Street Trash 3: Dezombifier",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "activities",
    "position": {
      "x": -1728,
      "y": -2428.8
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-026",
    "title": "Bang For Your Buck",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "activities",
    "position": {
      "x": -3974.4,
      "y": -3056
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-027",
    "title": "Street Trash 3: Dezombifier",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "activities",
    "position": {
      "x": -2579.2,
      "y": -3292.8
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-028",
    "title": "Street Trash 3: Dezombifier",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "activities",
    "position": {
      "x": -5219.2,
      "y": -3452.8
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Watson Bay",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-029",
    "title": "Bang For Your Buck",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "activities",
    "position": {
      "x": -2582.4,
      "y": -3856
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-030",
    "title": "Bang For Your Buck",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "activities",
    "position": {
      "x": -2246.4,
      "y": -5270.4
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-arcade-031",
    "title": "Street Trash 3: Dezombifier",
    "description": "Arcade. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "activities",
    "position": {
      "x": -6425.6,
      "y": -6348.8
    },
    "layerId": "activities-arcade",
    "tags": [
      "arcade",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-117",
    "title": "Anakala Sam's",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2451.2,
      "y": 4220.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Ambrosia",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-118",
    "title": "La Cabine",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 2051.2,
      "y": 2022.4
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-119",
    "title": "La Villette Poolside Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "food-drink",
    "position": {
      "x": 1955.2,
      "y": 2019.2
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-120",
    "title": "High Tide Hotel Restaurant",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 14.1u).",
    "category": "food-drink",
    "position": {
      "x": 1974.4,
      "y": 1862.4
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-121",
    "title": "Hamilton Hotel Rooftop Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 83.8u).",
    "category": "food-drink",
    "position": {
      "x": 1884.8,
      "y": 892.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-122",
    "title": "Calique Rooftop Pool Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": 1942.4,
      "y": 832
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-123",
    "title": "Cirque de Cuisine",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1987.2,
      "y": 809.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-124",
    "title": "Pink Deck Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -675.2,
      "y": 476.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-125",
    "title": "Poppin' Caps",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -896,
      "y": 89.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-126",
    "title": "The Sumerian Poolside Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 2025.6,
      "y": 25.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-127",
    "title": "Romeo Cole Cocktail Hut",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 2028.8,
      "y": -73.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-128",
    "title": "Romeo Cole Restaurant Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 2022.4,
      "y": -83.2
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-129",
    "title": "Janus Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1945.6,
      "y": -268.8
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-130",
    "title": "Barra Rosa Pool Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": 2070.4,
      "y": -278.4
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-131",
    "title": "Acai Dreams Rooftop Pool Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "food-drink",
    "position": {
      "x": 1980.8,
      "y": -307.2
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-132",
    "title": "Acai Dreams VIP Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 25u).",
    "category": "food-drink",
    "position": {
      "x": 1996.8,
      "y": -326.4
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-134",
    "title": "Monezza Heights Deck Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -179.2,
      "y": -1216
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-135",
    "title": "Peacock Bay North Rooftop Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 70u).",
    "category": "food-drink",
    "position": {
      "x": -1152,
      "y": -1993.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-136",
    "title": "The Rusty Anchor Outdoor Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Stays as its own pin 17.7u from L325 \"The Rusty Anchor\" — a different opportunity at the same building.",
    "category": "food-drink",
    "position": {
      "x": -2265.6,
      "y": -5273.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-137",
    "title": "Tiki Touchdown",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2473.6,
      "y": -5657.6
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-081",
    "title": "Alderney Joe's - Waning Sands",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 6.1u).",
    "category": "food-drink",
    "position": {
      "x": -198.4,
      "y": 4016
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Waning Sands",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-082",
    "title": "Milk King - Waning Sands",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 33.1u).",
    "category": "food-drink",
    "position": {
      "x": -172.8,
      "y": 4006.4
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Waning Sands",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-083",
    "title": "Mezzasega Espresso - Waning Sands",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 42.6u).",
    "category": "food-drink",
    "position": {
      "x": -198.4,
      "y": 3977.6
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Waning Sands",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-084",
    "title": "Chido! - Stockyard",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 4.1u).",
    "category": "food-drink",
    "position": {
      "x": -249.6,
      "y": 1785.6
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-085",
    "title": "Mamma Cita's Cafe - Ocean Beach",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 2u).",
    "category": "food-drink",
    "position": {
      "x": 1689.6,
      "y": 1344
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-086",
    "title": "Marzoli Italian Cafe",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 28.4u).",
    "category": "food-drink",
    "position": {
      "x": 1683.2,
      "y": 1318.4
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-087",
    "title": "Mezzasega Espresso - Ocean Beach",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 60.7u).",
    "category": "food-drink",
    "position": {
      "x": 1603.2,
      "y": 1312
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-088",
    "title": "Torreri Bread - Ocean Beach",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1424,
      "y": 1273.6
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-089",
    "title": "Cafe Orquídea",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1721.6,
      "y": 1123.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-090",
    "title": "Homeslice - Ocean Beach",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1740.8,
      "y": 1049.6
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-091",
    "title": "Milk King - Ocean Beach",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1638.4,
      "y": 300.8
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-092",
    "title": "Tasty Temaki - Ocean Beach",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1644.8,
      "y": 300.8
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-093",
    "title": "Alderney Joe's - Downtown",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -294.4,
      "y": 163.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-094",
    "title": "Spin-Itch! - Downtown",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -297.6,
      "y": 118.4
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-095",
    "title": "The Baker's Rack",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -540.8,
      "y": 48
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-096",
    "title": "Lovemunch",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -217.6,
      "y": -73.6
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-097",
    "title": "Grubbies",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1753.6,
      "y": -147.2
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-098",
    "title": "Mamma Cita's Cafe - Downtown",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -713.6,
      "y": -208
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-100",
    "title": "Gino's Nitrogen Ice Cream",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -985.6,
      "y": -1020.8
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-101",
    "title": "Mezzasega Espresso - Tequesta",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -896,
      "y": -1088
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-102",
    "title": "Milk King - Peacock Bay",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1260.8,
      "y": -1654.4
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-103",
    "title": "Cone Castle",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -4112,
      "y": -2476.8
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Watson Bay",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-072",
    "title": "247 - West Kalaga",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "food-drink",
    "position": {
      "x": -4038.4,
      "y": 7180.8
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-074",
    "title": "Blessed Food Market",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0u).",
    "category": "food-drink",
    "position": {
      "x": -1088,
      "y": 1200
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-075",
    "title": "Xero Food Mart - Crosstown",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -700.8,
      "y": 1152
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-076",
    "title": "Xero Food Mart - Buckskin Swamp 2",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "food-drink",
    "position": {
      "x": -3558.4,
      "y": 832
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-fence-010",
    "title": "Killtelligence Provisions",
    "description": "Pawn shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2790.4,
      "y": 7376
    },
    "layerId": "shops-pawn",
    "tags": [
      "pawn-shop",
      "#fence",
      "retail",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-fence-011",
    "title": "Pete",
    "description": "Pawn shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -7193.6,
      "y": 3504
    },
    "layerId": "shops-pawn",
    "tags": [
      "pawn-shop",
      "#fence",
      "retail",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-fence-012",
    "title": "Tyrone",
    "description": "Pawn shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -809.6,
      "y": 1420.8
    },
    "layerId": "shops-pawn",
    "tags": [
      "pawn-shop",
      "#fence",
      "retail",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-fence-013",
    "title": "Yasmani",
    "description": "Pawn shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1209.6,
      "y": 86.4
    },
    "layerId": "shops-pawn",
    "tags": [
      "pawn-shop",
      "#fence",
      "retail",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-fence-014",
    "title": "Kenton",
    "description": "Pawn shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2000,
      "y": -5712
    },
    "layerId": "shops-pawn",
    "tags": [
      "pawn-shop",
      "#fence",
      "retail",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-footwear-015",
    "title": "WHS - Little Cuba",
    "description": "Shoe shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -1177.6,
      "y": 60.8
    },
    "layerId": "shops-style",
    "tags": [
      "shoe-shop",
      "#shoes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-footwear-016",
    "title": "Podium Sports - Tequesta",
    "description": "Shoe shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -908.8,
      "y": -998.4
    },
    "layerId": "shops-style",
    "tags": [
      "shoe-shop",
      "#shoes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-footwear-017",
    "title": "Podium Sports - Southside",
    "description": "Shoe shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -1731.2,
      "y": -2416
    },
    "layerId": "shops-style",
    "tags": [
      "shoe-shop",
      "#shoes",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-060",
    "title": "247 Gas - West Kalaga",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "vehicles",
    "position": {
      "x": -4041.6,
      "y": 7158.4
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-061",
    "title": "Emerald Springs Country Store Gas",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u). Stays as its own pin 13.5u from L3812 \"Emerald Springs Country Store\" — a different opportunity at the same building.",
    "category": "vehicles",
    "position": {
      "x": -3984,
      "y": 2124.8
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-gas-station-062",
    "title": "Xero Gas - Buckskin Swamp 2",
    "description": "Gas station. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "vehicles",
    "position": {
      "x": -3555.2,
      "y": 819.2
    },
    "layerId": "shops-vehicles",
    "tags": [
      "gas-station",
      "#gas",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-haircut-019",
    "title": "Onyx Salon",
    "description": "Hair salon / barber. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "style",
    "position": {
      "x": -160,
      "y": 2188.8
    },
    "layerId": "shops-style",
    "tags": [
      "hair-salon",
      "#hair",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-mini-golf-001",
    "title": "Dino Golf Challenge",
    "description": "Mini golf. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "activities",
    "position": {
      "x": -4496,
      "y": 3836.8
    },
    "layerId": "activities-arcade",
    "tags": [
      "mini-golf",
      "fbrito-import"
    ],
    "region": "Ambrosia",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-mini-golf-002",
    "title": "Frontier Adventure Golf",
    "description": "Mini golf. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "activities",
    "position": {
      "x": -272,
      "y": 3737.6
    },
    "layerId": "activities-arcade",
    "tags": [
      "mini-golf",
      "fbrito-import"
    ],
    "region": "Waning Sands",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pool-002",
    "title": "Opponent Pool - Jacob's Tavern",
    "description": "Pool table. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "activities",
    "position": {
      "x": -1100.8,
      "y": 6496
    },
    "layerId": "activities-arcade",
    "tags": [
      "pool",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pool-003",
    "title": "Pool - Sands Of Time",
    "description": "Pool table. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "activities",
    "position": {
      "x": 355.2,
      "y": 4422.4
    },
    "layerId": "activities-arcade",
    "tags": [
      "pool",
      "fbrito-import"
    ],
    "region": "Waning Sands",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pool-004",
    "title": "Opponent Pool - The Thirsty Wolf",
    "description": "Pool table. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "activities",
    "position": {
      "x": -2016,
      "y": 3910.4
    },
    "layerId": "activities-arcade",
    "tags": [
      "pool",
      "fbrito-import"
    ],
    "region": "Ambrosia",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pool-005",
    "title": "Opponent Pool - Delights",
    "description": "Pool table. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.3u).",
    "category": "activities",
    "position": {
      "x": -6380.8,
      "y": 3571.2
    },
    "layerId": "activities-arcade",
    "tags": [
      "pool",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pool-006",
    "title": "Opponent Pool - Kowaachobee",
    "description": "Pool table. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "activities",
    "position": {
      "x": -4144,
      "y": 1014.4
    },
    "layerId": "activities-arcade",
    "tags": [
      "pool",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pool-007",
    "title": "Pool - Sumerian Hotel",
    "description": "Pool table. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0u).",
    "category": "activities",
    "position": {
      "x": -272,
      "y": 896
    },
    "layerId": "activities-arcade",
    "tags": [
      "pool",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pool-008",
    "title": "Opponent Pool - Zotico's",
    "description": "Pool table. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0u).",
    "category": "activities",
    "position": {
      "x": -2832,
      "y": 832
    },
    "layerId": "activities-arcade",
    "tags": [
      "pool",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pool-009",
    "title": "Pool - Tisha-Wocka Flea Market",
    "description": "Pool table. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "activities",
    "position": {
      "x": -2793.6,
      "y": 745.6
    },
    "layerId": "activities-arcade",
    "tags": [
      "pool",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pool-010",
    "title": "Pool - Pegassi Residences",
    "description": "Pool table. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "activities",
    "position": {
      "x": 12.8,
      "y": -937.6
    },
    "layerId": "activities-arcade",
    "tags": [
      "pool",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pool-011",
    "title": "Pool - Dalton Island",
    "description": "Pool table. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "activities",
    "position": {
      "x": 2032,
      "y": -1270.4
    },
    "layerId": "activities-arcade",
    "tags": [
      "pool",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pool-012",
    "title": "Pool - Grand Majestic",
    "description": "Pool table. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "activities",
    "position": {
      "x": -1036.8,
      "y": -1302.4
    },
    "layerId": "activities-arcade",
    "tags": [
      "pool",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pool-013",
    "title": "Pool - The White Clam",
    "description": "Pool table. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "activities",
    "position": {
      "x": -5292.8,
      "y": -2960
    },
    "layerId": "activities-arcade",
    "tags": [
      "pool",
      "fbrito-import"
    ],
    "region": "Watson Bay",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pool-014",
    "title": "Opponent Pool - Skeeter's Bar",
    "description": "Pool table. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "activities",
    "position": {
      "x": -2588.8,
      "y": -3897.6
    },
    "layerId": "activities-arcade",
    "tags": [
      "pool",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pool-015",
    "title": "Opponent Pool - Rusty Anchor",
    "description": "Pool table. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "activities",
    "position": {
      "x": -2249.6,
      "y": -5280
    },
    "layerId": "activities-arcade",
    "tags": [
      "pool",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pool-016",
    "title": "Pool - Riquezas Keys",
    "description": "Pool table. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.2u).",
    "category": "activities",
    "position": {
      "x": -6326.4,
      "y": -6444.8
    },
    "layerId": "activities-arcade",
    "tags": [
      "pool",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-pool-017",
    "title": "Pool - Isla Tropical",
    "description": "Pool table. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "activities",
    "position": {
      "x": -3238.4,
      "y": -6528
    },
    "layerId": "activities-arcade",
    "tags": [
      "pool",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-112",
    "title": "Buck's Burgers",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -3772.8,
      "y": 4924.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-113",
    "title": "Boiled Peanuts Stand",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -3763.2,
      "y": 4908.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-114",
    "title": "Skully's Pizza",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -3769.6,
      "y": 4902.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-115",
    "title": "Juice Stall",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -5718.4,
      "y": 4243.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-116",
    "title": "Produce Stall",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -5728,
      "y": 4243.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Port Gellhorn",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-117",
    "title": "La Sombrilla - Washington Beach",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 9.5u).",
    "category": "food-drink",
    "position": {
      "x": 1516.8,
      "y": 2854.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-118",
    "title": "Refreshments Stall",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -4076.8,
      "y": 2675.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-119",
    "title": "Basic Beach - Washington Beach",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1702.4,
      "y": 2592
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-120",
    "title": "The Toss Spot - Decor District",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -291.2,
      "y": 2201.6
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-121",
    "title": "Coffee Stall",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -339.2,
      "y": 2198.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-122",
    "title": "Produce Stall",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -339.2,
      "y": 2176
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-123",
    "title": "Bakery Stall",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -281.6,
      "y": 2156.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-124",
    "title": "Burger Stall",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -310.4,
      "y": 2156.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-125",
    "title": "Juice Hut - Washington Beach",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 2128,
      "y": 1987.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-126",
    "title": "Sugar Hook'd",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -236.8,
      "y": 1840
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-127",
    "title": "Y Hotel Beach Bar",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 2188.8,
      "y": 1568
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-128",
    "title": "Ocean Beach Refreshments",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 17.7u).",
    "category": "food-drink",
    "position": {
      "x": 2201.6,
      "y": 1104
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-129",
    "title": "Plantfaced Vegan Burgers",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1504,
      "y": 857.6
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-130",
    "title": "Hernandez Produce",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2876.8,
      "y": 828.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-131",
    "title": "Boiled Peanuts Stand",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2745.6,
      "y": 787.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-132",
    "title": "Antonio Produce",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2758.4,
      "y": 771.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-133",
    "title": "Chicha's Cuban Cafe",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2876.8,
      "y": 771.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-134",
    "title": "Flea Market Fruit Stalls",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2748.8,
      "y": 723.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-135",
    "title": "Big City Coconuts - Waxman Island",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 265.6,
      "y": 550.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-136",
    "title": "Aficiona Dough",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 25.6,
      "y": 163.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-137",
    "title": "Lizzy's Glizzies",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -9.6,
      "y": 99.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-138",
    "title": "Ocean Beach Refreshments",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 47.2u).",
    "category": "food-drink",
    "position": {
      "x": 2140.8,
      "y": 51.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice Beach",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-139",
    "title": "Big City Coconuts",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -304,
      "y": 51.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-140",
    "title": "Bembe's Kitchen",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -345.6,
      "y": 41.6
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-141",
    "title": "Chihuahua Hotdogs - Downtown",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -835.2,
      "y": -60.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-142",
    "title": "Towels & Refreshments",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 1705.6,
      "y": -1648
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-143",
    "title": "Brodies Snack Bar - Catalan Key",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 51.2,
      "y": -1660.8
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-144",
    "title": "Snappy's Meat Shack",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -3574.4,
      "y": -2825.6
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-145",
    "title": "Tropical Juice Stand",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2950.4,
      "y": -3251.2
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-146",
    "title": "Produce Stall",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2944,
      "y": -3254.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-147",
    "title": "Boiled Peanuts Stand",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2960,
      "y": -3254.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-148",
    "title": "Chumbox Seafood",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2265.6,
      "y": -3478.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Hamlet",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-149",
    "title": "Déjà Brew Coffee",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2649.6,
      "y": -4662.4
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-150",
    "title": "Under the Bun",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2636.8,
      "y": -4672
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Key Lento",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-vehicle-rental-001",
    "title": "Thrillbilly Mud Club Rentals",
    "description": "Vehicle rental. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0u). Stays as its own pin 94.4u from L512 \"Thrillbilly Mud Club\" — a different opportunity at the same building.",
    "category": "vehicles",
    "position": {
      "x": -3984,
      "y": 4848
    },
    "layerId": "shops-vehicles",
    "tags": [
      "vehicle-rental",
      "#rental",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-vehicle-rental-002",
    "title": "Stockyard Speedshop Rentals",
    "description": "Vehicle rental. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0.1u).",
    "category": "vehicles",
    "position": {
      "x": -416,
      "y": 1782.4
    },
    "layerId": "shops-vehicles",
    "tags": [
      "vehicle-rental",
      "#rental",
      "fbrito-import"
    ],
    "region": "Vice City",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-138",
    "title": "Restaurante Português",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1037,
      "y": -1737
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-071",
    "title": "Scuba Gear",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "style",
    "position": {
      "x": -7003,
      "y": 494
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-vehicle-rental-003",
    "title": "Y Hotel Rentals",
    "description": "Vehicle rental. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0u).",
    "category": "vehicles",
    "position": {
      "x": 1959,
      "y": 1558
    },
    "layerId": "shops-vehicles",
    "tags": [
      "vehicle-rental",
      "#rental",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-072",
    "title": "Scuba Gear",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "style",
    "position": {
      "x": -2326,
      "y": -5484
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-104",
    "title": "Sugar Shack",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6855,
      "y": 152
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-151",
    "title": "Alleyway Coffee",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6868,
      "y": 144
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-152",
    "title": "A-Roamer Wild Coffee",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2791,
      "y": 6749
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-153",
    "title": "Soy Boy Gelato",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -267,
      "y": 1818
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-154",
    "title": "Jeb's Snack Bar",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2028,
      "y": -5644
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-vehicle-rental-004",
    "title": "LomBike Rental ($5)",
    "description": "Vehicle rental. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0u).",
    "category": "vehicles",
    "position": {
      "x": -372,
      "y": 1508
    },
    "layerId": "shops-vehicles",
    "tags": [
      "vehicle-rental",
      "#rental",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-139",
    "title": "Home Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -3163,
      "y": 4046
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-bar-140",
    "title": "Henshaw Fan Bar",
    "description": "Bar. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -3164,
      "y": 4049
    },
    "layerId": "shops-food",
    "tags": [
      "bar",
      "#bar",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-155",
    "title": "Home Slice",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -224,
      "y": 441
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-156",
    "title": "Blazed Burgers",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -233,
      "y": 428
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-157",
    "title": "Slam Coffee Co",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -292,
      "y": 1794
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-158",
    "title": "The Ripe Guys",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -311,
      "y": 1792
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-105",
    "title": "Restaurant Santiago",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2782,
      "y": 744
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-electronics-015",
    "title": "Vice City Wireless",
    "description": "Electronics shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0u).",
    "category": "food-drink",
    "position": {
      "x": -2764,
      "y": 698
    },
    "layerId": "shops-food",
    "tags": [
      "electronics",
      "#electronics",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-electronics-016",
    "title": "Hard Cell",
    "description": "Electronics shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0u).",
    "category": "food-drink",
    "position": {
      "x": -2772,
      "y": 783
    },
    "layerId": "shops-food",
    "tags": [
      "electronics",
      "#electronics",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-073",
    "title": "Coastal Auto Care (clothing)",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "style",
    "position": {
      "x": -3101,
      "y": -6618
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-074",
    "title": "Scuba Gear",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "style",
    "position": {
      "x": -1839,
      "y": -5459
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-075",
    "title": "Scuba Gear (jetty)",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "style",
    "position": {
      "x": -3344,
      "y": -6632
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-076",
    "title": "Scuba Gear (shipwreck)",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "style",
    "position": {
      "x": -5273,
      "y": 8131
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-077",
    "title": "Donnie's Aviators",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "style",
    "position": {
      "x": -2679,
      "y": -6055
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-106",
    "title": "Alderney Joe's - Salton",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1974,
      "y": 162
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-107",
    "title": "Key Lento Candy",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -2662,
      "y": -6094
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-vehicle-rental-005",
    "title": "LomBike Rental",
    "description": "Vehicle rental. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0u).",
    "category": "vehicles",
    "position": {
      "x": 2050,
      "y": 669
    },
    "layerId": "shops-vehicles",
    "tags": [
      "vehicle-rental",
      "#rental",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-079",
    "title": "Snakeskin Bucket Hat",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "style",
    "position": {
      "x": -4379,
      "y": -4266
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-108",
    "title": "Jeudy's Restaurant",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -941,
      "y": 1549
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-080",
    "title": "Scuba Gear",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "style",
    "position": {
      "x": -2276,
      "y": -5396
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-food-and-drink-037",
    "title": "Peewees - Downtown",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -155,
      "y": -72
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-food-and-drink-036",
    "title": "Marbles - Downtown",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -282,
      "y": 86
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-food-and-drink-035",
    "title": "Burger Shot - Downtown",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -279,
      "y": 168
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-food-and-drink-034",
    "title": "Chacey's - Downtown",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -282,
      "y": 282
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-clothing-078",
    "title": "Scuba Gear (last dock)",
    "description": "Clothes shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "style",
    "position": {
      "x": -785,
      "y": -2249
    },
    "layerId": "shops-style",
    "tags": [
      "clothes",
      "#clothes",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-159",
    "title": "Ice Cream, Coffee & Soda Stand",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6976,
      "y": 276
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-convenience-store-077",
    "title": "The Lock Box Gift Shoppe",
    "description": "Convenience store. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6820,
      "y": 248
    },
    "layerId": "shops-food",
    "tags": [
      "convenience-store",
      "#supermarket",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-109",
    "title": "Sweet Releaf",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6823,
      "y": 258
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-cafe-takeout-110",
    "title": "Janet's Bakery",
    "description": "Restaurant. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -6831,
      "y": 260
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-electronics-017",
    "title": "Phone Stand",
    "description": "Electronics shop. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position. Cross-checked against gtatown's public API (position agrees within 0u).",
    "category": "food-drink",
    "position": {
      "x": -214,
      "y": 4032
    },
    "layerId": "shops-food",
    "tags": [
      "electronics",
      "#electronics",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:fbrito-street-food-160",
    "title": "La Parrilla Cubana",
    "description": "Street food vendor. Pin is a candidate position from the Open GTA 6 Map (fbritoferreira, CC BY 4.0), converted from its map coordinates — not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1554,
      "y": 4391
    },
    "layerId": "shops-food",
    "tags": [
      "street-food",
      "#vendor",
      "fbrito-import"
    ],
    "region": "Leonida",
    "source": {
      "title": "Open GTA 6 Map (fbritoferreira) · CC BY 4.0",
      "url": "https://github.com/fbritoferreira/gta6/blob/77cd5024140f8ff857363998a210750191d9c777/public/data/locations.json"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:gtatown-restaurant-leaf-links-c6adef1e",
    "title": "Restaurant · Leaf Links, by Leaf Links Golf Club (north)",
    "description": "Restaurant. Position from gtatown's public API (gtatown.com) — No Open GTA 6 Map record of the same family within 824.1u. Not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 531.5,
      "y": 2348.5
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "gtatown-api"
    ],
    "region": "Leaf Links",
    "source": {
      "title": "gtatown public API",
      "url": "https://gtatown.com/locations/restaurant-leaf-links-c6adef1e"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:gtatown-restaurant-leaf-links-cf67494e",
    "title": "Restaurant · Leaf Links, by Leaf Links Golf Club (south)",
    "description": "Restaurant. Position from gtatown's public API (gtatown.com) — No Open GTA 6 Map record of the same family within 798.4u. Not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": 490,
      "y": 2136
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "gtatown-api"
    ],
    "region": "Leaf Links",
    "source": {
      "title": "gtatown public API",
      "url": "https://gtatown.com/locations/restaurant-leaf-links-cf67494e"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:gtatown-bull-and-buck-steakhouse",
    "title": "Bull & Buck Steakhouse",
    "description": "Restaurant. Position from gtatown's public API (gtatown.com) — No Open GTA 6 Map record of the same family within 451.1u. Not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -844,
      "y": -2069.5
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "gtatown-api"
    ],
    "region": "Peacock Bay",
    "source": {
      "title": "gtatown public API",
      "url": "https://gtatown.com/locations/bull-and-buck-steakhouse"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:gtatown-restaurant-east-belville-c7c3eab4",
    "title": "Restaurant · East Belville",
    "description": "Restaurant. Position from gtatown's public API (gtatown.com) — No Open GTA 6 Map record of the same family within 688.4u. Not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -628,
      "y": 2937
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "gtatown-api"
    ],
    "region": "East Belville",
    "source": {
      "title": "gtatown public API",
      "url": "https://gtatown.com/locations/restaurant-east-belville-c7c3eab4"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:gtatown-restaurant-south-ambrosia-cfffcb3e",
    "title": "Restaurant · South Ambrosia",
    "description": "Restaurant. Position from gtatown's public API (gtatown.com) — No Open GTA 6 Map record of the same family within 329.7u. Not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -3415,
      "y": 2842.5
    },
    "layerId": "shops-food",
    "tags": [
      "restaurant",
      "restaurant",
      "gtatown-api"
    ],
    "region": "South Ambrosia",
    "source": {
      "title": "gtatown public API",
      "url": "https://gtatown.com/locations/restaurant-south-ambrosia-cfffcb3e"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:gtatown-car-wash-hamlet",
    "title": "Car Wash · Hamlet",
    "description": "Car wash. Position from gtatown's public API (gtatown.com) — No Open GTA 6 Map record of the same family within 1697.9u. Not a verified in-game position.",
    "category": "vehicles",
    "position": {
      "x": -3006.5,
      "y": -3246
    },
    "layerId": "shops-vehicles",
    "tags": [
      "car-wash",
      "#carwash",
      "gtatown-api"
    ],
    "region": "Hamlet",
    "source": {
      "title": "gtatown public API",
      "url": "https://gtatown.com/locations/car-wash-hamlet"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:gtatown-pawn-shop-white-sand-jewelry",
    "title": "Pawn Shop White Sand Jewelry",
    "description": "Pawn shop. Position from gtatown's public API (gtatown.com) — No Open GTA 6 Map record of the same family within 473.8u. Not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1165.5,
      "y": 1108
    },
    "layerId": "shops-pawn",
    "tags": [
      "pawn-shop",
      "#fence",
      "retail",
      "gtatown-api"
    ],
    "region": "Rockridge",
    "source": {
      "title": "gtatown public API",
      "url": "https://gtatown.com/locations/pawn-shop-white-sand-jewelry"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:gtatown-down-town-pawn-vice-city",
    "title": "Down Town Pawn",
    "description": "Pawn shop. Position from gtatown's public API (gtatown.com) — No Open GTA 6 Map record of the same family within 287.6u. Not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -765,
      "y": 902.5
    },
    "layerId": "shops-pawn",
    "tags": [
      "pawn-shop",
      "#fence",
      "retail",
      "gtatown-api"
    ],
    "region": "Vice City",
    "source": {
      "title": "gtatown public API",
      "url": "https://gtatown.com/locations/down-town-pawn-vice-city"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:gtatown-dorado-pawn-shop-vice-city",
    "title": "Dorado Pawn Shop",
    "description": "Pawn shop. Position from gtatown's public API (gtatown.com) — No Open GTA 6 Map record of the same family within 621u. Not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1187,
      "y": 707
    },
    "layerId": "shops-pawn",
    "tags": [
      "pawn-shop",
      "#fence",
      "retail",
      "gtatown-api"
    ],
    "region": "Vice City",
    "source": {
      "title": "gtatown public API",
      "url": "https://gtatown.com/locations/dorado-pawn-shop-vice-city"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:gtatown-la-perle-shop-l2397",
    "title": "Zenon's Pawn Shop",
    "description": "Pawn shop. Position from gtatown's public API (gtatown.com) — No Open GTA 6 Map record of the same family within 325.3u. Shares the venue with ammu-nation-019 \"Zenon’s Pawn Shop\" (shop/Ammu-Nation, 3u) — a different opportunity at the same building. Not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1119,
      "y": 1320.5
    },
    "layerId": "shops-pawn",
    "tags": [
      "pawn-shop",
      "#fence",
      "retail",
      "gtatown-api"
    ],
    "region": "La Perle",
    "source": {
      "title": "gtatown public API",
      "url": "https://gtatown.com/locations/la-perle-shop-l2397"
    },
    "evidence": "approximate"
  },
  {
    "id": "shop:gtatown-ernesto-s-pawn-vice-city",
    "title": "Ernesto’s Pawn",
    "description": "Pawn shop. Position from gtatown's public API (gtatown.com) — No Open GTA 6 Map record of the same family within 1493.2u. Not a verified in-game position.",
    "category": "food-drink",
    "position": {
      "x": -1657.5,
      "y": -2083
    },
    "layerId": "shops-pawn",
    "tags": [
      "pawn-shop",
      "#fence",
      "retail",
      "gtatown-api"
    ],
    "region": "Vice City",
    "source": {
      "title": "gtatown public API",
      "url": "https://gtatown.com/locations/ernesto-s-pawn-vice-city"
    },
    "evidence": "approximate"
  }
];
