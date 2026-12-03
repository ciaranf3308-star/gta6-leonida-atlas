// Chrome geometry — v0.30.0 map lane, v0.34.4 top chrome.
//
// These tests prove the CLAMP RULES with synthetic geometry. The
// v0.30.0 numbers came from the calibration probe
// (scripts/check-v030-geometry-calibration.mjs: phone 390x844 DPR 2,
// desktop 1280x800); the v0.34.4 numbers come from the new top
// chrome CSS — one floating Filters button (12px, 48px tall), the
// county title below it (top 72px, ~46px tall, bottom ~122px),
// the edge stack moved up with the button (top 72px). The DOM
// reading itself is proved by the Playwright probe
// (scripts/check-v030-geometry.mjs): change a chrome height in the
// harness and watch the clamp follow.
import { describe, expect, it } from 'vitest';
import {
  BOTTOM_STRIP,
  decideLabelSide,
  fitPaddingFor,
  markerBoxHidden,
  type ChromeGeometry,
} from '../../src/features/map/chrome-geometry';

// Phone 390x844 DPR 2, v0.34.4: button 12-162 x 12-60, title
// bottom 122, stack x330-378 y72-178, pill x328-378 y596-695,
// attribution top 740, canvas 390x771, nav 73.
const PHONE: ChromeGeometry = {
  width: 390,
  height: 771,
  filterButton: { left: 12, top: 12, right: 162, bottom: 60 },
  topChromeBottom: 122,
  topBand: 134,
  edgeStack: { left: 330, top: 72, right: 378, bottom: 178 },
  zoomControls: { left: 328, top: 596, right: 378, bottom: 695 },
  attributionTop: 740,
  promptHeight: null,
  navHeight: 73,
};

// Street zoom, no area isolated: no county title, so the top band
// is just the 12px clearance — the button rect is the only top
// chrome, and the overlap check is what keeps pins out from
// under it.
const STREET: ChromeGeometry = {
  ...PHONE,
  topChromeBottom: 0,
  topBand: 12,
};

// Desktop 1280x800, v0.34.4: same top chrome as the phone (the
// button and the title do not change with width), no stack/pill,
// navigation x1210-1260 y505-653, attribution top 715, canvas
// 1280x727.
const DESKTOP: ChromeGeometry = {
  width: 1280,
  height: 727,
  filterButton: { left: 12, top: 12, right: 162, bottom: 60 },
  topChromeBottom: 122,
  topBand: 134,
  edgeStack: null,
  zoomControls: { left: 1210, top: 505, right: 1260, bottom: 653 },
  attributionTop: 715,
  promptHeight: null,
  navHeight: 73,
};

describe('markerBoxHidden (v0.30.0 measured chrome)', () => {
  it('hides a pin whose box starts inside the top band (title)', () => {
    // Centre y 130: box top 106 < 134 — under the title (bottom 122).
    expect(markerBoxHidden({ x: 100, y: 130 }, 24, PHONE)).toBe(true);
    // Centre y 170: box top 146 > 134 — clear of the band.
    expect(markerBoxHidden({ x: 100, y: 170 }, 24, PHONE)).toBe(false);
  });

  it('hides a pin overlapping the top Filters button, shows one clear of it', () => {
    // Street zoom, no title: the band is 12px, so only the
    // button rect can hide a pin up here.
    expect(markerBoxHidden({ x: 60, y: 40 }, 24, STREET)).toBe(true);
    // Same height, right of the button (box left 176 > 162).
    expect(markerBoxHidden({ x: 200, y: 40 }, 24, STREET)).toBe(false);
    // Same column, below the button (box top 76 > 60).
    expect(markerBoxHidden({ x: 60, y: 100 }, 24, STREET)).toBe(false);
  });

  it('hides a pin overlapping the right-edge stack, shows one just left of it', () => {
    // y 170 puts the box below the top band (top 146 > 134).
    expect(markerBoxHidden({ x: 350, y: 170 }, 24, PHONE)).toBe(true);
    // Box 276-324: right edge 324 < stack left 330 — clear.
    expect(markerBoxHidden({ x: 300, y: 170 }, 24, PHONE)).toBe(false);
  });

  it('hides a pin whose 48px box overlaps the zoom pill, shows one just above it', () => {
    // v0.26.1 regression shape: the whole BOX is tested, not the
    // centre point — a centre that clears the pill can still hang
    // its bottom half behind it. x 320 keeps the box clear of the
    // right-edge clearance (right 344 < 366).
    expect(markerBoxHidden({ x: 320, y: 590 }, 24, PHONE)).toBe(true);
    expect(markerBoxHidden({ x: 320, y: 560 }, 24, PHONE)).toBe(false);
  });

  it('keeps pins 24px from the left and right screen edges', () => {
    expect(markerBoxHidden({ x: 20, y: 400 }, 24, PHONE)).toBe(true);
    expect(markerBoxHidden({ x: 370, y: 400 }, 24, PHONE)).toBe(true);
    expect(markerBoxHidden({ x: 48, y: 400 }, 24, PHONE)).toBe(false);
  });

  it('keeps pins out of the bottom strip (attribution or 40px)', () => {
    // Bottom limit is min(attribution 740, 771-40=731) = 731.
    expect(markerBoxHidden({ x: 100, y: 720 }, 24, PHONE)).toBe(true);
    expect(markerBoxHidden({ x: 100, y: 700 }, 24, PHONE)).toBe(false);
    expect(BOTTOM_STRIP).toBe(40);
  });

  it('follows the attribution when it moves up', () => {
    const moved = { ...PHONE, attributionTop: 700 };
    // Box bottom 714 > 700 — hidden under the moved attribution.
    expect(markerBoxHidden({ x: 100, y: 690 }, 24, moved)).toBe(true);
    // Same pin, attribution back at 740 — visible again.
    expect(markerBoxHidden({ x: 100, y: 690 }, 24, PHONE)).toBe(false);
  });

  it('hides a pin under the desktop navigation column', () => {
    expect(markerBoxHidden({ x: 1235, y: 580 }, 24, DESKTOP)).toBe(true);
    expect(markerBoxHidden({ x: 1150, y: 580 }, 24, DESKTOP)).toBe(false);
  });
});

