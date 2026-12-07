import { burstPlan, EMBERS, FIRE, splashAt } from '../../src/fluid/splash.js';

test('the fluid shows only from impact until Chapter 1 has come through', () => {
  expect(splashAt(0.149).opacity).toBe(0);
  expect(splashAt(0.16).opacity).toBe(1);
  expect(splashAt(0.16).running).toBe(true);
  expect(splashAt(0.20).veil).toBe(1);
  expect(splashAt(0.249).opacity).toBe(1);
  // After the splash the fire stays as embers behind the whole story, and keeps moving.
  expect(splashAt(0.27).opacity).toBeCloseTo(EMBERS, 9);
  expect(splashAt(0.9).opacity).toBeCloseTo(EMBERS, 9);
  expect(splashAt(0.30).running).toBe(true);
  expect(splashAt(0.30).veil).toBe(0);
});

test('the veil is clear at impact and closes before the gel floods', () => {
  expect(splashAt(0.16).veil).toBe(0);
  expect(splashAt(0.185).veil).toBeGreaterThan(0);
  expect(splashAt(0.185).veil).toBeLessThan(1);
});

describe('burst plan', () => {
  const plan = () => burstPlan({ x: 500, y: 800 }, { width: 1000, height: 800 }, 14);

  test('has one splat per count and is the same every time', () => {
    expect(plan()).toHaveLength(14);
    expect(plan()).toEqual(plan());
  });

  test('uses only the fire colours, never green', () => {
    const fire = Object.values(FIRE).map(c => c.join());
    for (const s of plan()) {
      expect(fire).toContain(s.color.join());
      expect(s.color[1]).toBeLessThanOrEqual(s.color[0]);
    }
  });

  test('white-hot only at the centre: exactly 3 splats', () => {
    expect(plan().filter(s => s.color.join() === FIRE.white.join())).toHaveLength(3);
  });

  test('flies upward and sideways from the impact', () => {
    for (const s of plan()) expect(s.dy).toBeLessThan(0);
    expect(plan().some(s => s.dx < 0)).toBe(true);
    expect(plan().some(s => s.dx > 0)).toBe(true);
  });

  test('droplets are larger than the demo (5% of the height)', () => {
    for (const s of plan()) expect(s.radius).toBeGreaterThan(0.05 * 800);
    expect(Math.max(...plan().map(s => s.radius))).toBeGreaterThanOrEqual(0.1 * 800);
  });
});
