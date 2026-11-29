// Label placement — v0.30.0 map lane, v0.33.2 canvas text labels.
//
// Proves the text-label classifier (named non-gameplay 'community'
// places get text, everything else does not), the name extraction,
// the fade-in, and the canvas placement rules (suppress-never-move,
// never over a pin, never over another label). The geo-pill and
// likely-area rules below are unchanged (v0.32).
import { describe, expect, it } from 'vitest';
import {
  geoLabelRectFor,
  geoLabelWidthFor,
  GEO_LABEL_HEIGHT_PX,
  isTextLabelPlace,
  placeCanvasTextLabels,
  placeGeoLabels,
  placeLikelyAreaLabels,
  textLabelAlpha,
  textLabelFor,
  TEXT_LABEL_HEIGHT_PX,
  TEXT_LABEL_MAX_PER_DRAW,
  type CanvasTextLabelCandidate,
  type GeoLabelCandidate,
  type GeoLabelRect,
  type LikelyAreaLabelCandidate,
} from '../../src/features/map/label-placement';

type TextPlace = {
  id: string;
  title: string;
  layerId: string;
  tags: string[];
  position: { x: number; y: number } | null;
};
const textPlace = (over: Partial<TextPlace> = {}): TextPlace => ({
  id: 'L1',
  title: 'Vercetti Estate, Starfish Island',
  layerId: 'community',
  tags: [],
  position: { x: 100, y: 100 },
  ...over,
});

describe('textLabelFor (v0.33.2) — the name is the address first part, never invented', () => {
  it('takes the first comma-part', () => {
    expect(textLabelFor(textPlace())).toBe('Vercetti Estate');
    expect(textLabelFor(textPlace({ title: 'Bridge, Rialto Islands' }))).toBe('Bridge');
    expect(textLabelFor(textPlace({ title: 'Redwood Suites' }))).toBe('Redwood Suites');
  });

  it('a "?" place has no name to write', () => {
    expect(textLabelFor(textPlace({ title: '?, Washington Beach, Vice Beach' }))).toBeNull();
    expect(textLabelFor(textPlace({ title: '? Flare, Vice City' }))).toBeNull();
    expect(textLabelFor(textPlace({ title: 'Unnamed place, Vice City' }))).toBeNull();
  });

  it('a real name with a "?" qualifier is still a name', () => {
    expect(textLabelFor(textPlace({ title: 'Parsons Hotel?, Vice City' }))).toBe('Parsons Hotel?');
  });
});

describe('isTextLabelPlace (v0.33.2) — text for named non-gameplay community places only', () => {
  it('a named community house is text', () => {
    expect(isTextLabelPlace(textPlace())).toBe(true);
    expect(isTextLabelPlace(textPlace({ title: 'Bridge, Rialto Islands', tags: [] }))).toBe(true);
    // A named plain-residential house is text too — the 9 in the
    // catalogue — not a dot, not a pin.
    expect(isTextLabelPlace(textPlace({ tags: ['residential'] }))).toBe(true);
  });

  it('an unnamed place is never text', () => {
    expect(isTextLabelPlace(textPlace({ title: '?, Rialto Islands' }))).toBe(false);
  });

  it('an unpositioned place is never text', () => {
    expect(isTextLabelPlace(textPlace({ position: null }))).toBe(false);
  });

  it('a kinded place keeps its pin, never text', () => {
    expect(
      isTextLabelPlace(
        textPlace({ layerId: 'cards:delights-dancers', tags: ['collectible', 'trading-card'] }),
      ),
    ).toBe(false);
    expect(
      isTextLabelPlace(
        textPlace({ layerId: 'loot-collectibles', tags: ['meditation'] }),
      ),
    ).toBe(false);
    expect(isTextLabelPlace(textPlace({ layerId: 'gyms', tags: ['gym'] }))).toBe(false);
    expect(isTextLabelPlace(textPlace({ layerId: 'breakable', tags: ['residential', 'enterable'] }))).toBe(false);
  });

  it('an enterable place keeps its pin', () => {
    expect(isTextLabelPlace(textPlace({ tags: ['enterable'] }))).toBe(false);
  });

  it('shops, robbery targets, uncertain and region places keep their pins', () => {
    expect(isTextLabelPlace(textPlace({ layerId: 'shops-food' }))).toBe(false);
    expect(isTextLabelPlace(textPlace({ layerId: 'shops-vehicles' }))).toBe(false);
    expect(isTextLabelPlace(textPlace({ layerId: 'loot-heists' }))).toBe(false);
    // 'uncertain' named places carry unconfirmed / may-not-exist
    // tags — writing them as map text would launder that.
    expect(isTextLabelPlace(textPlace({ layerId: 'uncertain' }))).toBe(false);
    // 'regions' places duplicate the geo pills.
    expect(isTextLabelPlace(textPlace({ layerId: 'regions', title: 'Vice City' }))).toBe(false);
  });

  it("the player's own markers keep their pins", () => {
    expect(isTextLabelPlace(textPlace({ layerId: 'my-markers' }))).toBe(false);
  });
});

