// ViceWire's own icon set — one consistent style, drawn for the map.
//
// Why bespoke, and why not Lucide (2026-11-30, user verdict):
// the pins were generic glyphs from an icon font — LifeBuoy standing
// in for a car because it looks a bit like a steering wheel,
// Volleyball for a basketball hoop, a plain gem for a trading card.
// gtatown's icons read at a glance because each one is LITERAL — a
// steering wheel, a basketball, a yellow box, a flamingo, a crown.
// Every glyph here is drawn for its kind on the same 24x24 grid,
// bold filled silhouettes where the shape IS the read, line work
// where the lines are the read, one stroke weight (2.75px, round
// caps/joins). White on the coloured teardrop pin (the GTA blip
// read), currentColor everywhere else (chips, sheets, rows).
//
// v0.34.3 redraw (2026-12-03, user verdict: "I still feel the icons
// are visually poor"): the v0.33.5 set was thin white OUTLINE line-art,
// small inside the pin face — at phone size the card read as a generic
// phone and the hoop as a white squiggle. Every glyph is redrawn as a
// BOLD FILLED mark: the main mass is a solid white silhouette spanning
// most of the 24 grid (3–21, not 5.5–18.5), details are pin-colour
// cut-outs, remaining line work is 2.75px. The marks must read at both
// zooms — full 32px teardrops at street zoom and the 24px compact
// roundels — so no glyph carries fine internal detail that turns to
// mush at 13px. Same keys, same colours, same taxonomy: only the
// drawings changed.
//
// Cut-out details (a fish eye, meteorite craters, a car wheel hub,
// a chest keyhole) use `fill: var(--pin-color, transparent)` — on a
// pin the face sets --pin-color, so the detail cuts to the pin
// colour; anywhere else it cuts to whatever is behind the glyph.
// Cut-out strokes use the same var as a stroke. The shipped asset is
// always this SVG — no raster, no baked background, crisp at any size.
//
// The svg root keeps the `lucide lucide-<glyph>` class so the
// acceptance probes (which read the glyph off the svg class) keep
// working unchanged; the class is a label, the drawing is ours.
import type { ComponentType, ReactNode } from 'react';

export interface VicewireIconProps {
  size?: number | string;
  className?: string;
  strokeWidth?: number | string;
  color?: string;
}

export type VicewireIconComponent = ComponentType<VicewireIconProps>;

function makeIcon(
  glyph: string,
  render: (color: string) => ReactNode,
): VicewireIconComponent {
  const Icon = ({
    size = 24,
    className,
    strokeWidth = 2.75,
    color,
  }: VicewireIconProps) => {
    const c = color ?? 'currentColor';
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={c}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className ? `lucide lucide-${glyph} ${className}` : `lucide lucide-${glyph}`}
      >
        {render(c)}
      </svg>
    );
  };
  Icon.displayName = `Vicewire${glyph.charAt(0).toUpperCase()}${glyph.slice(1)}`;
  return Icon;
}

/** A cut-out detail: shows the pin colour on a pin, the background elsewhere. */
const cutout = { fill: 'var(--pin-color, transparent)' } as const;
/** The same cut-out as a stroke (zigzags, check marks, handle arcs). */
const cutoutStroke = 'var(--pin-color, transparent)';

