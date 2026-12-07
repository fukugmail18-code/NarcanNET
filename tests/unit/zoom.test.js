import { clampView, panBy, zoomBy } from '../../src/map/zoom.js';

const view = { width: 600, height: 400, rect: [-100, -50, 700, 450] };
const covers = (t, v) => {
  const [x0, y0, x1, y1] = v.rect;
  return x0 * t.k + t.x <= 0.001 && x1 * t.k + t.x >= v.width - 0.001 && y0 * t.k + t.y <= 0.001 && y1 * t.k + t.y >= v.height - 0.001;
};

test('zoom stays between 1 and 64', () => {
  expect(zoomBy({ k: 1, x: 0, y: 0 }, 0.5, [300, 200], view).k).toBe(1);
  expect(zoomBy({ k: 2, x: 0, y: 0 }, 100, [300, 200], view).k).toBe(64);
});

test('the point under the cursor stays put', () => {
  const t = { k: 2, x: -400, y: -250 }, at = [310, 180];
  const next = zoomBy(t, 1.5, at, view);
  const before = [(at[0] - t.x) / t.k, (at[1] - t.y) / t.k];
  expect(before[0] * next.k + next.x).toBeCloseTo(at[0], 6);
  expect(before[1] * next.k + next.y).toBeCloseTo(at[1], 6);
});

test('the map always covers the frame', () => {
  const tries = [{ k: 1, x: 500, y: 500 }, { k: 3, x: -5000, y: 40 }, { k: 64, x: 1e6, y: -1e6 }, { k: 0.2, x: 0, y: 0 }];
  for (const t of tries) expect(covers(clampView(t, view), view)).toBe(true);
  expect(covers(panBy({ k: 4, x: -900, y: -600 }, 5000, -5000, view), view)).toBe(true);
  const small = { width: 300, height: 200, rect: view.rect };
  expect(covers(clampView({ k: 8, x: -2000, y: -1500 }, small), small)).toBe(true);
});
