// ViceWire's own icon set — one consistent style, drawn for the map.
//
// Why bespoke, and why not Lucide (2026-11-30, user verdict):
// the pins were generic glyphs from an icon font — LifeBuoy standing
// in for a car because it looks a bit like a steering wheel,
// Volleyball for a basketball hoop, a plain gem for a trading card.
// gtatown's icons read at a glance because each one is LITERAL — a
// steering wheel, a basketball, a yellow box, a flamingo, a crown.
// Every glyph here is drawn for its kind on the same 24x24 grid,
// one stroke weight (2px, round caps/joins), bold filled silhouettes
// where the shape IS the read, line work where the lines are the
// read. White on the coloured teardrop pin (the GTA blip read),
// currentColor everywhere else (chips, sheets, rows).
//
// Cut-out details (a fish eye, meteorite craters, a car wheel hub,
// a chest keyhole) use `fill: var(--pin-color, transparent)` — on a
// pin the face sets --pin-color, so the detail cuts to the pin
// colour; anywhere else it cuts to whatever is behind the glyph.
// The shipped asset is always this SVG — no raster, no baked
// background, crisp at any size.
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
    strokeWidth = 2,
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

export const VicewireIcons = {
  // ---- collectible kinds (the v0.33.4 set) ----
  card: makeIcon('card', (c) => (
    <>
      <rect x="5.5" y="3.5" width="13" height="17" rx="2" />
      <path d="M12 8.5 14.5 12 12 15.5 9.5 12Z" fill={c} stroke="none" />
      <path d="M8.5 17.5h7" />
    </>
  )),
  lootbox: makeIcon('lootbox', () => (
    <>
      <path d="M12 3 20 7.5v9L12 21 4 16.5v-9Z" />
      <path d="M4 7.5 12 12l8-4.5" />
      <path d="M12 12v9" />
    </>
  )),
  container: makeIcon('container', () => (
    <>
      <rect x="3" y="8" width="18" height="9" rx="1" />
      <path d="M7.5 8v9M12 8v9M16.5 8v9" />
    </>
  )),
  pill: makeIcon('pill', () => (
    <>
      <rect x="4" y="9" width="16" height="6" rx="3" transform="rotate(-45 12 12)" />
      <path d="M9.2 9.2 14.8 14.8" />
    </>
  )),
  camera: makeIcon('camera', (c) => (
    <>
      <rect x="3" y="8" width="18" height="12" rx="2" />
      <path d="M9.5 8V6.2h5V8" />
      <circle cx="12" cy="14" r="3.5" />
      <circle cx="12" cy="14" r="1.1" fill={c} stroke="none" />
    </>
  )),
  meteorite: makeIcon('meteorite', (c) => (
    <>
      <path
        d="M7 4 14 3.5 19 8l1.5 6L16 20l-7 .5L4 15l.5-7Z"
        fill="none"
      />
      <circle cx="10" cy="10" r="1.6" fill={c} stroke="none" />
      <circle cx="15" cy="14.5" r="1.2" fill={c} stroke="none" />
    </>
  )),
  hoop: makeIcon('hoop', () => (
    <>
      <rect x="3.5" y="3" width="5.5" height="7" />
      <path d="M9 9.5h6.5" />
      <path d="M10 9.5l1.5 6h3L15.5 9.5" />
      <path d="M10.8 12.5h3.4" />
      <circle cx="18" cy="5.5" r="3.2" />
      <path d="M18 2.3v6.4M15.2 4.2q2.8 1.3 5.6 0" />
    </>
  )),
  spraycan: makeIcon('spraycan', (c) => (
    <>
      <rect x="6" y="10" width="9" height="10" rx="1.5" />
      <rect x="8.5" y="6.5" width="4" height="3.5" fill={c} stroke="none" />
      <path d="M10.5 6.5V5" />
      <path d="M12.5 4 15.5 1.5M13.5 5 17 3.5M11.5 3.5 13 1" />
      <path d="M6 15h9" />
    </>
  )),
  flamingo: makeIcon('flamingo', (c) => (
    <>
      <path
        d="M5.5 15c0-2.5 2.5-4 5.5-4 3.2 0 5.5 1.5 5.5 4 0 2-2.3 3-5.5 3-3 0-5.5-1-5.5-3Z"
        fill={c}
        stroke="none"
      />
      <path d="M15.5 12.5C18.5 10 19 7 17.5 5c-.7-.8-1.7-1-2.3-.5" />
      <circle cx="16.3" cy="4.5" r="1.5" fill={c} stroke="none" />
      <path d="M17.6 4 20 5.2l-2.4 1Z" fill={c} stroke="none" />
      <path d="M10 18v3.5M13 18l1.5 1.5V21.5" />
    </>
  )),
  watch: makeIcon('watch', (c) => (
    <>
      <circle cx="12" cy="12" r="6" />
      <path d="M10 6V3.5h4V6M10 18v2.5h4V18" />
      <path d="M12 12V8.5M12 12l2.5 1.5" />
      <circle cx="12" cy="12" r="1" fill={c} stroke="none" />
    </>
  )),
  lotus: makeIcon('lotus', (c) => (
    <>
      <path d="M12 4c2 3 2 6 0 8-2-2-2-5 0-8Z" fill={c} stroke="none" />
      <path d="M6.5 7c2.5 1.5 3.5 4 3 6.5C7 12.5 5.8 10 6.5 7Z" fill={c} stroke="none" />
      <path d="M17.5 7c-2.5 1.5-3.5 4-3 6.5 2.5-1 3.7-3.5 3-6.5Z" fill={c} stroke="none" />
      <path d="M5 16.5c3 2 11 2 14 0" />
    </>
  )),
  magazine: makeIcon('magazine', (c) => (
    <>
      <rect x="5" y="3.5" width="14" height="17" rx="1.5" />
      <rect x="7.5" y="6" width="9" height="6" fill={c} stroke="none" />
      <path d="M7.5 14.5h9M7.5 17h6" />
    </>
  )),
  chest: makeIcon('chest', (c) => (
    <>
      <path d="M4 12c0-4 3-6 8-6s8 2 8 6v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z" />
      <path d="M4 12h16" />
      <circle cx="12" cy="14.5" r="1.2" fill={c} stroke="none" />
      <path d="M12 15.7v1.8" />
    </>
  )),
  egg: makeIcon('egg', () => (
    <>
      <path d="M12 3.5c3.5 0 6 4.5 6 9 0 4.5-2.5 8-6 8s-6-3.5-6-8c0-4.5 2.5-9 6-9Z" />
      <path d="M6.8 13l2.7-2 2.5 2 2.5-2 2.7 2" />
    </>
  )),
  bottle: makeIcon('bottle', () => (
    <>
      <rect x="10" y="2.5" width="4" height="2.5" rx="0.8" />
      <path d="M10.5 5H13.5l1 2.5c.6 1.5 1 2.5 1 4v7.5a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-7.5c0-1.5.4-2.5 1-4Z" />
      <path d="M9.5 14h5" />
    </>
  )),
  fish: makeIcon('fish', (c) => (
    <>
      <path d="M3 12c3-3.5 8-3.5 11.5 0-3.5 3.5-8.5 3.5-11.5 0Z" fill={c} stroke="none" />
      <path d="M14.5 12 20 8.5v7Z" fill={c} stroke="none" />
      <circle cx="7" cy="11" r="1.1" style={cutout} stroke="none" />
    </>
  )),
  car: makeIcon('car', (c) => (
    <>
      <path d="M3 16v-3.5c0-1 .5-1.7 1.5-1.9l1.5-.4 2-3.4c.4-.6 1-.8 1.7-.8H14c.7 0 1.3.3 1.7.8l1.3 2.2 2.5.5c1 .2 1.5 1 1.5 1.9V16" />
      <circle cx="7.5" cy="16" r="2" />
      <circle cx="16.5" cy="16" r="2" />
      <circle cx="7.5" cy="16" r="0.7" fill={c} stroke="none" />
      <circle cx="16.5" cy="16" r="0.7" fill={c} stroke="none" />
      <path d="M10 6.8 11.5 9.5M14 6.8 13 9.5" />
    </>
  )),

  // ---- activity kinds ----
  home: makeIcon('home', () => (
    <>
      <path d="M4 11 12 4l8 7" />
      <path d="M6 10v10h12V10" />
      <path d="M10.5 20v-4.5h3V20" />
      <path d="M13.5 6l-1.5 3.5 2 3-1.5 3" />
    </>
  )),
  gym: makeIcon('dumbbell', (c) => (
    <>
      <rect x="3.5" y="8" width="2.5" height="8" rx="1" fill={c} stroke="none" />
      <rect x="7" y="6.5" width="2.5" height="11" rx="1" fill={c} stroke="none" />
      <path d="M9.5 12h5" />
      <rect x="14.5" y="6.5" width="2.5" height="11" rx="1" fill={c} stroke="none" />
      <rect x="18" y="8" width="2.5" height="8" rx="1" fill={c} stroke="none" />
    </>
  )),
  kettlebell: makeIcon('kettlebell', (c) => (
    <>
      <path d="M8 11C8 6.5 10 5 12 5s4 1.5 4 6" />
      <circle cx="12" cy="15" r="5.5" fill={c} stroke="none" />
    </>
  )),
  pistol: makeIcon('pistol', (c) => (
    <>
      <path
        d="M3 6.5h13a1.5 1.5 0 0 1 1.5 1.5v2.5h-2l-.5 1.5H8l-1 6.5a1.5 1.5 0 0 1-1.5 1.3H4.5L5.5 14 3 13.5Z"
        fill={c}
        stroke="none"
      />
      <path d="M18 7.5h2.5M13.5 12.5 13 15" />
    </>
  )),
  crown: makeIcon('crown', (c) => (
    <>
      <path d="M3.5 8 7.5 12 12 5.5 16.5 12 20.5 8 19 19H5Z" fill={c} stroke="none" />
      <circle cx="8.5" cy="15.5" r="1" style={cutout} stroke="none" />
      <circle cx="15.5" cy="15.5" r="1" style={cutout} stroke="none" />
    </>
  )),

  // ---- shops ----
  store: makeIcon('store', (c) => (
    <>
      <path d="M4 9 5.5 5h13L20 9Z" fill={c} stroke="none" />
      <path d="M6 11v8h12v-8" />
      <path d="M10.5 19v-4.5h3V19" />
    </>
  )),
  scissors: makeIcon('scissors', () => (
    <>
      <circle cx="6" cy="17.5" r="2.3" />
      <circle cx="18" cy="17.5" r="2.3" />
      <path d="M8 15.5 19 5.5M16 15.5 5 5.5" />
    </>
  )),
  shirt: makeIcon('shirt', (c) => (
    <>
      <path
        d="M9 4 5 6 3 10l3 1.5L7 10v10h10V10l1 1.5L21 10l-2-4-4-2c-1 1.5-5 1.5-6 0Z"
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
      <rect x="3" y="16.8" width="18" height="1.6" style={cutout} stroke="none" />
    </>
  )),
  pawn: makeIcon('pawn', (c) => (
    <>
      <path d="M5 4h14" />
      <path d="M8.5 4v2.5M15.5 4v2.5M12 4v3" />
      <circle cx="8.5" cy="9.5" r="2.4" fill={c} stroke="none" />
      <circle cx="15.5" cy="9.5" r="2.4" fill={c} stroke="none" />
      <circle cx="12" cy="16" r="2.4" fill={c} stroke="none" />
    </>
  )),
  cart: makeIcon('cart', (c) => (
    <>
      <path d="M3.5 5H6l1.5 9h11L20 7H8" />
      <path d="M9.5 8.5v5M13 8.5v5M16.5 8.5v5" />
      <circle cx="9.5" cy="18.5" r="1.6" fill={c} stroke="none" />
      <circle cx="16.5" cy="18.5" r="1.6" fill={c} stroke="none" />
    </>
  )),
  arcade: makeIcon('arcade', (c) => (
    <>
      <path d="M5 15h14l1.5 4.5a1 1 0 0 1-1 1.5h-15a1 1 0 0 1-1-1.5Z" fill={c} stroke="none" />
      <path d="M12 15V7" />
      <circle cx="12" cy="5" r="2.5" fill={c} stroke="none" />
      <circle cx="8.5" cy="17.5" r="1" style={cutout} stroke="none" />
      <circle cx="15.5" cy="17.5" r="1" style={cutout} stroke="none" />
    </>
  )),
  bank: makeIcon('bank', (c) => (
    <>
      <path d="M4 9.5 12 4l8 5.5Z" fill={c} stroke="none" />
      <path d="M7 12v5M12 12v5M17 12v5" />
      <path d="M4 19.5h16M5.5 17h13" />
    </>
  )),
  fuel: makeIcon('fuel', (c) => (
    <>
      <rect x="5" y="6" width="9" height="14" rx="1.5" />
      <rect x="7.5" y="9" width="4" height="3" fill={c} stroke="none" />
      <path d="M14 8c4 0 4 4 4 6v5" />
      <path d="M17.5 17h3" />
    </>
  )),
  food: makeIcon('cloche', (c) => (
    <>
      <path d="M4 17a8 7 0 0 1 16 0Z" fill={c} stroke="none" />
      <path d="M12 10V8.5" />
      <circle cx="12" cy="7.5" r="1.2" fill={c} stroke="none" />
      <path d="M2.5 19.5h19" />
    </>
  )),
  pizza: makeIcon('pizza', (c) => (
    <>
      <path d="M12 20 5 6a1.5 1.5 0 0 1 2.2-1.3L12 8l4.8-3.3A1.5 1.5 0 0 1 19 6Z" fill={c} stroke="none" />
      <circle cx="11" cy="11.5" r="1.1" style={cutout} stroke="none" />
      <circle cx="13.8" cy="14.5" r="1.1" style={cutout} stroke="none" />
    </>
  )),
  bar: makeIcon('bar', (c) => (
    <>
      <path d="M5 5h14l-7 7Z" fill={c} stroke="none" />
      <path d="M12 12v7M8.5 19.5h7" />
      <circle cx="14" cy="7" r="1" style={cutout} stroke="none" />
    </>
  )),
  wine: makeIcon('wine', (c) => (
    <>
      <path d="M8 4h8v4a4 4 0 0 1-8 0Z" fill={c} stroke="none" />
      <path d="M12 12v7M8.5 19.5h7" />
    </>
  )),
  tv: makeIcon('tv', (c) => (
    <>
      <rect x="3" y="5" width="18" height="12" rx="2" />
      <path d="M12 17v3M8.5 20.5h7" />
      <path d="M10.5 9.5v3l3-1.5Z" fill={c} stroke="none" />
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
      <rect x="5" y="4" width="14" height="16" rx="1.5" />
      <path d="M9 4v16" />
      <path d="M12.5 8.5h3.5M12.5 12h3.5" />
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
      <circle cx="12" cy="5" r="2.2" />
      <path d="M12 7.2V19M8 10.5h8" />
      <path d="M5 14c0 4 3 6 7 6s7-2 7-6" />
    </>
  )),
  bed: makeIcon('bed', (c) => (
    <>
      <path d="M3 17V7M3 13h18v4" />
      <rect x="5" y="9.5" width="4.5" height="3.5" rx="1" fill={c} stroke="none" />
    </>
  )),
  bike: makeIcon('bike', () => (
    <>
      <circle cx="6" cy="16.5" r="3.5" />
      <circle cx="18" cy="16.5" r="3.5" />
      <path d="M6 16.5 9.5 10h5L18 16.5M9.5 10 8 7.5h3M8.5 7.5h3" />
    </>
  )),
  building: makeIcon('building', (c) => (
    <>
      <rect x="5" y="4" width="14" height="16" />
      <path d="M9 20v-4h6v4" />
      <rect x="8" y="7.5" width="2" height="2" fill={c} stroke="none" />
      <rect x="14" y="7.5" width="2" height="2" fill={c} stroke="none" />
      <rect x="8" y="11.5" width="2" height="2" fill={c} stroke="none" />
      <rect x="14" y="11.5" width="2" height="2" fill={c} stroke="none" />
    </>
  )),
  bus: makeIcon('bus', (c) => (
    <>
      <rect x="4" y="4" width="16" height="13" rx="2" />
      <path d="M4 9.5h16" />
      <circle cx="8" cy="18.5" r="1.8" fill={c} stroke="none" />
      <circle cx="16" cy="18.5" r="1.8" fill={c} stroke="none" />
    </>
  )),
  cinema: makeIcon('cinema', (c) => (
    <>
      <rect x="4" y="8" width="16" height="10" rx="1" />
      <path d="M4 8l1-3.5h15L20 8" />
      <path d="M8.5 4.8 7.5 8M12.5 4.8 11.5 8M16.5 4.8 15.5 8" />
      <path d="M10.5 11.5v3l3-1.5Z" fill={c} stroke="none" />
    </>
  )),
  cross: makeIcon('cross', (c) => (
    <>
      <path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6Z" fill={c} stroke="none" />
    </>
  )),
  dollarsign: makeIcon('dollarsign', () => (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v10M15 9.5c0-1.5-1.3-2.5-3-2.5-1.8 0-3 1-3 2.5 0 3.5 6 1.5 6 5 0 1.5-1.3 2.5-3 2.5-1.8 0-3-1-3-2.5" />
    </>
  )),
  banknote: makeIcon('banknote', () => (
    <>
      <rect x="3" y="7" width="18" height="10" rx="1.5" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  )),
  nightclub: makeIcon('nightclub', (c) => (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="3" />
      <circle cx="12" cy="12" r="0.9" fill={c} stroke="none" />
    </>
  )),
  door: makeIcon('door', (c) => (
    <>
      <rect x="6" y="3.5" width="12" height="17" rx="1" />
      <path d="M9 3.5v17" />
      <circle cx="15.5" cy="12" r="1" fill={c} stroke="none" />
    </>
  )),
  factory: makeIcon('factory', () => (
    <>
      <path d="M4 20V9h5v4h3V6h4v14Z" />
      <path d="M15.5 6V4h2.5v2" />
    </>
  )),
  ferris: makeIcon('ferris', (c) => (
    <>
      <circle cx="12" cy="11" r="7.5" />
      <path d="M12 3.5v15M4.5 11h15M6.7 5.7l10.6 10.6M17.3 5.7 6.7 16.3" />
      <path d="M7 21l5-2.5L17 21" />
      <circle cx="12" cy="3.5" r="1.1" fill={c} stroke="none" />
      <circle cx="4.5" cy="11" r="1.1" fill={c} stroke="none" />
      <circle cx="19.5" cy="11" r="1.1" fill={c} stroke="none" />
      <circle cx="12" cy="18.5" r="1.1" fill={c} stroke="none" />
    </>
  )),
  flag: makeIcon('flag', (c) => (
    <>
      <path d="M6 21V3.5" />
      <path d="M6 4h13l-3 3.5 3 3.5H6Z" fill={c} stroke="none" />
    </>
  )),
  hardhat: makeIcon('hardhat', (c) => (
    <>
      <path d="M6 14a6 6 0 0 1 12 0Z" fill={c} stroke="none" />
      <path d="M12 8V5.5" />
      <rect x="2.5" y="14" width="19" height="2.6" rx="1.3" fill={c} stroke="none" />
      <path d="M5 19.5h14" />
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
      <path d="m12 3 9 5-9 5-9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 16 9 5 9-5" />
    </>
  )),
  lock: makeIcon('lock', (c) => (
    <>
      <rect x="6" y="11" width="12" height="9" rx="2" />
      <path d="M9 11V8a3 3 0 0 1 6 0v11" />
      <circle cx="12" cy="15.5" r="1.1" fill={c} stroke="none" />
    </>
  )),
  map: makeIcon('map', () => (
    <>
      <path d="M9 4 3 6.5V19l6-2.5L15 19l6-2.5V4l-6 2.5Z" />
      <path d="M9 4v12.5M15 6.5V19" />
    </>
  )),
  music: makeIcon('music', () => (
    <>
      <circle cx="7" cy="17.5" r="2.5" />
      <path d="M9.5 17.5V5" />
      <path d="M9.5 5c2.5 1 4.5 2.5 5.5 4.5" />
    </>
  )),
  navigation: makeIcon('navigation', (c) => (
    <>
      <path d="m12 3 7 16-7-3.5L5 19Z" fill={c} stroke="none" />
    </>
  )),
  palmtree: makeIcon('palmtree', (c) => (
    <>
      <path d="M11 21c0-5 .5-9 1.5-12.5" />
      <path d="M12.5 8.5C10 5.5 7 4.5 4.5 5M12.5 8.5c2.5-3 5.5-4 8-3.5M12.5 8.5C9 8 6 9 4.5 11M12.5 8.5c3.5-.5 6.5.5 8 2.5M12.5 8.5C12 5.5 12 4 12 3" />
      <circle cx="10.8" cy="10" r="1.1" fill={c} stroke="none" />
      <circle cx="14" cy="9.5" r="1.1" fill={c} stroke="none" />
    </>
  )),
  pin: makeIcon('pin', (c) => (
    <>
      <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11Z" />
      <circle cx="12" cy="10" r="2" fill={c} stroke="none" />
    </>
  )),
  plane: makeIcon('plane', (c) => (
    <>
      <path d="M12 3l2 6 6 2v2l-6-.5L13.5 19 12 20.5 10.5 19 10 12.5 4 13v-2l6-2Z" fill={c} stroke="none" />
    </>
  )),
  question: makeIcon('question', (c) => (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.6.8-1.1 1.3-1.1 2.3" />
      <circle cx="12" cy="17" r="1.1" fill={c} stroke="none" />
    </>
  )),
  search: makeIcon('search', () => (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  )),
  shield: makeIcon('shield', () => (
    <>
      <path d="M12 3l7 2.5V11c0 5-3 8.5-7 10-4-1.5-7-5-7-10V5.5Z" />
      <path d="m8.8 11.8 2.4 2.4 4.3-4.7" />
    </>
  )),
  shopping: makeIcon('shopping', () => (
    <>
      <path d="M5 8h14l-1.2 11a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8Z" />
      <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
    </>
  )),
  sparkles: makeIcon('sparkles', (c) => (
    <>
      <path d="M12 4l1.8 4.7L18.5 10l-4.7 1.8L12 16.5l-1.8-4.7L5.5 10l4.7-1.3Z" fill={c} stroke="none" />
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
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" fill={c} stroke="none" />
    </>
  )),
  train: makeIcon('train', (c) => (
    <>
      <rect x="6" y="3.5" width="12" height="13" rx="2.5" />
      <path d="M6 9.5h12M6 13.5h12" />
      <circle cx="9" cy="11.5" r="0.9" fill={c} stroke="none" />
      <circle cx="15" cy="11.5" r="0.9" fill={c} stroke="none" />
      <path d="M8.5 20.5 9.5 17M15.5 20.5 14.5 17" />
    </>
  )),
  tree: makeIcon('tree', (c) => (
    <>
      <path d="M12 3l5 7h-2.5L18.5 15h-13L9.5 10H7Z" fill={c} stroke="none" />
      <path d="M12 15v5" />
    </>
  )),
  trophy: makeIcon('trophy', (c) => (
    <>
      <path d="M8 4h8v5a4 4 0 0 1-8 0Z" fill={c} stroke="none" />
      <path d="M8 5.5H5.5a2.5 2.5 0 0 0 2.5 4M16 5.5h2.5a2.5 2.5 0 0 1-2.5 4" />
      <path d="M12 13v4M9.5 17h5M8.5 19.5h7" />
    </>
  )),
  users: makeIcon('users', () => (
    <>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 19.5a5.5 5.5 0 0 1 11 0" />
      <circle cx="16.5" cy="9.5" r="2.5" />
      <path d="M15 14.5a4.5 4.5 0 0 1 5.5 5" />
    </>
  )),
  brush: makeIcon('brush', (c) => (
    <>
      <path d="M3 21c0-4 2-7 5-8l3 3c-1 3-4 5-8 5Z" fill={c} stroke="none" />
      <path d="M13 11 20 4" />
      <path d="M15.5 13.5 18 11" />
    </>
  )),
  key: makeIcon('key', () => (
    <>
      <circle cx="8" cy="8" r="4" />
      <path d="m11 11 8 8M16.5 16.5l2-2M19 19l1.5-1.5" />
    </>
  )),
  zap: makeIcon('zap', (c) => (
    <>
      <path d="M13 3 6 13.5h5L10 21l8-10.5h-5Z" fill={c} stroke="none" />
    </>
  )),
} as const;

export type VicewireIconKey = keyof typeof VicewireIcons;