describe('decideLabelSide (v0.30.0 measured chrome)', () => {
  it('runs a label right when nothing is in the way', () => {
    expect(decideLabelSide({ x: 100, y: 400 }, 100, PHONE, false)).toBe('right');
  });

  it('runs a label left when it would run off the right edge', () => {
    expect(decideLabelSide({ x: 300, y: 400 }, 100, PHONE, false)).toBe('left');
  });

  it('runs a label left when it would run into the edge stack', () => {
    // Width 60 keeps the label clear of the screen edge (right edge
    // 370 < 382), so only the stack can flip it. y 120 is inside
    // the stack's new 72-178 band.
    expect(decideLabelSide({ x: 300, y: 120 }, 60, PHONE, false)).toBe('left');
    // Same pin, lower down where the stack does not reach — right.
    expect(decideLabelSide({ x: 300, y: 400 }, 60, PHONE, false)).toBe('right');
  });

  it('runs a label left when it would run into the zoom pill', () => {
    expect(decideLabelSide({ x: 300, y: 620 }, 100, PHONE, false)).toBe('left');
  });

  it('skips a label that fits on neither side', () => {
    // A pin to the right forces left, but the label is too wide.
    expect(decideLabelSide({ x: 100, y: 400 }, 150, PHONE, true)).toBe('none');
  });

  it('uses the desktop navigation as the right-edge chrome', () => {
    expect(decideLabelSide({ x: 1150, y: 550 }, 100, DESKTOP, false)).toBe('left');
    expect(decideLabelSide({ x: 1150, y: 400 }, 100, DESKTOP, false)).toBe('right');
  });
});

describe('fitPaddingFor (v0.30.0 measured chrome)', () => {
  it('frames the island below the top chrome and above the nav (phone)', () => {
    // Title bottom 122 + 6; nav 73 + 11. The v0.34.4 fit is
    // ~76px taller than the hero-era one — the island grows into
    // the chrome the hero used to take.
    expect(fitPaddingFor(PHONE, false)).toEqual({ top: 128, bottom: 84 });
  });

  it('lifts the framing above the empty-map prompt while it is up', () => {
    const withPrompt = { ...PHONE, promptHeight: 132 };
    expect(fitPaddingFor(withPrompt, true)).toEqual({ top: 128, bottom: 150 });
  });

  it('frames below the top chrome on desktop too', () => {
    expect(fitPaddingFor(DESKTOP, false)).toEqual({ top: 128, bottom: 84 });
  });

  it('pinBounds: the pin CENTRES fit the clear band inset by the pin half', () => {
    // Drive chrome: the bar sits at the top now (12-122, 110px
    // tall), topBand 134, attribution 740 (bottomLimit 731). The
    // padded area is the clear band inset by the 24px pin half on
    // each end: top 134 + 24, bottom (771 − 731) + 24. The extreme
    // pins sit ON the padded edges, so their boxes clear the band
    // and the bottom strip by the same margin.
    const drive: ChromeGeometry = {
      ...PHONE,
      topChromeBottom: 122,
      topBand: 134,
      driveBar: { left: 12, top: 12, right: 318, bottom: 122 },
    };
    expect(fitPaddingFor(drive, false)).toEqual({ top: 128, bottom: 84 });
    expect(fitPaddingFor(drive, false, true)).toEqual({ top: 158, bottom: 64 });
  });

  it('pinBounds: follows the LIVE bar height (counties wrap, bottom 161)', () => {
    // The 27/31 gate: the counties wrap grew the bar to 149px
    // (bottom 161 from its new top at 12, topBand 173). A top-only
    // clearance was eaten at 2:1 and left Nevaeh 3px under the
    // band; centring in the clear band moves with the bar instead.
    const live: ChromeGeometry = {
      ...PHONE,
      topChromeBottom: 161,
      topBand: 173,
      attributionTop: null,
      driveBar: { left: 12, top: 12, right: 318, bottom: 161 },
    };
    expect(fitPaddingFor(live, false, true)).toEqual({ top: 197, bottom: 64 });
  });

  it('falls back to the nav height when the nav is absent', () => {
    const noNav = { ...PHONE, navHeight: 0 };
    expect(fitPaddingFor(noNav, false)).toEqual({ top: 128, bottom: 84 });
  });
});