export const VicewireIcons = {
  // ---- collectible kinds (the v0.33.4 set, redrawn bold v0.34.3) ----
  card: makeIcon('card', (c) => (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2.5" fill={c} stroke="none" />
      <path d="M12 7 15.5 12 12 17 8.5 12Z" style={cutout} stroke="none" />
      <rect x="8" y="18.5" width="8" height="1.8" rx="0.9" style={cutout} stroke="none" />
    </>
  )),
  lootbox: makeIcon('lootbox', () => (
    <>
      <path d="M12 3.5 20.5 8v8L12 20.5 3.5 16V8Z" fill="currentColor" stroke="none" />
      <rect x="5" y="11.2" width="14" height="1.8" style={cutout} stroke="none" />
      <rect x="11.1" y="12" width="1.8" height="7" style={cutout} stroke="none" />
    </>
  )),
  container: makeIcon('container', () => (
    <>
      <rect x="3" y="7.5" width="18" height="10" rx="1.5" fill="currentColor" stroke="none" />
      <rect x="7.4" y="7.5" width="1.8" height="10" style={cutout} stroke="none" />
      <rect x="11.1" y="7.5" width="1.8" height="10" style={cutout} stroke="none" />
      <rect x="14.8" y="7.5" width="1.8" height="10" style={cutout} stroke="none" />
    </>
  )),
  pill: makeIcon('pill', () => (
    <>
      <rect x="3.5" y="9" width="17" height="6" rx="3" transform="rotate(-45 12 12)" fill="currentColor" stroke="none" />
      <rect x="10.9" y="7.5" width="2.2" height="9" transform="rotate(-45 12 12)" style={cutout} stroke="none" />
    </>
  )),
  camera: makeIcon('camera', (c) => (
    <>
      <rect x="9" y="5.5" width="6" height="3.5" rx="1" fill={c} stroke="none" />
      <rect x="3" y="8.5" width="18" height="12" rx="2" fill={c} stroke="none" />
      <circle cx="12" cy="14.5" r="3.8" style={cutout} stroke="none" />
      <circle cx="12" cy="14.5" r="1.6" fill={c} stroke="none" />
    </>
  )),
  meteorite: makeIcon('meteorite', () => (
    <>
      <path
        d="M7 4 14 3.5 19 8l1.5 6L16 20l-7 .5L4 15l.5-7Z"
        fill="currentColor"
        stroke="none"
      />
      <circle cx="10" cy="10" r="1.7" style={cutout} stroke="none" />
      <circle cx="15" cy="14.5" r="1.3" style={cutout} stroke="none" />
    </>
  )),
  hoop: makeIcon('hoop', (c) => (
    <>
      <rect x="3" y="3" width="6.5" height="8.5" rx="1" fill={c} stroke="none" />
      <circle cx="18" cy="5.5" r="3.6" fill={c} stroke="none" />
      <rect x="15.2" y="4.7" width="5.6" height="1.5" transform="rotate(35 18 5.5)" style={cutout} stroke="none" />
      <path d="M9.5 11.5h7" />
      <path d="M11 11.5l1 5M15 11.5l-1 5" />
    </>
  )),
  spraycan: makeIcon('spraycan', (c) => (
    <>
      <rect x="8.5" y="6.5" width="5" height="4" fill={c} stroke="none" />
      <rect x="6" y="10" width="10" height="10.5" rx="1.5" fill={c} stroke="none" />
      <rect x="6" y="14.5" width="10" height="1.8" style={cutout} stroke="none" />
      <circle cx="15.5" cy="4.5" r="1.2" fill={c} stroke="none" />
      <circle cx="18.5" cy="2.5" r="1.2" fill={c} stroke="none" />
      <circle cx="18" cy="6.5" r="1.2" fill={c} stroke="none" />
    </>
  )),
  flamingo: makeIcon('flamingo', (c) => (
    <>
      <path
        d="M4.5 15c0-2.8 3-4.5 6.5-4.5 3.5 0 6 1.7 6 4.5 0 2.2-2.5 3.5-6 3.5-3.5 0-6.5-1.3-6.5-3.5Z"
        fill={c}
        stroke="none"
      />
      <path d="M16.5 12.5C19.5 10 20 7 18.5 5c-.8-.9-2-1-2.6-.5" />
      <circle cx="16.8" cy="4.5" r="1.7" fill={c} stroke="none" />
      <path d="M18.2 4l2.6 1.3-2.6 1.1Z" fill={c} stroke="none" />
      <path d="M10 18.5v3M13.5 18.5 15 20v1.5" />
    </>
  )),
  watch: makeIcon('watch', (c) => (
    <>
      <rect x="9.5" y="2.5" width="5" height="4" rx="1" fill={c} stroke="none" />
      <rect x="9.5" y="17.5" width="5" height="4" rx="1" fill={c} stroke="none" />
      <circle cx="12" cy="12" r="7" fill={c} stroke="none" />
      <rect x="11.1" y="6.5" width="1.8" height="4" style={cutout} stroke="none" />
      <rect x="12" y="11.1" width="4" height="1.8" style={cutout} stroke="none" />
      <circle cx="12" cy="12" r="1.1" style={cutout} stroke="none" />
    </>
  )),
  lotus: makeIcon('lotus', (c) => (
    <>
      <path d="M12 3.5c2.2 3.2 2.2 6.5 0 8.8-2.2-2.3-2.2-5.6 0-8.8Z" fill={c} stroke="none" />
      <path d="M6 6.5c2.8 1.6 4 4.3 3.2 7C6.4 12.4 5 9.8 6 6.5Z" fill={c} stroke="none" />
      <path d="M18 6.5c-2.8 1.6-4 4.3-3.2 7 2.8-1.1 4.2-3.7 3.2-7Z" fill={c} stroke="none" />
      <path d="M4.5 15.5C7 19 17 19 19.5 15.5 17 18 7 18 4.5 15.5Z" fill={c} stroke="none" />
    </>
  )),
  magazine: makeIcon('magazine', () => (
    <>
      <rect x="5" y="3.5" width="14" height="17" rx="1.5" fill="currentColor" stroke="none" />
      <rect x="7.5" y="6" width="9" height="6" style={cutout} stroke="none" />
      <rect x="7.5" y="14.5" width="9" height="1.8" style={cutout} stroke="none" />
      <rect x="7.5" y="17.2" width="6" height="1.8" style={cutout} stroke="none" />
    </>
  )),
  chest: makeIcon('chest', () => (
    <>
      <path d="M4 12c0-4 3-6.5 8-6.5s8 2.5 8 6.5v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z" fill="currentColor" stroke="none" />
      <rect x="4" y="12" width="16" height="1.8" style={cutout} stroke="none" />
      <circle cx="12" cy="15" r="1.4" style={cutout} stroke="none" />
      <rect x="11.2" y="15.8" width="1.6" height="2.2" style={cutout} stroke="none" />
    </>
  )),
  egg: makeIcon('egg', () => (
    <>
      <path d="M12 3.5c3.5 0 6 4.5 6 9 0 4.5-2.5 8-6 8s-6-3.5-6-8c0-4.5 2.5-9 6-9Z" fill="currentColor" stroke="none" />
      <path d="M6.8 13l2.7-2 2.5 2 2.5-2 2.7 2" fill="none" stroke={cutoutStroke} strokeWidth={2} />
    </>
  )),
  bottle: makeIcon('bottle', (c) => (
    <>
      <rect x="10" y="2.5" width="4" height="2.5" rx="0.8" fill={c} stroke="none" />
      <path d="M10.5 5H13.5l1 2.5c.6 1.5 1 2.5 1 4v7.5a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-7.5c0-1.5.4-2.5 1-4Z" fill={c} stroke="none" />
      <rect x="9.5" y="14" width="5" height="1.8" style={cutout} stroke="none" />
    </>
  )),
  fish: makeIcon('fish', (c) => (
    <>
      <path d="M2.5 12c3.5-4 9-4 12.5 0-3.5 4-9 4-12.5 0Z" fill={c} stroke="none" />
      <path d="M15 12 20.5 8.5v7Z" fill={c} stroke="none" />
      <circle cx="7" cy="11" r="1.2" style={cutout} stroke="none" />
      <path d="M11.5 9.5c1 1.5 1 3.5 0 5" fill="none" stroke={cutoutStroke} strokeWidth={1.8} />
    </>
  )),
  car: makeIcon('car', (c) => (
    <>
      <path
        d="M3 16.5v-3.5c0-1 .5-1.7 1.5-1.9l1.5-.4 2-3.4c.4-.6 1-.8 1.7-.8H14c.7 0 1.3.3 1.7.8l1.3 2.2 2.5.5c1 .2 1.5 1 1.5 1.9V16.5Z"
        fill={c}
        stroke="none"
      />
      <path d="M9.5 7 11 10.5h2.5L14.5 7.5Z" style={cutout} stroke="none" />
      <circle cx="7.5" cy="16" r="2" style={cutout} stroke="none" />
      <circle cx="16.5" cy="16" r="2" style={cutout} stroke="none" />
      <circle cx="7.5" cy="16" r="0.7" fill={c} stroke="none" />
      <circle cx="16.5" cy="16" r="0.7" fill={c} stroke="none" />
    </>
  )),

  // ---- activity kinds ----
  home: makeIcon('home', () => (
    <>
      <path d="M12 3.5 21 11v9.5H3V11Z" fill="currentColor" stroke="none" />
      <rect x="10.5" y="14.5" width="3" height="6" style={cutout} stroke="none" />
      <rect x="6.5" y="13" width="3" height="3" style={cutout} stroke="none" />
    </>
  )),
  gym: makeIcon('dumbbell', (c) => (
    <>
      <rect x="3" y="8" width="2.8" height="8" rx="1" fill={c} stroke="none" />
      <rect x="6.8" y="6" width="2.8" height="12" rx="1" fill={c} stroke="none" />
      <rect x="9.6" y="11" width="4.8" height="2" fill={c} stroke="none" />
      <rect x="14.4" y="6" width="2.8" height="12" rx="1" fill={c} stroke="none" />
      <rect x="18.2" y="8" width="2.8" height="8" rx="1" fill={c} stroke="none" />
    </>
  )),
  kettlebell: makeIcon('kettlebell', (c) => (
    <>
      <path d="M8 11C8 6 10 4.5 12 4.5s4 1.5 4 6.5" fill="none" strokeWidth={3.5} />
      <circle cx="12" cy="15.5" r="6" fill={c} stroke="none" />
      <circle cx="12" cy="9.5" r="1.5" style={cutout} stroke="none" />
    </>
  )),
  pistol: makeIcon('pistol', (c) => (
    <>
      <path
        d="M2.5 6h13.5a1.5 1.5 0 0 1 1.5 1.5v2.5h-2l-.5 1.5H8l-1 6.5a1.5 1.5 0 0 1-1.5 1.3H4L5 14 2.5 13.5Z"
        fill={c}
        stroke="none"
      />
      <path d="M18 7.5h2.5M13.5 12.5 13 15" />
    </>
  )),
  crown: makeIcon('crown', (c) => (
    <>
      <path d="M3.5 8 7.5 12 12 5.5 16.5 12 20.5 8 19 19H5Z" fill={c} stroke="none" />
      <circle cx="8.5" cy="15.5" r="1.2" style={cutout} stroke="none" />
      <circle cx="15.5" cy="15.5" r="1.2" style={cutout} stroke="none" />
    </>
  )),

  // ---- shops ----
  store: makeIcon('store', (c) => (
    <>
      <path d="M4 9 5.5 5h13L20 9Z" fill={c} stroke="none" />
      <rect x="6" y="11" width="12" height="8.5" rx="1" fill={c} stroke="none" />
      <rect x="10.5" y="14.5" width="3" height="5" style={cutout} stroke="none" />
    </>
  )),
  scissors: makeIcon('scissors', (c) => (
    <>
      <circle cx="6" cy="17.5" r="2.5" fill="none" strokeWidth={3} />
      <circle cx="18" cy="17.5" r="2.5" fill="none" strokeWidth={3} />
      <path d="M8.2 15.3 19 5.5M15.8 15.3 5 5.5" strokeWidth={3} />
      <circle cx="12" cy="10.5" r="1.3" fill={c} stroke="none" />
    </>
  )),
  shirt: makeIcon('shirt', (c) => (
    <>
      <path
        d="M9 3.5 4.5 5.5 2.5 10l3.2 1.6L7 10v10.5h10V10l1.3 1.6L21.5 10 19.5 5.5 15 3.5c-1.2 1.8-4.8 1.8-6 0Z"
        fill={c}
        stroke="none"
      />
    </>
  )),
  shoe: makeIcon('shoe', (c) => (
    <>
      <path
        d="M3 16.5v-3.5l3-.5 2-3c.3-.5 1-.7 1.5-.4l1.5 2 6 2.4c2.5 1 4 1.9 4 3v1H3Z"
        fill={c}
        stroke="none"
      />
      <rect x="3" y="16.6" width="18" height="2" style={cutout} stroke="none" />
    </>
  )),
  pawn: makeIcon('pawn', (c) => (
    <>
      <path d="M5 4h14" />
      <path d="M8.5 4v2.5M15.5 4v2.5M12 4v3" />
      <circle cx="8.5" cy="9.5" r="2.8" fill={c} stroke="none" />
      <circle cx="15.5" cy="9.5" r="2.8" fill={c} stroke="none" />
      <circle cx="12" cy="16" r="2.8" fill={c} stroke="none" />
    </>
  )),
  cart: makeIcon('cart', (c) => (
    <>
      <path d="M3.5 5H6l1.5 9h11.5L20.5 7H8Z" fill={c} stroke="none" />
      <rect x="9.5" y="8" width="1.8" height="5" style={cutout} stroke="none" />
      <rect x="12.6" y="8" width="1.8" height="5" style={cutout} stroke="none" />
      <rect x="15.7" y="8" width="1.8" height="5" style={cutout} stroke="none" />
      <circle cx="9.5" cy="18.5" r="1.8" fill={c} stroke="none" />
      <circle cx="16.5" cy="18.5" r="1.8" fill={c} stroke="none" />
    </>
  )),
  arcade: makeIcon('arcade', (c) => (
    <>
      <path d="M5 15h14l1.5 4.5a1 1 0 0 1-1 1.5h-15a1 1 0 0 1-1-1.5Z" fill={c} stroke="none" />
      <path d="M12 15V7" strokeWidth={3} />
      <circle cx="12" cy="5" r="2.8" fill={c} stroke="none" />
      <circle cx="8.5" cy="17.5" r="1.1" style={cutout} stroke="none" />
      <circle cx="15.5" cy="17.5" r="1.1" style={cutout} stroke="none" />
    </>
  )),
  bank: makeIcon('bank', (c) => (
    <>
      <path d="M4 9.5 12 4l8 5.5Z" fill={c} stroke="none" />
      <rect x="6.5" y="12" width="2.2" height="5.5" fill={c} stroke="none" />
      <rect x="10.9" y="12" width="2.2" height="5.5" fill={c} stroke="none" />
      <rect x="15.3" y="12" width="2.2" height="5.5" fill={c} stroke="none" />
      <rect x="4" y="19" width="16" height="2" fill={c} stroke="none" />
    </>
  )),
  fuel: makeIcon('fuel', (c) => (
    <>
      <rect x="5" y="5.5" width="9" height="14.5" rx="1.5" fill={c} stroke="none" />
      <rect x="7.5" y="8.5" width="4" height="3.5" style={cutout} stroke="none" />
      <path d="M14 8c4 0 4.5 4 4.5 6.5V19" fill="none" strokeWidth={3} />
      <circle cx="18.5" cy="19.5" r="1.2" fill={c} stroke="none" />
    </>
  )),
  food: makeIcon('cloche', (c) => (
    <>
      <path d="M3.5 17a8.5 7.5 0 0 1 17 0Z" fill={c} stroke="none" />
      <circle cx="12" cy="7" r="1.4" fill={c} stroke="none" />
      <rect x="2.5" y="18.8" width="19" height="2.2" rx="1.1" fill={c} stroke="none" />
    </>
  )),
  pizza: makeIcon('pizza', (c) => (
    <>
      <path d="M12 20.5 4.5 6a1.5 1.5 0 0 1 2.2-1.3L12 8.2l5.3-3.5A1.5 1.5 0 0 1 19.5 6Z" fill={c} stroke="none" />
      <circle cx="11" cy="11.5" r="1.3" style={cutout} stroke="none" />
      <circle cx="13.8" cy="14.5" r="1.3" style={cutout} stroke="none" />
    </>
  )),
  bar: makeIcon('bar', (c) => (
    <>
      <path d="M5 5h14l-7 7Z" fill={c} stroke="none" />
      <path d="M12 12.5v6.5" />
      <rect x="8" y="19" width="8" height="2" rx="1" fill={c} stroke="none" />
      <circle cx="14" cy="7" r="1.1" style={cutout} stroke="none" />
    </>
  )),
  wine: makeIcon('wine', (c) => (
    <>
      <path d="M8 4h8v4a4 4 0 0 1-8 0Z" fill={c} stroke="none" />
      <path d="M12 12v7" />
      <rect x="8" y="19" width="8" height="2" rx="1" fill={c} stroke="none" />
    </>
  )),
  tv: makeIcon('tv', (c) => (
    <>
      <rect x="3" y="5" width="18" height="12.5" rx="2" fill={c} stroke="none" />
      <path d="M10.5 9v4.5l4-2.25Z" style={cutout} stroke="none" />
      <rect x="10.5" y="17.5" width="3" height="3" fill={c} stroke="none" />
      <rect x="8" y="20.5" width="8" height="1.8" rx="0.9" fill={c} stroke="none" />
    </>
  )),
  wrench: makeIcon('wrench', (c) => (
    <>
      <path
        d="M18.5 3.5a4.5 4.5 0 0 0-5.8 5.8L5 17a2 2 0 0 0 2.8 2.8l7.7-7.7a4.5 4.5 0 0 0 5.8-5.8L18.5 9.5 14.5 5.5Z"
        fill={c}
        stroke="none"
      />
    </>
  )),
  // v0.33.6 — the two shop kinds the v0.33.5 set had no literal for:
  // comics (a closed book — distinct from the magazine's cover +
  // picture box) and Pay 'n' Spray (a paint spray gun, nozzle right,
  // fan out — distinct from the mural spray can, whose spray goes up).
  book: makeIcon('book', () => (
    <>
      <rect x="5" y="4" width="14" height="16" rx="1.5" fill="currentColor" stroke="none" />
      <rect x="8.2" y="4" width="1.8" height="16" style={cutout} stroke="none" />
      <rect x="12.5" y="8" width="3.5" height="1.8" style={cutout} stroke="none" />
      <rect x="12.5" y="11.5" width="3.5" height="1.8" style={cutout} stroke="none" />
    </>
  )),
  spraygun: makeIcon('spraygun', (c) => (
    <>
      <path
        d="M4 7h9v5H9.5L8.5 19.5h-3L4.5 12Z"
        fill={c}
        stroke="none"
      />
      <path d="M13 9.5h2.5" />
      <path d="M16.5 6.5 20.5 5M16.5 9.5H21M16.5 12.5 20.5 14" />
    </>
  )),

  // ---- places, transport, services ----
  anchor: makeIcon('anchor', () => (
    <>
      <circle cx="12" cy="5" r="2.4" fill="none" strokeWidth={3} />
      <path d="M12 7.5V19M7.5 10.5h9" strokeWidth={3} />
      <path d="M5 14c0 4.5 3 6.5 7 6.5s7-2 7-6.5" fill="none" strokeWidth={3} />
    </>
  )),
  bed: makeIcon('bed', (c) => (
    <>
      <rect x="3" y="6.5" width="2.5" height="8" fill={c} stroke="none" />
      <rect x="3" y="14.5" width="18" height="4" rx="1" fill={c} stroke="none" />
      <rect x="6" y="10.5" width="4.5" height="4" rx="1.2" fill={c} stroke="none" />
    </>
  )),
  bike: makeIcon('bike', () => (
    <>
      <circle cx="6" cy="16.5" r="3.8" fill="none" strokeWidth={3} />
      <circle cx="18" cy="16.5" r="3.8" fill="none" strokeWidth={3} />
      <path d="M6 16.5 9.5 10h5L18 16.5M9.5 10 8 7.5h3M8.5 7.5h3" strokeWidth={3} />
    </>
  )),
  building: makeIcon('building', () => (
    <>
      <rect x="5" y="3.5" width="14" height="16.5" rx="1" fill="currentColor" stroke="none" />
      <rect x="8" y="7" width="2" height="2" style={cutout} stroke="none" />
      <rect x="14" y="7" width="2" height="2" style={cutout} stroke="none" />
      <rect x="8" y="11" width="2" height="2" style={cutout} stroke="none" />
      <rect x="14" y="11" width="2" height="2" style={cutout} stroke="none" />
      <rect x="10.5" y="16" width="3" height="4" style={cutout} stroke="none" />
    </>
  )),
  bus: makeIcon('bus', (c) => (
    <>
      <rect x="4" y="3.5" width="16" height="13.5" rx="2" fill={c} stroke="none" />
      <rect x="6.5" y="6.5" width="11" height="4" style={cutout} stroke="none" />
      <rect x="15" y="12" width="2" height="5" style={cutout} stroke="none" />
      <circle cx="8" cy="18.5" r="1.9" fill={c} stroke="none" />
      <circle cx="16" cy="18.5" r="1.9" fill={c} stroke="none" />
    </>
  )),
  cinema: makeIcon('cinema', (c) => (
    <>
      <path d="M3.5 8 5 4h14l1.5 4Z" fill={c} stroke="none" />
      <rect x="3.5" y="8" width="17" height="10" rx="1" fill={c} stroke="none" />
      <path d="M10.5 11.5v4l4-2Z" style={cutout} stroke="none" />
    </>
  )),
  cross: makeIcon('cross', (c) => (
    <>
      <path d="M9.5 3.5h5v6h6v5h-6v6h-5v-6h-6v-5h6Z" fill={c} stroke="none" />
    </>
  )),
  dollarsign: makeIcon('dollarsign', () => (
    <>
      <circle cx="12" cy="12" r="8.5" fill="none" strokeWidth={3} />
      <path d="M12 6.8v10.4M15.2 9.3c0-1.6-1.4-2.6-3.2-2.6-1.9 0-3.2 1-3.2 2.6 0 3.8 6.4 1.6 6.4 5.4 0 1.6-1.4 2.6-3.2 2.6-1.9 0-3.2-1-3.2-2.6" strokeWidth={3} />
    </>
  )),
  banknote: makeIcon('banknote', (c) => (
    <>
      <rect x="3" y="6.5" width="18" height="11" rx="1.5" fill={c} stroke="none" />
      <circle cx="12" cy="12" r="3" style={cutout} stroke="none" />
      <circle cx="12" cy="12" r="1.1" fill={c} stroke="none" />
    </>
  )),
  nightclub: makeIcon('nightclub', (c) => (
    <>
      <circle cx="12" cy="12" r="9" fill={c} stroke="none" />
      <circle cx="12" cy="12" r="5" style={cutout} stroke="none" />
      <circle cx="12" cy="12" r="2.2" fill={c} stroke="none" />
    </>
  )),
  door: makeIcon('door', (c) => (
    <>
      <rect x="6" y="3.5" width="12" height="17" rx="1" fill={c} stroke="none" />
      <rect x="9" y="3.5" width="1.8" height="17" style={cutout} stroke="none" />
      <circle cx="15" cy="12" r="1.2" fill={c} stroke="none" />
    </>
  )),
  factory: makeIcon('factory', (c) => (
    <>
      <path d="M3.5 20V9h5v4h3V6h4.5v14Z" fill={c} stroke="none" />
      <rect x="16.5" y="3.5" width="2.5" height="3" fill={c} stroke="none" />
    </>
  )),
  ferris: makeIcon('ferris', (c) => (
    <>
      <circle cx="12" cy="11" r="7.5" />
      <path d="M12 3.5v15M4.5 11h15M6.7 5.7l10.6 10.6M17.3 5.7 6.7 16.3" />
      <path d="M7 21l5-2.5L17 21" />
      <circle cx="12" cy="3.5" r="1.3" fill={c} stroke="none" />
      <circle cx="4.5" cy="11" r="1.3" fill={c} stroke="none" />
      <circle cx="19.5" cy="11" r="1.3" fill={c} stroke="none" />
      <circle cx="12" cy="18.5" r="1.3" fill={c} stroke="none" />
    </>
  )),
  flag: makeIcon('flag', (c) => (
    <>
      <rect x="5.5" y="3" width="2.2" height="18" rx="1" fill={c} stroke="none" />
      <path d="M7.7 4h12.8l-3 3.5 3 3.5H7.7Z" fill={c} stroke="none" />
    </>
  )),
  hardhat: makeIcon('hardhat', (c) => (
    <>
      <path d="M6 14a6 6 0 0 1 12 0Z" fill={c} stroke="none" />
      <rect x="11" y="5.5" width="2" height="3" fill={c} stroke="none" />
      <rect x="2.5" y="14" width="19" height="2.6" rx="1.3" fill={c} stroke="none" />
      <rect x="5" y="19" width="14" height="2" rx="1" fill={c} stroke="none" />
    </>
  )),
  landmark: makeIcon('landmark', (c) => (
    <>
      <path d="M10 17V9l2-5 2 5v8Z" fill={c} stroke="none" />
      <rect x="7" y="17" width="10" height="1.8" fill={c} stroke="none" />
      <rect x="5" y="19.5" width="14" height="1.8" fill={c} stroke="none" />
    </>
  )),
  layers: makeIcon('layers', () => (
    <>
      <path d="m12 3 9 5-9 5-9-5Z" fill="currentColor" stroke="none" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 16.5 9 5 9-5" />
    </>
  )),
  lock: makeIcon('lock', (c) => (
    <>
      <path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3" fill="none" strokeWidth={3} />
      <rect x="5.5" y="11" width="13" height="9.5" rx="2" fill={c} stroke="none" />
      <circle cx="12" cy="15.5" r="1.3" style={cutout} stroke="none" />
      <rect x="11.2" y="16.3" width="1.6" height="2" style={cutout} stroke="none" />
    </>
  )),
  map: makeIcon('map', (c) => (
    <>
      <path d="M3 6.5 8 4.5v12.5L3 19Z" fill={c} stroke="none" />
      <path d="M9.5 4.5 14.5 6.5V19l-5-2.5Z" fill={c} stroke="none" />
      <path d="M16 6.5 21 4.5V17l-5 2Z" fill={c} stroke="none" />
    </>
  )),
  music: makeIcon('music', (c) => (
    <>
      <circle cx="7.5" cy="17" r="3" fill={c} stroke="none" />
      <path d="M10.5 17V4.5" strokeWidth={3} />
      <path d="M10.5 5c3 1.2 5 3 6 5.5" strokeWidth={3} />
    </>
  )),
  navigation: makeIcon('navigation', (c) => (
    <>
      <path d="m12 3 7 16-7-3.5L5 19Z" fill={c} stroke="none" />
    </>
  )),
  palmtree: makeIcon('palmtree', (c) => (
    <>
      <path d="M11.5 21c0-5.5.5-9.5 1.5-13" strokeWidth={3} />
      <path d="M12.5 8.5C10 5.5 7 4.5 4.5 5M12.5 8.5c2.5-3 5.5-4 8-3.5M12.5 8.5C9 8 6 9 4.5 11M12.5 8.5c3.5-.5 6.5.5 8 2.5M12.5 8.5C12 5.5 12 4 12 3" />
      <circle cx="10.8" cy="10" r="1.3" fill={c} stroke="none" />
      <circle cx="14" cy="9.5" r="1.3" fill={c} stroke="none" />
    </>
  )),
  pin: makeIcon('pin', (c) => (
    <>
      <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11Z" fill={c} stroke="none" />
      <circle cx="12" cy="10" r="2.2" style={cutout} stroke="none" />
    </>
  )),
  plane: makeIcon('plane', (c) => (
    <>
      <path d="M12 3l2 6 6 2v2l-6-.5L13.5 19 12 20.5 10.5 19 10 12.5 4 13v-2l6-2Z" fill={c} stroke="none" />
    </>
  )),
  question: makeIcon('question', (c) => (
    <>
      <circle cx="12" cy="12" r="8.5" fill="none" strokeWidth={3} />
      <path d="M9.8 9.5a2.6 2.6 0 1 1 3.7 2.3c-.6.8-1.3 1.3-1.3 2.4" strokeWidth={3} />
      <circle cx="12" cy="17.2" r="1.3" fill={c} stroke="none" />
    </>
  )),
  search: makeIcon('search', () => (
    <>
      <circle cx="11" cy="11" r="6.5" fill="none" strokeWidth={3} />
      <path d="m15.8 15.8 4.7 4.7" strokeWidth={3.5} />
    </>
  )),
  shield: makeIcon('shield', () => (
    <>
      <path d="M12 3l7 2.5V11c0 5-3 8.5-7 10-4-1.5-7-5-7-10V5.5Z" fill="currentColor" stroke="none" />
      <path d="m8.8 11.8 2.4 2.4 4.3-4.7" fill="none" stroke={cutoutStroke} strokeWidth={2.2} />
    </>
  )),
  shopping: makeIcon('shopping', () => (
    <>
      <path d="M4.5 8h15l-1.3 11a2 2 0 0 1-2 1.8H7.8a2 2 0 0 1-2-1.8Z" fill="currentColor" stroke="none" />
      <path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8" fill="none" stroke={cutoutStroke} strokeWidth={2} />
    </>
  )),
  sparkles: makeIcon('sparkles', (c) => (
    <>
      <path d="M12 3.5l1.9 5L19 10.4l-5.1 1.9L12 17.2l-1.9-4.9L5 10.4l5.1-1.9Z" fill={c} stroke="none" />
      <path d="M18.5 15.5l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9Z" fill={c} stroke="none" />
    </>
  )),
  star: makeIcon('star', (c) => (
    <>
      <path d="m12 3.5 2.5 5.5 6 .5-4.5 4 1.5 6L12 16.5 6.5 19.5 8 13.5 3.5 9.5l6-.5Z" fill={c} stroke="none" />
    </>
  )),
  target: makeIcon('target', (c) => (
    <>
      <circle cx="12" cy="12" r="9" fill={c} stroke="none" />
      <circle cx="12" cy="12" r="5.5" style={cutout} stroke="none" />
      <circle cx="12" cy="12" r="2.5" fill={c} stroke="none" />
    </>
  )),
  train: makeIcon('train', (c) => (
    <>
      <rect x="5.5" y="3.5" width="13" height="13" rx="2.5" fill={c} stroke="none" />
      <rect x="5.5" y="7" width="13" height="3.5" style={cutout} stroke="none" />
      <circle cx="9" cy="14" r="1" style={cutout} stroke="none" />
      <circle cx="15" cy="14" r="1" style={cutout} stroke="none" />
      <path d="M8 20.5 9.5 17M16 20.5 14.5 17" />
    </>
  )),
  tree: makeIcon('tree', (c) => (
    <>
      <path d="M12 3l5 7h-2.5L18.5 15h-13L9.5 10H7Z" fill={c} stroke="none" />
      <path d="M12 15v5" strokeWidth={3} />
    </>
  )),
  trophy: makeIcon('trophy', (c) => (
    <>
      <path d="M8 4h8v5a4 4 0 0 1-8 0Z" fill={c} stroke="none" />
      <path d="M8 5.5H5.5a2.5 2.5 0 0 0 2.5 4M16 5.5h2.5a2.5 2.5 0 0 1-2.5 4" />
      <path d="M12 13v3.5M9 16.5h6M8 19.5h8" />
    </>
  )),
  users: makeIcon('users', (c) => (
    <>
      <circle cx="9" cy="8" r="3.2" fill={c} stroke="none" />
      <path d="M3.5 19.5a5.5 5.5 0 0 1 11 0Z" fill={c} stroke="none" />
      <circle cx="16.5" cy="9.5" r="2.6" fill="none" strokeWidth={2.75} />
      <path d="M15.5 14.5a4.5 4.5 0 0 1 5 5" fill="none" strokeWidth={2.75} />
    </>
  )),
  brush: makeIcon('brush', (c) => (
    <>
      <path d="M3 21c0-4 2-7 5-8l3 3c-1 3-4 5-8 5Z" fill={c} stroke="none" />
      <path d="M13.5 11 20.5 4" strokeWidth={3} />
      <path d="M15.5 13.5 18 11" strokeWidth={3} />
    </>
  )),
  key: makeIcon('key', () => (
    <>
      <circle cx="8" cy="8" r="4.2" fill="none" strokeWidth={3.5} />
      <path d="m11.2 11.2 7.8 7.8M16.5 16.5l2-2M19 19l1.5-1.5" strokeWidth={3.5} />
    </>
  )),
  zap: makeIcon('zap', (c) => (
    <>
      <path d="M13 3 6 13.5h5L10 21l8-10.5h-5Z" fill={c} stroke="none" />
    </>
  )),
} as const;

export type VicewireIconKey = keyof typeof VicewireIcons;
