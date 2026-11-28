// Tap disambiguation (v0.33 drive fix) — pure.
//
// At island zoom two pins' 48px hit areas can overlap (Kandi/Cyrus:
// 692u apart, ~22px at zoom −5), and no zoom separates them —
// zooming out only shrinks the gap. Spreading them would move a
// pin, and positions are data, so a tap on overlapping hit areas
// opens a chooser instead: one tap to open, one tap to pick.
//
// A marker's 48px box contains the tap when the tap is within 24px
// of the marker's centre on both axes. The candidates are the
// RENDERED singleton markers whose box contains the tap — the
// tapped marker is always one of them (the tap hit its element).
// Clusters are not candidates: tapping a cluster zooms into it, and
// the chooser is for the singletons a tap cannot otherwise reach.

export interface TapMarker {
  id: string;
  title: string;
  point: { x: number; y: number };
}

export interface TapCandidate {
  id: string;
  title: string;
}

/** The rendered singletons whose 48px hit box contains the tap. */
export function tapOverlapCandidates(
  markers: readonly TapMarker[],
  tap: { x: number; y: number },
  half = 24,
): TapCandidate[] {
  return markers
    .filter(
      (marker) =>
        Math.abs(marker.point.x - tap.x) <= half &&
        Math.abs(marker.point.y - tap.y) <= half,
    )
    .map(({ id, title }) => ({ id, title }));
}
