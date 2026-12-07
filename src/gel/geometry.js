import { sceneAt, span, wobble } from '../timeline.js';

// Logo artwork, in its own 1500 x 560 space after the icon's (-20, -20) offset.
const DISC = { x: 280, y: 280, r: 150 };
const DROP = { y: 308, r: 78 };
const NARROW = 700;

const mix = (a, b, t) => a + (b - a) * t;
const smooth = t => t * t * (3 - 2 * t);

/** Where the logo sits. `ending` (0..1) lifts it to make room for the closing line. */
export function logoFit({ width, height }, ending = 0) {
  if (width < NARROW) {
    // Leave room below the icon for the stacked name, the motto and the scroll hint.
    const room = (0.62 * height - 84 - 0.213 * width) / 295;
    const scale = Math.min(0.88 * width / 360, 0.46 * height / 360, Math.max(room, 0.2)) * mix(1, 0.62, ending);
    return { scale, x: width / 2 - DISC.x * scale, y: height * mix(0.38, 0.24, ending) - DISC.y * scale };
  }
  const scale = Math.min(0.88 * width / 1500, 0.8 * height / 560) * mix(1, 0.62, ending);
  return { scale, x: width / 2 - 750 * scale, y: height * mix(0.5, 0.27, ending) - DISC.y * scale };
}

/** Where the icon sits: on the logo at first, then center stage, then on the closing logo. */
export function iconFit(p, view) {
  const { chapter } = sceneAt(p);
  if (chapter >= 4) return logoFit(view, 1);
  const from = logoFit(view), t = smooth(span(p, 0.02, 0.05));
  if (t === 0) return from;
  const scale = Math.min(0.22 * view.height, 0.3 * view.width) / DISC.r;
  const to = { scale, x: view.width / 2 - DISC.x * scale, y: view.height * 0.33 - DISC.y * scale };
  return { scale: mix(from.scale, to.scale, t), x: mix(from.x, to.x, t), y: mix(from.y, to.y, t) };
}

/** Square that holds a chapter's silhouette. */
export function figureBox({ width, height }) {
  return width < NARROW
    ? { x: width / 2, y: height * 0.65, size: Math.min(width * 1.05, height * 0.58) }
    : { x: width * 0.69, y: height * 0.5, size: Math.min(width * 0.56, height * 0.86) };
}

// Fixed sequence (mulberry32), so the splatter is the same on every visit.
const SPRAY = (() => {
  let s = 0x4e41524e;
  const next = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return Array.from({ length: 24 }, (_, i) => ({
    side: (i % 2 ? 1 : -1) * (0.12 + 0.88 * next()),
    lift: 0.45 + 0.55 * next(),
    size: 0.13 + 0.3 * next() ** 2,
  }));
})();

const cornerReach = (x, y, { width, height }) =>
  Math.hypot(Math.max(x, width - x), Math.max(y, height - y));

/** Every gel shape on screen, in CSS pixels, for one scroll position. */
export function gelAt(p, view, beadCount = 24) {
  const s = sceneAt(p);
  const fit = iconFit(p, view);
  const R = DROP.r * fit.scale;
  const disc = { x: fit.x + DISC.x * fit.scale, y: fit.y + DISC.y * fit.scale, r: DISC.r * fit.scale };
  const figure = figureBox(view);

  // From chapter 4 the disc is the whole orange world; the ending shrinks it into the logo.
  if (s.chapter >= 4) {
    const t = smooth(s.reform);
    disc.r = mix(cornerReach(disc.x, disc.y, view) * 1.15, disc.r, t);
    figure.x = mix(figure.x, disc.x, t);
    figure.y = mix(figure.y, disc.y, t);
    figure.size = mix(figure.size, 400 * fit.scale, t);
  }

  const rim = disc.y + disc.r;
  const homeY = fit.y + DROP.y * fit.scale;
  const restY = rim - R;
  const hangY = Math.min(rim + 2.1 * R, view.height - 1.3 * R);

  // Taller while it is forced through the rim and while it falls; flat after landing.
  const passing = Math.sin(Math.PI * s.squeeze);
  const falling = Math.sin(Math.PI * s.fall);
  const landing = span(p, 0.15, 0.156);
  const jelly = wobble(span(p, 0.154, 0.215));
  const tall = 1 + 0.34 * passing + 0.22 * falling;
  const ry = R * tall * mix(1, 0.36, smooth(landing)) * (1 + 1.1 * jelly);
  const rx = R * R / ry;

  let y = mix(homeY, restY, smooth(s.sink));
  if (s.squeeze > 0) y = mix(restY, hangY, s.squeeze ** 1.5);
  if (s.fall > 0) y = mix(hangY, view.height - R, s.fall ** 2);
  if (s.impact > 0) y = view.height - ry;

  const neck = s.squeeze > 0 && s.squeeze < 1
    ? { x0: disc.x, y0: rim - R * 0.4, x1: disc.x, y1: y, r: R * 0.5 * (1 - s.squeeze) ** 1.2 + 0.5 }
    : null;

  // Beads are thrown up and out, then fall back to the floor.
  const t = s.impact;
  const beads = SPRAY.slice(0, beadCount).map(b => {
    const r = R * b.size * Math.min(1, t * 8) * (1 + 0.5 * wobble(span(t, 0.1, 1)));
    const reach = Math.min(view.width * 0.48, view.height * 0.95);
    const x = disc.x + b.side * reach * (1 - (1 - t) ** 2);
    const y = view.height - r * 0.6 - view.height * 0.62 * b.lift * (1 - Math.abs(b.side) * 0.45) * 4 * t * (1 - t);
    // (tx, ty) is the end of the strand trailing back to the puddle.
    const cling = (1 - smooth(span(t, 0.08, 0.5))) * 0.92;
    return { x, y, r, tx: mix(x, disc.x + b.side * rx * 0.8, cling), ty: mix(y, view.height, cling) };
  });

  const reach = cornerReach(disc.x, view.height, view) * 1.2;
  return {
    disc,
    drop: { x: disc.x, y, rx, ry },
    dropShape: 1 - smooth(span(p, 0.085, 0.112)),
    // Orange film stretched over the emerging drop. Negative once it has torn.
    skin: mix(0.16, -1.1, smooth(span(s.squeeze, 0.25, 0.8))) * R,
    pinch: { y: rim, amount: 0.5 * passing },
    rim: wobble(span(p, 0.135, 0.175)),
    neck,
    beads,
    flood: { x: disc.x, y: view.height, r: reach * s.flood ** 1.4, hole: reach * 0.92 * span(s.flood, 0.3, 1) ** 1.6 },
    figure,
    blend: R * mix(0.35, 0.6, landing),
  };
}
