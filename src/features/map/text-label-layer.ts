// Canvas text labels (v0.33.2) — the "names written on the map"
// layer.
//
// A <canvas> glued into Leaflet's overlayPane, drawn in layer-point
// coordinates so it pans with the map for free. No per-label DOM
// nodes, no per-frame work: the draw runs with the markers on
// moveend/zoomend/resize, and the canvas sits BELOW the markerPane,
// so a pin always draws over a label near it (a label never covers
// a pin anyway — the keep-outs in label-placement.ts forbid it).
//
// Style: 500 12px Inter, dark fill + an ivory halo (the Google
// Maps approach) — it reads on dark sea and light land alike.
// The labels are tappable: a tap inside a label's box opens the
// place's sheet, via a hit test that re-projects the place's
// latlng at tap time, so a label tapped after a pan still selects
// the right place.
//
// The caller (MapView) owns the inputs: the text candidates
// (isTextLabelPlace), the rendered pins' keep-out boxes, and the
// fade alpha (textLabelAlpha). This module owns the canvas, the
// font, the draw and the hit test — nothing else.

import L from 'leaflet';
import {
  placeCanvasTextLabels,
  TEXT_LABEL_MAX_PER_DRAW,
  type CanvasTextLabelCandidate,
  type GeoLabelRect,
} from './label-placement';

export interface TextLabelDrawCandidate {
  /** Place id — the tap handler selects it. */
  id: string;
  text: string;
  /** Game latlng of the place — the hit test re-projects it at tap
   *  time, so a label tapped after a pan still selects the right
   *  place even though the draw-time container points are stale. */
  latLng: L.LatLngExpression;
  /** Container point of the place at draw time (its honest anchor). */
  point: { x: number; y: number };
}

export interface TextLabelDrawInput {
  labels: readonly TextLabelDrawCandidate[];
  /** Rendered gameplay pin keep-outs in container points (48px
   *  boxes, 72px for a ringed pin). */
  pinKeepOuts: readonly GeoLabelRect[];
  zoom: number;
  /** 0..1, from textLabelAlpha — the draw is skipped at 0. */
  alpha: number;
  viewport: { width: number; height: number };
}

export interface TextLabelDiagnostics {
  candidates: number;
  placed: number;
  suppressed: number;
  zoom: number;
  alpha: number;
  /** Placed labels: centres in container points at draw time,
   *  plus the rect size, so a probe can test label-vs-pin and
   *  label-vs-label overlap exactly. */
  labels: { id: string; text: string; x: number; y: number; w: number; h: number }[];
}

const LABEL_FONT = '500 12px Inter, system-ui, sans-serif';
const LABEL_FILL = '#20242a';
const LABEL_HALO = 'rgba(250,247,240,0.9)';
const LABEL_HALO_WIDTH = 3.5;
/** A label's tap target is its text box grown by this many px —
 *  16px of text is a thin target for a thumb. */
const LABEL_HIT_PAD_PX = 8;

export interface TextLabelLayer {
  draw(input: TextLabelDrawInput): void;
  clear(): void;
  destroy(): void;
  getDiagnostics(): TextLabelDiagnostics;
}

