// The whole story as a pure function of scroll progress. Nothing here may read
// a clock or remember an earlier call: that is what makes rewinding exact.

const STARTS = [0.25, 0.42, 0.58, 0.75, 0.90];
const MORPH = 0.04;

const clamp01 = n => Math.min(1, Math.max(0, n));

export const span = (p, start, end) => clamp01((p - start) / (end - start));

/** A fading jelly wave over x = 0..1, at rest on both ends. */
export const wobble = x =>
  x <= 0 || x >= 1 ? 0 : Math.exp(-5 * x) * Math.sin(6 * Math.PI * x) * (1 - x);

/** Straight lines between [position, value] points. */
function track(p, points) {
  if (p <= points[0][0]) return points[0][1];
  for (let i = 1; i < points.length; i++) {
    const [x1, y1] = points[i];
    if (p <= x1) {
      const [x0, y0] = points[i - 1];
      return y0 + (y1 - y0) * span(p, x0, x1);
    }
  }
  return points.at(-1)[1];
}

export function sceneAt(progress) {
  const p = clamp01(progress);
  const chapter = STARTS.filter(start => p >= start).length;
  const next = STARTS[chapter];
  return {
    wordmark: 1 - span(p, 0.008, 0.03),
    sink: span(p, 0.05, 0.10),
    squeeze: span(p, 0.10, 0.135),
    fall: span(p, 0.135, 0.15),
    impact: span(p, 0.15, 0.20),
    flood: span(p, 0.20, 0.25),
    chapter,
    morph: chapter >= 1 && chapter <= 4 ? span(p, next - MORPH, next) : 0,
    distortion: track(p, [[0.20, 0.4], [0.25, 0], [0.42, 0.3], [0.58, 0.65], [0.75, 0.75], [0.90, 0]]),
    pulse: {
      strength: track(p, [[0.15, 1], [0.25, 0.85], [0.42, 0.55], [0.58, 0.3], [0.75, 0.2], [0.90, 0.6], [0.96, 1]]),
      irregular: track(p, [[0.15, 0], [0.25, 0], [0.42, 0.4], [0.58, 0.8], [0.75, 1], [0.90, 0]]),
    },
    reform: span(p, 0.90, 0.96),
  };
}
