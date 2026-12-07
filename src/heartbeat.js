// One heartbeat: [offset along the beat, height], taken from the logo's pulse shape.
const BEAT = [[-0.5, 0], [-0.29, 0], [-0.19, 0.64], [-0.06, -0.64], [0.06, 1], [0.16, -0.36], [0.23, 0], [0.5, 0]];
const SPACING = 300, BEAT_WIDTH = 110, SPEED = 90;

// Repeatable unevenness for beat number n, between -1 and 1.
const uneven = n => { const s = Math.sin(n * 127.1 + 3.7) * 43758.5453; return (s - Math.floor(s)) * 2 - 1; };

/** Points of the heartbeat line. Time moves the beats along; strength and steadiness come from the story. */
export function beatPoints({ width, height, seconds, strength, irregular }) {
  const middle = height / 2, travel = seconds * SPEED;
  const points = [[0, middle]];
  for (let n = Math.floor((-travel - SPACING) / SPACING); n * SPACING + travel < width + SPACING; n++) {
    const center = n * SPACING + travel + irregular * uneven(n) * (SPACING - BEAT_WIDTH) * 0.45;
    const size = strength * (1 - irregular * 0.5 * Math.abs(uneven(n + 50)));
    for (const [at, up] of BEAT) {
      const x = center + at * BEAT_WIDTH;
      if (x > 0 && x < width) points.push([x, middle - up * size * middle * 0.95]);
    }
  }
  points.push([width, middle]);
  return points;
}
