import { sceneAt, wobble } from '../../src/timeline.js';

test('chapters start where the design says', () => {
  expect([0, 0.2499, 0.25, 0.42, 0.58, 0.75, 0.90, 1].map(p => sceneAt(p).chapter))
    .toEqual([0, 0, 1, 2, 3, 4, 5, 5]);
});

test('opening beats run in order', () => {
  expect(sceneAt(0)).toMatchObject({ wordmark: 1, sink: 0, squeeze: 0, fall: 0, impact: 0, flood: 0 });
  expect(sceneAt(0.05)).toMatchObject({ wordmark: 0, sink: 0 });
  expect(sceneAt(0.10)).toMatchObject({ sink: 1, squeeze: 0 });
  expect(sceneAt(0.135)).toMatchObject({ squeeze: 1, fall: 0 });
  expect(sceneAt(0.15)).toMatchObject({ fall: 1, impact: 0 });
  expect(sceneAt(0.20)).toMatchObject({ impact: 1, flood: 0 });
  expect(sceneAt(0.25).flood).toBe(1);
});

test('the picture darkens as the story goes on, and the pulse recovers at the end', () => {
  const d = [0.25, 0.42, 0.58, 0.75].map(p => sceneAt(p).distortion);
  expect(d[0] < d[1] && d[1] < d[2] && d[2] < d[3]).toBe(true);
  expect(d[0]).toBe(0);
  expect(sceneAt(0.3).pulse.strength).toBeGreaterThan(0.6);
  expect(sceneAt(0.75).pulse.strength).toBeLessThan(0.3);
  expect(sceneAt(1)).toMatchObject({ reform: 1, pulse: { strength: 1, irregular: 0 } });
});

test('each chapter carries its silhouette into the next over its last 0.04', () => {
  expect(sceneAt(0.37).morph).toBe(0);
  expect(sceneAt(0.40).morph).toBeCloseTo(0.5);
  expect(sceneAt(0.42).morph).toBe(0);
  expect(sceneAt(0.88).morph).toBeCloseTo(0.5);
});

test('history does not matter, and bad input is clamped', () => {
  const a = sceneAt(0.47); sceneAt(0.9); sceneAt(0.1);
  expect(sceneAt(0.47)).toEqual(a);
  expect(sceneAt(-1)).toEqual(sceneAt(0));
  expect(sceneAt(2)).toEqual(sceneAt(1));
});

test('wobble starts and ends still, and moves in between', () => {
  expect(wobble(0)).toBe(0);
  expect(Math.abs(wobble(1))).toBe(0);
  expect(wobble(2)).toBe(0);
  expect(wobble(0.08)).toBeGreaterThan(0.4);
});
