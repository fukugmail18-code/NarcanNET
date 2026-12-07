import { distanceField } from '../../src/gel/distance.js';

test('measures signed distance to a filled circle', () => {
  const n = 64, alpha = new Uint8ClampedArray(n * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++)
    if (Math.hypot(x - 32, y - 32) <= 10) alpha[y * n + x] = 255;
  const d = distanceField(alpha, n, n);
  expect(Math.abs(d[32 * n + 32] + 10)).toBeLessThanOrEqual(1);
  expect(Math.abs(d[32 * n + 52] - 10)).toBeLessThanOrEqual(1);
});