describe('textLabelAlpha (v0.33.2) — text fades in approaching the user framing', () => {
  it('is 0 at district zoom and below, fully readable at his framing (-0.25)', () => {
    expect(textLabelAlpha(-2)).toBe(0);
    expect(textLabelAlpha(-1)).toBe(0);
    expect(textLabelAlpha(-0.625)).toBeCloseTo(0.5);
    expect(textLabelAlpha(-0.5)).toBeCloseTo(2 / 3);
    expect(textLabelAlpha(-0.25)).toBe(1);
    expect(textLabelAlpha(0)).toBe(1);
    expect(textLabelAlpha(0.5)).toBe(1);
    expect(textLabelAlpha(1)).toBe(1);
  });
});

describe('placeCanvasTextLabels (v0.33.2) — suppress-never-move, never over a pin', () => {
  const candidate = (
    id: string,
    text: string,
    x: number,
    y: number,
    width = 80,
  ): CanvasTextLabelCandidate => ({ id, text, point: { x, y }, width });
  const viewport = { width: 1000, height: 1000 };
  const pin = (left: number, top: number, w = 48, h = 48): GeoLabelRect => ({
    left,
    right: left + w,
    top,
    bottom: top + h,
  });

  it('a lone label centres on its place', () => {
    const { placed, suppressed } = placeCanvasTextLabels(
      [candidate('a', 'Vercetti Estate', 200, 200, 100)],
      [],
      viewport,
    );
    expect(suppressed).toBe(0);
    expect(placed.get('a')).toEqual({
      rect: { left: 150, right: 250, top: 192, bottom: 208 },
      anchor: { x: 200, y: 200 },
    });
  });

  it('a label nudges above when a pin below covers its centre', () => {
    // Pin box (176–224, 196–244): the centred rect (160–240,
    // 192–208) overlaps it, the above anchor (centre y 180, rect
    // 172–188) clears its top edge.
    const { placed, suppressed } = placeCanvasTextLabels(
      [candidate('a', 'Vercetti Estate', 200, 200, 80)],
      [pin(176, 196)],
      viewport,
    );
    expect(suppressed).toBe(0);
    expect(placed.get('a')?.anchor).toEqual({ x: 200, y: 180 });
  });

  it('a label nudges below when a pin above covers its centre', () => {
    // Pin box (176–224, 156–204): centre and above overlap it,
    // the below anchor (centre y 220, rect 212–228) clears its
    // bottom edge.
    const { placed, suppressed } = placeCanvasTextLabels(
      [candidate('a', 'Vercetti Estate', 200, 200, 80)],
      [pin(176, 156)],
      viewport,
    );
    expect(suppressed).toBe(0);
    expect(placed.get('a')?.anchor).toEqual({ x: 200, y: 220 });
  });

  it('a label with all three anchors blocked is suppressed, never moved off its place', () => {
    // Pin box centred on the place (176–224, 176–224): a 48px pin
    // blocks the centre and both nudges — the label is skipped,
    // and the pin wins.
    const { placed, suppressed } = placeCanvasTextLabels(
      [candidate('a', 'Vercetti Estate', 200, 200, 80)],
      [pin(176, 176)],
      viewport,
    );
    expect(placed.has('a')).toBe(false);
    expect(suppressed).toBe(1);
  });

  it('a later label that would land on an earlier one nudges instead of overlapping it', () => {
    // b's centred rect (170–250, 192–208) overlaps a's; its above
    // anchor (centre y 180) clears a's top edge, so b draws above
    // its own place rather than on top of a.
    const { placed, suppressed } = placeCanvasTextLabels(
      [
        candidate('a', 'Bridge', 200, 200, 80),
        candidate('b', 'Bridge', 210, 200, 80),
      ],
      [],
      viewport,
    );
    expect(placed.has('a')).toBe(true);
    expect(placed.get('b')?.anchor).toEqual({ x: 210, y: 180 });
    expect(suppressed).toBe(0);
  });

  it('a label boxed in by three neighbours is suppressed (first wins)', () => {
    // a, c and d take the centre, above and below anchors of b's
    // own point; b has nowhere to go and is skipped.
    const { placed, suppressed } = placeCanvasTextLabels(
      [
        candidate('a', 'Bridge', 200, 200, 80),
        candidate('c', 'Bridge', 200, 180, 80),
        candidate('d', 'Bridge', 200, 220, 80),
        candidate('b', 'Bridge', 200, 200, 80),
      ],
      [],
      viewport,
    );
    expect(placed.has('a')).toBe(true);
    expect(placed.has('c')).toBe(true);
    expect(placed.has('d')).toBe(true);
    expect(placed.has('b')).toBe(false);
    expect(suppressed).toBe(1);
  });

  it('a label whose rect would leave the viewport is suppressed', () => {
    const { placed, suppressed } = placeCanvasTextLabels(
      [candidate('a', 'Vercetti Estate', 30, 200, 100)],
      [],
      viewport,
    );
    // Centre (left -20) and above/below all leave the left edge.
    expect(placed.has('a')).toBe(false);
    expect(suppressed).toBe(1);
  });

  it('the per-draw cap bounds the placed set; the rest count as suppressed', () => {
    const many = Array.from({ length: 12 }, (_, i) =>
      candidate(`p${i}`, `Place ${i}`, 100 + (i % 4) * 200, 100 + Math.floor(i / 4) * 100, 60),
    );
    const { placed, suppressed } = placeCanvasTextLabels(many, [], viewport, 5);
    expect(placed.size).toBe(5);
    expect(suppressed).toBe(7);
    expect(TEXT_LABEL_MAX_PER_DRAW).toBeGreaterThanOrEqual(24);
    expect(TEXT_LABEL_HEIGHT_PX).toBe(16);
  });
});

