import { burstPlan, cursorAt, EMBERS, FIRE, ROOMS, roomAt, splashAt } from '../../src/fluid/splash.js';

test('the fluid shows only from impact until Chapter 1 has come through', () => {
  expect(splashAt(0.149).opacity).toBe(0);
  expect(splashAt(0.16).opacity).toBe(1);
  expect(splashAt(0.16).running).toBe(true);
  expect(splashAt(0.20).veil).toBe(1);
  expect(splashAt(0.249).opacity).toBe(1);
  // After the splash the fire stays as embers behind the whole story, and keeps moving.
  expect(splashAt(0.27).opacity).toBeCloseTo(EMBERS, 9);
  expect(splashAt(0.95).opacity).toBeCloseTo(ROOMS[5].smoke, 9);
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

test('the smoke gets blacker room by room, and blends as the page turns', () => {
  const soot = [0.33, 0.5, 0.66, 0.82].map(p => roomAt(p).soot);
  expect(soot[0] < soot[1] && soot[1] < soot[2] && soot[2] < soot[3]).toBe(true);
  expect(roomAt(0.82).soot).toBeGreaterThan(0.8);
  expect(roomAt(0.40).soot).toBeGreaterThan(ROOMS[1].soot);
  expect(roomAt(0.40).soot).toBeLessThan(ROOMS[2].soot);
});

test('the invisible cursors reach every corner of the room and keep moving', () => {
  const view = { width: 1000, height: 800 };
  const seen = Array.from({ length: 600 }, (_, n) => cursorAt(n / 2, view, n % 3));
  expect(Math.min(...seen.map(c => c.x))).toBeLessThan(100);
  expect(Math.max(...seen.map(c => c.x))).toBeGreaterThan(900);
  expect(Math.min(...seen.map(c => c.y))).toBeLessThan(100);
  expect(Math.max(...seen.map(c => c.y))).toBeGreaterThan(700);
  expect(seen.every(c => c.x >= 0 && c.x <= 1000 && c.y >= 0 && c.y <= 800)).toBe(true);
  expect(cursorAt(3, view, 0)).toEqual(cursorAt(3, view, 0));
});
