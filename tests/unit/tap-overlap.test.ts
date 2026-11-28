// Tap disambiguation (v0.33 drive fix) — the Kandi/Cyrus geometry,
// measured on the merged build's island drive: Kandi (238,529),
// Cyrus (225,546), 21.6px apart at zoom −5, ~1,085px² of the 48px
// hit boxes overlapping. A tap on Cyrus's box opens the chooser
// with both; a tap clear of Cyrus reaches Kandi directly.
import { describe, expect, it } from 'vitest';
import { tapOverlapCandidates, type TapMarker } from '../../src/features/map/tap-overlap';

const KANDI: TapMarker = { id: 'card:kandi', title: 'Kandi', point: { x: 238, y: 529 } };
const CYRUS: TapMarker = { id: 'card:cyrus', title: 'Cyrus', point: { x: 225, y: 546 } };
const FAR: TapMarker = { id: 'card:far', title: 'Far', point: { x: 330, y: 529 } };

describe('tapOverlapCandidates (v0.33 drive fix)', () => {
  it('a tap on Cyrus also catches Kandi (the gate case)', () => {
    expect(tapOverlapCandidates([KANDI, CYRUS, FAR], { x: 225, y: 546 })).toEqual([
      { id: 'card:kandi', title: 'Kandi' },
      { id: 'card:cyrus', title: 'Cyrus' },
    ]);
  });

  it('a tap on Kandi also catches Cyrus', () => {
    expect(tapOverlapCandidates([KANDI, CYRUS, FAR], { x: 238, y: 529 })).toEqual([
      { id: 'card:kandi', title: 'Kandi' },
      { id: 'card:cyrus', title: 'Cyrus' },
    ]);
  });

  it('a tap clear of Cyrus reaches Kandi alone', () => {
    expect(tapOverlapCandidates([KANDI, CYRUS, FAR], { x: 260, y: 529 })).toEqual([
      { id: 'card:kandi', title: 'Kandi' },
    ]);
  });

  it('a tap on a lone pin returns that pin only', () => {
    expect(tapOverlapCandidates([KANDI, CYRUS, FAR], { x: 330, y: 529 })).toEqual([
      { id: 'card:far', title: 'Far' },
    ]);
  });

  it('a tap on empty map returns nothing', () => {
    expect(tapOverlapCandidates([KANDI, CYRUS, FAR], { x: 50, y: 50 })).toEqual([]);
  });
});