describe('geo-label pills vs ringed pins and each other (v0.32 lane 3)', () => {
  const geo = (
    areaId: string,
    name: string,
    x: number,
    y: number,
  ): GeoLabelCandidate => ({
    areaId,
    name,
    position: { x: 0, y: 0 },
    point: { x, y },
  });

  it('the width estimator covers every pill measured live at 390px DPR 2', () => {
    // Live widths, lane-3 probe 2026-11-26: Gellhorn 92, Starlet
    // Motel 124, Kelly County 118, Leonard County 140, Vice-Dale
    // County 149, Port Gellhorn International Raceway 297; height 31.5.
    const measured: [string, number][] = [
      ['Gellhorn', 92],
      ['Starlet Motel', 124],
      ['Kelly County', 118],
      ['Leonard County', 140],
      ['Vice-Dale County', 149],
      ['Port Gellhorn International Raceway', 297],
    ];
    for (const [name, width] of measured) {
      expect(geoLabelWidthFor(name)).toBeGreaterThanOrEqual(width);
    }
    expect(GEO_LABEL_HEIGHT_PX).toBeGreaterThanOrEqual(31.5);
  });

  it('a lone pill with no ringed pin survives, centred on its anchor', () => {
    const placed = placeGeoLabels(
      [geo('area:port-gellhorn', 'Port Gellhorn', 200, 200)],
      [],
    );
    expect(placed.map((label) => label.areaId)).toEqual(['area:port-gellhorn']);
    expect(geoLabelRectFor({ x: 200, y: 200 }, 'Port Gellhorn')).toEqual({
      left: 200 - geoLabelWidthFor('Port Gellhorn') / 2,
      right: 200 + geoLabelWidthFor('Port Gellhorn') / 2,
      top: 200 - GEO_LABEL_HEIGHT_PX / 2,
      bottom: 200 + GEO_LABEL_HEIGHT_PX / 2,
    });
  });

  it('the Starlet pair collapses to one pill when nothing is selected', () => {
    // The two centroids project ~5px apart at district zoom, so
    // the pills sit on top of each other (measured 2622px² live).
    // First in geoLabelsForView order (alphabetical) wins.
    const placed = placeGeoLabels(
      [
        geo('area:gellhorn', 'Gellhorn', 195, 200),
        geo('area:starlet-motel--kelly-county', 'Starlet Motel', 200, 200),
      ],
      [],
    );
    expect(placed.map((label) => label.areaId)).toEqual(['area:gellhorn']);
  });

  it('a pill centred on a ringed pin is suppressed; a clear pill survives', () => {
    // Ringed keep-out is a 72px box (32px ring outer + 4px margin
    // each way); "Gellhorn" is 96px wide, so centred at x 280 its
    // rect (232–328) still touches the pin box (164–236).
    const placed = placeGeoLabels(
      [
        geo('area:gellhorn', 'Gellhorn', 200, 200),
        geo('area:starlet-motel--kelly-county', 'Starlet Motel', 280, 200),
        geo(
          'area:port-gellhorn-international-raceway',
          'Port Gellhorn International Raceway',
          200,
          100,
        ),
      ],
      [{ x: 200, y: 200 }],
    );
    expect(placed.map((label) => label.areaId)).toEqual([
      'area:port-gellhorn-international-raceway',
    ]);
  });

  it('a pill clear of the pin by the full keep-out survives', () => {
    // Centred at x 300, the 96px "Gellhorn" rect (252–348) clears
    // the pin box (164–236) entirely.
    const placed = placeGeoLabels(
      [geo('area:gellhorn', 'Gellhorn', 300, 200)],
      [{ x: 200, y: 200 }],
    );
    expect(placed).toHaveLength(1);
  });

  it('the Starlet view with the pin selected keeps only the distant pill', () => {
    // Live shape: Gellhorn + Starlet Motel at the pin, Port
    // Gellhorn International Raceway far away — after the fix the
    // view shows exactly that one pill, and the pin face is clear.
    const placed = placeGeoLabels(
      [
        geo('area:gellhorn', 'Gellhorn', 195, 200),
        geo('area:starlet-motel--kelly-county', 'Starlet Motel', 200, 200),
        geo(
          'area:port-gellhorn-international-raceway',
          'Port Gellhorn International Raceway',
          200,
          100,
        ),
      ],
      [{ x: 200, y: 200 }],
    );
    expect(placed.map((label) => label.areaId)).toEqual([
      'area:port-gellhorn-international-raceway',
    ]);
  });

  it('a county pill behind a ringed highlight pin is suppressed', () => {
    // Island-zoom shape (demo-g g11): the Kelly County pill sits
    // under a ringed diamond highlight pin — the highlight point
    // suppresses it exactly like a selected pin does.
    const placed = placeGeoLabels(
      [geo('county:kelly', 'Kelly County', 200, 200)],
      [{ x: 210, y: 205 }],
    );
    expect(placed).toHaveLength(0);
  });
});

