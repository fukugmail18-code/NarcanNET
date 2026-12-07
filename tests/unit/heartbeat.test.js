import { beatPoints } from '../../src/heartbeat.js';

const line = options => beatPoints({ width: 1200, height: 40, seconds: 3, strength: 1, irregular: 0, ...options });
const peak = points => Math.max(...points.map(([, y]) => Math.abs(y - 20)));
/** Positions of the tallest point of each beat. */
const spikes = points => points.filter(([, y]) => Math.abs(y - Math.min(...points.map(q => q[1]))) < 0.01).map(([x]) => x);

test('the line spans the full width', () => {
  expect(line().at(0)[0]).toBe(0);
  expect(line().at(-1)[0]).toBe(1200);
});

test('a stronger pulse is taller, and stays inside its box', () => {
  expect(peak(line())).toBeGreaterThan(peak(line({ strength: 0.3 })) * 2);
  expect(peak(line())).toBeLessThanOrEqual(20);
});

test('a steady pulse is evenly spaced, and an irregular one is not', () => {
  const gaps = xs => xs.slice(1).map((x, i) => x - xs[i]);
  const steady = gaps(spikes(line()));
  expect(steady.length).toBeGreaterThan(1);
  steady.forEach(g => expect(g).toBeCloseTo(steady[0], 5));
  const beats = line({ irregular: 1 }).filter((q, i, all) => i && i < all.length - 1 && q[1] < all[i - 1][1] && q[1] < all[i + 1][1] && q[1] < 14).map(q => q[0]);
  const uneven = gaps(beats);
  expect(Math.max(...uneven) - Math.min(...uneven)).toBeGreaterThan(10);
});