export function createTextLabelLayer(
  map: L.Map,
  options: {
    onSelect: (placeId: string) => void;
    isEditorActive: () => boolean;
  },
): TextLabelLayer {
  const canvas = L.DomUtil.create(
    'canvas',
    'atlas-text-label-canvas',
  ) as HTMLCanvasElement;
  map.getPane('overlayPane')?.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // What the hit test needs, per label: the place's latlng (to
  // re-project at tap time), the anchor's offset from the place's
  // point (the nudge the placement chose), and the label's half
  // size. The draw-time container rect is NOT stored — it is stale
  // after any pan; the tap rebuilds it from the live projection.
  let placed: {
    id: string;
    latLng: L.LatLngExpression;
    anchorDelta: { x: number; y: number };
    halfWidth: number;
    halfHeight: number;
  }[] = [];
  let diagnostics: TextLabelDiagnostics = {
    candidates: 0,
    placed: 0,
    suppressed: 0,
    zoom: 0,
    alpha: 0,
    labels: [],
  };

  const publishDiagnostics = () => {
    (
      window as unknown as { __vicewireTextLabels?: TextLabelDiagnostics }
    ).__vicewireTextLabels = diagnostics;
  };

  const resize = () => {
    const size = map.getSize();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.round(size.x * dpr));
    canvas.height = Math.max(1, Math.round(size.y * dpr));
    canvas.style.width = `${size.x}px`;
    canvas.style.height = `${size.y}px`;
  };

  const draw = (input: TextLabelDrawInput) => {
    resize();
    // The canvas sits at the layer-point origin; every draw offset
    // is measured from it.
    const origin = map.containerPointToLayerPoint([0, 0]);
    L.DomUtil.setPosition(canvas, origin);
    const size = map.getSize();
    placed = [];
    diagnostics = {
      candidates: input.labels.length,
      placed: 0,
      suppressed: 0,
      zoom: input.zoom,
      alpha: input.alpha,
      labels: [],
    };
    if (!ctx) {
      publishDiagnostics();
      return;
    }
    if (input.alpha <= 0 || input.labels.length === 0) {
      ctx.clearRect(0, 0, size.x, size.y);
      publishDiagnostics();
      return;
    }
    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = LABEL_FONT;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const candidates: CanvasTextLabelCandidate[] = input.labels.map((label) => ({
      id: label.id,
      text: label.text,
      point: label.point,
      width: ctx.measureText(label.text).width,
    }));
    const { placed: placedMap, suppressed } = placeCanvasTextLabels(
      candidates,
      input.pinKeepOuts,
      input.viewport,
      TEXT_LABEL_MAX_PER_DRAW,
    );
    diagnostics.suppressed = suppressed;
    ctx.globalAlpha = input.alpha;
    ctx.lineJoin = 'round';
    ctx.lineWidth = LABEL_HALO_WIDTH;
    ctx.strokeStyle = LABEL_HALO;
    ctx.fillStyle = LABEL_FILL;
    for (const label of input.labels) {
      const placement = placedMap.get(label.id);
      if (!placement) continue;
      const layerAnchor = map.containerPointToLayerPoint([
        placement.anchor.x,
        placement.anchor.y,
      ]);
      const cx = layerAnchor.x - origin.x;
      const cy = layerAnchor.y - origin.y;
      ctx.strokeText(label.text, cx, cy);
      ctx.fillText(label.text, cx, cy);
      placed.push({
        id: label.id,
        latLng: label.latLng,
        anchorDelta: {
          x: placement.anchor.x - label.point.x,
          y: placement.anchor.y - label.point.y,
        },
        halfWidth: (placement.rect.right - placement.rect.left) / 2,
        halfHeight: (placement.rect.bottom - placement.rect.top) / 2,
      });
      diagnostics.labels.push({
        id: label.id,
        text: label.text,
        x: placement.anchor.x,
        y: placement.anchor.y,
        w: placement.rect.right - placement.rect.left,
        h: placement.rect.bottom - placement.rect.top,
      });
    }
    ctx.globalAlpha = 1;
    diagnostics.placed = placed.length;
    publishDiagnostics();
  };

  const clear = () => {
    const size = map.getSize();
    ctx?.clearRect(0, 0, size.x, size.y);
    placed = [];
    diagnostics = {
      candidates: 0,
      placed: 0,
      suppressed: 0,
      zoom: 0,
      alpha: 0,
      labels: [],
    };
    publishDiagnostics();
  };

  const onMapClick = (event: L.LeafletMouseEvent) => {
    if (options.isEditorActive()) return;
    if (placed.length === 0) return;
    // The tap rebuilds each label's box from its place's LIVE
    // projection, so a label tapped after a pan (or mid-zoom)
    // still tests against where the label actually is.
    const tap = event.containerPoint;
    // Last drawn wins a tie — it is visually on top.
    for (let i = placed.length - 1; i >= 0; i--) {
      const record = placed[i]!;
      const placePoint = map.latLngToContainerPoint(record.latLng);
      const cx = placePoint.x + record.anchorDelta.x;
      const cy = placePoint.y + record.anchorDelta.y;
      if (
        tap.x >= cx - record.halfWidth - LABEL_HIT_PAD_PX &&
        tap.x <= cx + record.halfWidth + LABEL_HIT_PAD_PX &&
        tap.y >= cy - record.halfHeight - LABEL_HIT_PAD_PX &&
        tap.y <= cy + record.halfHeight + LABEL_HIT_PAD_PX
      ) {
        options.onSelect(record.id);
        return;
      }
    }
  };

  const onResize = () => {
    // The size is re-set (and the canvas cleared) here; the next
    // draw — scheduled by MapView on the same resize event —
    // repaints.
    resize();
  };

  map.on('click', onMapClick);
  map.on('resize', onResize);
  resize();
  L.DomUtil.setPosition(canvas, map.containerPointToLayerPoint([0, 0]));
  publishDiagnostics();

  return {
    draw,
    clear,
    getDiagnostics: () => diagnostics,
    destroy: () => {
      map.off('click', onMapClick);
      map.off('resize', onResize);
      canvas.remove();
    },
  };
}