describe('likely-area labels vs geo pills and each other (v0.32 regions fix, lane 1)', () => {
  const rect = (left: number, top: number, width: number, height: number): GeoLabelRect => ({
    left,
    right: left + width,
    top,
    bottom: top + height,
  });
  // A candidate whose region is a 400×400 box around its centre —
  // room to move in every direction, so the tests below decide on
  // the pill/placed geometry, not on the region's edges. Pass an
  // explicit region to pin the search area instead.
  const label = (
    key: string,
    cx: number,
    cy: number,
    width = 200,
    height = 60,
    isPriority = false,
    region?: GeoLabelRect,
  ): LikelyAreaLabelCandidate => ({
    key,
    width,
    height,
    centre: { x: cx, y: cy },
    region: region ?? rect(cx - 200, cy - 200, 400, 400),
    isPriority,
  });
  const viewport = { width: 1000, height: 1000 };

  it('a lone label anchors exactly on its region centre', () => {
    const placed = placeLikelyAreaLabels([label('kelly', 300, 300)], [], viewport);
    expect(placed.get('kelly')).toEqual({ x: 300, y: 300 });
  });

  it('a label that fits at centre stays at centre even when a later label could have taken its slot', () => {
    // Pass 1 is group order: the first label keeps its centre
    // outright; the second must move around it.
    const placed = placeLikelyAreaLabels(
      [label('first', 300, 300), label('second', 300, 330)],
      [],
      viewport,
    );
    expect(placed.get('first')).toEqual({ x: 300, y: 300 });
    const second = placed.get('second');
    expect(second).not.toBeNull();
    expect(second).not.toEqual({ x: 300, y: 330 });
  });

  it('a label under a geo pill is re-placed inside its region, not suppressed', () => {
    // The live island-zoom shape: the Mariana County pill sits
    // under the Manatee/M7/Palmer label's centre (2176px²). The
    // pill is the map's geographic frame and tap target — the
    // label yields its centre but keeps a slot inside its region.
    // The nearest clear anchor is one label-height below the
    // centre: the box (100–300, 220–280) clears the pill's bottom
    // (212) by the 2px gap, and nothing nearer does.
    const placed = placeLikelyAreaLabels(
      [label('manatee', 200, 200)],
      [rect(150, 180, 118, 32)],
      viewport,
    );
    expect(placed.get('manatee')).toEqual({ x: 200, y: 250 });
  });

  it('a label with no clear anchor anywhere in its region is suppressed (null), never moved outside', () => {
    // The live island-zoom shape for Port Gellhorn: its small
    // rect sits between the Lummox pill above, the Kelly pill
    // across its middle and the Leonard pill to its right, and the
    // viewport edge to its left — no 200px-wide slot exists inside
    // the region at all. The label hides; the rect stays drawn.
    const boxed: LikelyAreaLabelCandidate = {
      key: 'port-gellhorn',
      width: 200,
      height: 69,
      centre: { x: 87, y: 314 },
      region: rect(43, 253, 88, 122),
    };
    const placed = placeLikelyAreaLabels(
      [boxed],
      [
        rect(95, 189, 137, 32),
        rect(41, 313, 118, 32),
        rect(201, 297, 140, 32),
      ],
      { width: 390, height: 780 },
    );
    expect(placed.get('port-gellhorn')).toBeNull();
  });

  it('the priority label goes first in pass 2 and wins the slot over a competing label', () => {
    // R3b: the Kelly County extent label must be visible at island
    // zoom. Both labels' centres sit under the same pill, and
    // their shared region offers exactly one clear slot (below the
    // pill — above it the box would clip the pill's top edge, and
    // the region is too short for a second slot). The priority
    // label claims it; the other is suppressed.
    const region = rect(100, 150, 200, 100);
    const placed = placeLikelyAreaLabels(
      [
        label('other', 200, 200, 200, 60, false, region),
        label('kelly', 200, 200, 200, 60, true, region),
      ],
      [rect(150, 180, 118, 32)],
      viewport,
    );
    expect(placed.get('kelly')).toEqual({ x: 200, y: 250 });
    expect(placed.get('other')).toBeNull();
  });

  it('a re-placed anchor is the nearest clear one to the centre, so movement is minimal', () => {
    // The pill covers the centre; the nearest clear anchor is one
    // label-height below it (the grid steps 10px): the box
    // (100–300, 220–280) clears the pill bottom (212) by the 2px
    // gap, and every nearer grid point still overlaps the pill.
    const placed = placeLikelyAreaLabels(
      [label('manatee', 200, 200, 200, 60)],
      [rect(150, 180, 118, 32)],
      viewport,
    );
    expect(placed.get('manatee')).toEqual({ x: 200, y: 250 });
  });

  it('a label clear of the pill by the full gap survives at centre', () => {
    // Same gap convention as placeGeoLabels: 4px horizontal, 2px
    // vertical. A label whose bottom (230) sits exactly 2px above
    // the pill's top (232) is clear (the check is strict).
    const placed = placeLikelyAreaLabels(
      [label('manatee', 200, 200, 200, 60)],
      [rect(150, 232, 118, 32)],
      viewport,
    );
    expect(placed.get('manatee')).toEqual({ x: 200, y: 200 });
  });

  it('a label 1px inside the gap is re-placed, not kept at centre', () => {
    // Pill top 231: the 1px gap is inside the 2px keep-out, so the
    // centre box overlaps and the label moves up 10px to (200, 190)
    // — the nearest grid point whose box clears the pill's top edge.
    const placed = placeLikelyAreaLabels(
      [label('manatee', 200, 200, 200, 60)],
      [rect(150, 231, 118, 32)],
      viewport,
    );
    expect(placed.get('manatee')).toEqual({ x: 200, y: 190 });
  });

  it('an anchor whose box would leave the viewport is never chosen', () => {
    // A label centred 50px from the left edge cannot stay there
    // (its 200px box would hang off-screen), and its short region
    // offers no in-viewport slot clear of the full-width pill —
    // every anchor in the region overlaps it. So it is suppressed.
    const boxed: LikelyAreaLabelCandidate = {
      key: 'edge',
      width: 200,
      height: 60,
      centre: { x: 50, y: 400 },
      region: rect(0, 370, 100, 60),
    };
    const placed = placeLikelyAreaLabels(
      [boxed],
      [rect(0, 380, 390, 32)],
      { width: 390, height: 780 },
    );
    expect(placed.get('edge')).toBeNull();
  });

  it('a chain of non-overlapping labels all anchor on centre', () => {
    const placed = placeLikelyAreaLabels(
      [label('a', 200, 100), label('b', 200, 200), label('c', 200, 300)],
      [],
      viewport,
    );
    expect(placed.get('a')).toEqual({ x: 200, y: 100 });
    expect(placed.get('b')).toEqual({ x: 200, y: 200 });
    expect(placed.get('c')).toEqual({ x: 200, y: 300 });
  });
});

