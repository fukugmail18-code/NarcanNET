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

/** How strongly the burnt-out fire still shows behind the rest of the story. */
export const EMBERS = 0.3;

/** Opacity of the fluid layer, opacity of the dark backdrop behind the dye, and whether it should move. */
export function splashAt(p) {
  // Fully shown until the gel's flood has opened onto Chapter 1 at 0.25, so the flood itself is never seen.
  // Then it settles to embers that stay behind every chapter; the backdrop lifts so the story shows through.
  const out = span(p, 0.25, 0.27);
  const opacity = p < IMPACT ? 0 : 1 - (1 - EMBERS) * out;
  return { opacity, veil: span(p, 0.17, 0.20) * (1 - out), running: p >= IMPACT };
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
