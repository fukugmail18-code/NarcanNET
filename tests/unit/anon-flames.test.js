import { describe, expect, it } from 'vitest';
import { frameAround, rectPoint, trail } from '../../src/map/anon-flames.js';

// A 400 x 100 rectangle at (50, 20): perimeter 1000.
const rect = { x: 50, y: 20, width: 400, height: 100 };
// Points are worked out in floating point, so compare to a hundredth of a pixel.
const near = (got, [x, y]) => { expect(got[0]).toBeCloseTo(x, 2); expect(got[1]).toBeCloseTo(y, 2); };

describe('rectPoint', () => {
  it('walks once round the rectangle, clockwise from its top left corner', () => {
    near(rectPoint(0, rect), [50, 20]);
    near(rectPoint(0.2, rect), [250, 20]);
    near(rectPoint(0.45, rect), [450, 70]);
    near(rectPoint(0.5, rect), [450, 120]);
    near(rectPoint(0.95, rect), [50, 70]);
  });
  it('wraps past the end and before the start', () => {
    near(rectPoint(1.2, rect), rectPoint(0.2, rect));
    near(rectPoint(-0.8, rect), rectPoint(0.2, rect));
  });
});

describe('trail', () => {
  it('lays one unbroken line of flame between where the cursor was and where it is', () => {
    const splats = trail(0, 0.1, rect, 10);
    // 100 px along the top edge, a splat every 10 px.
    expect(splats).toHaveLength(10);
    for (const s of splats) expect(s.y).toBeCloseTo(20, 2);
    const xs = splats.map(s => s.x);
    expect(xs).toEqual([...xs].sort((a, b) => a - b));
    expect(xs.at(-1)).toBeCloseTo(150, 2);
  });
  it('pushes the flame the way the cursor is going, and a little upward', () => {
    const forward = trail(0, 0.05, rect, 10), back = trail(0.05, 0, rect, 10);
    expect(forward.every(s => s.dx > 0 && s.dy < 0)).toBe(true);
    expect(back.every(s => s.dx < 0)).toBe(true);
  });
  it('leaves nothing when the cursor has not moved', () => {
    expect(trail(0.3, 0.3, rect, 10)).toEqual([]);
  });
  it('a big jump is capped, so a fast scroll does not flood the map', () => {
    expect(trail(0, 0.9, rect, 10).length).toBeLessThanOrEqual(60);
  });
});

describe('frameAround', () => {
  const stage = { left: 0, top: 100, width: 390, height: 800 };
  it("frames the map a little outside its edges, in the stage's own pixels", () => {
    const map = { left: 40, top: 300, width: 300, height: 200 };
    expect(frameAround(map, stage, 8, 6)).toEqual({ x: 32, y: 192, width: 316, height: 216 });
  });
  it('keeps the frame on screen when the map is wider than the stage', () => {
    const map = { left: -200, top: 300, width: 800, height: 400 };
    expect(frameAround(map, stage, 8, 6)).toEqual({ x: 6, y: 192, width: 378, height: 416 });
  });
});
