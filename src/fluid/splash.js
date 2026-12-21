// When the fire burst shows, and what it fires. Both are pure: scroll position alone decides
// when the burst is seen; only the fluid's own swirling runs on a clock.
import { span } from '../timeline.js';

/** Fire colours as linear RGB 0..1. No green: green never exceeds red. */
export const FIRE = {
  orange: [1, 0.31, 0],             // #FF4F00
  rust: [0.835, 0.278, 0.082],      // #D54715
  ember: [0.541, 0.102, 0.031],     // #8A1A08
  white: [1, 0.957, 0.878],         // #FFF4E0, white-hot
};

export const IMPACT = 0.15;
const FIRST_SOOT = 0.55; // black smoke round the bright fire on the first page

/**
 * How each room of the story is filled with fire and smoke, by chapter: `smoke` is how strongly the fire layer
 * shows, `soot` how much of it has turned to black smoke. It gets darker as the story goes on:
 * the dentist's room glows, fentanyl's is more orange and more black, the runner's is really black.
 */
export const ROOMS = {
  1: { smoke: 0.66, soot: 0.46 },
  2: { smoke: 0.68, soot: 0.5 },
  3: { smoke: 0.8, soot: 0.62 },
  4: { smoke: 0.86, soot: 0.97 },
  5: { smoke: 0.45, soot: 0.3 },
};
const CHAPTER_STARTS = [0.25, 0.42, 0.58, 0.75, 0.90];

/** The room's fire and smoke at scroll position p, blending into the next room as the page turns. */
export function roomAt(p) {
  const i = Math.max(0, CHAPTER_STARTS.findLastIndex(start => p >= start));
  const here = ROOMS[i + 1], next = ROOMS[Math.min(5, i + 2)];
  const t = i < 4 ? span(p, CHAPTER_STARTS[i + 1] - 0.04, CHAPTER_STARTS[i + 1]) : 0;
  return { smoke: here.smoke + (next.smoke - here.smoke) * t, soot: here.soot + (next.soot - here.soot) * t };
}

/** Kept for the splash's own tests: how strongly the fire shows in the first room. */
export const EMBERS = ROOMS[1].smoke;

/** Opacity of the fluid layer, opacity of the dark backdrop behind the dye, black smoke, and whether it should move. */
export function splashAt(p) {
  // Fully shown until the gel's flood has opened onto Chapter 1 at 0.25, so the flood itself is never seen.
  // Then it settles into each room's own fire and smoke; the backdrop lifts so the story shows through.
  const out = span(p, 0.25, 0.27), room = roomAt(p);
  const opacity = p < IMPACT ? 0 : 1 - (1 - room.smoke) * out;
  return { opacity, veil: span(p, 0.17, 0.20) * (1 - out), soot: FIRST_SOOT + (room.soot - FIRST_SOOT) * out, running: p >= IMPACT };
}

/**
 * The invisible cursors that keep stirring the fire, so it fills the whole room without the reader moving the mouse.
 * Each one loops the room on its own slow path. Position and movement are in page pixels, like a real pointer's.
 */
export const CURSORS = 3;
export function cursorAt(seconds, { width, height }, i) {
  const a = 0.31 + 0.07 * i, b = 0.47 + 0.05 * i, pa = i * 2.1, pb = i * 1.3 + 0.7;
  const x = width * (0.5 + 0.45 * Math.sin(a * seconds + pa));
  const y = height * (0.5 + 0.42 * Math.sin(b * seconds + pb));
  // Movement over one frame at 60 a second, from the path's slope.
  const dx = (width * 0.45 * a * Math.cos(a * seconds + pa)) / 60;
  const dy = (height * 0.42 * b * Math.cos(b * seconds + pb)) / 60;
  return { x, y, dx: dx * 2.4, dy: dy * 2.4 };
}

// A fixed sequence of numbers in 0..1, so the burst is the same every time.
const jitter = i => {
  const v = Math.sin((i + 1) * 12.9898) * 43758.5453;
  return v - Math.floor(v);
};

/**
 * The splats that make the explosion, in page pixels (y down).
 * dx, dy are velocities for the simulation; radius is where the splat falls to 1/e.
 */
export function burstPlan({ x, y }, view, count) {
  const short = Math.min(view.width, view.height);
  const rim = [FIRE.orange, FIRE.rust, FIRE.ember];
  return Array.from({ length: count }, (_, i) => {
    const centre = i < 3;
    // Centre splats point almost straight up; the rest fan out from left to right.
    const t = centre ? 0.4 + 0.1 * i : (i - 3 + 0.5) / (count - 3);
    const angle = Math.PI * (1.08 + 0.84 * t) + (jitter(i) - 0.5) * 0.18;
    const reach = short * (centre ? 0.02 : 0.05 + 0.08 * jitter(i + 20));
    const speed = centre ? 500 + 300 * jitter(i + 40) : 1600 + 1600 * jitter(i + 40);
    return {
      x: x + Math.cos(angle) * reach,
      y: y + Math.sin(angle) * reach,
      dx: Math.cos(angle) * speed,
      dy: Math.min(-60, Math.sin(angle) * speed),
      radius: short * (centre ? 0.06 : 0.07 + 0.06 * jitter(i + 60)),
      color: centre ? FIRE.white : rim[(i - 3) % rim.length],
      // The white-hot core glows; it must not bleach the fire around it.
      strength: centre ? 0.45 : 1,
    };
  });
}
