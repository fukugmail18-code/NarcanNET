import { describe, expect, it } from 'vitest';
import { edgePoint, fireSpot, flame, fireScale } from '../../src/map/anon-flames.js';

const size = { width: 1000, height: 500 };

describe('edgePoint', () => {
  it('walks once round the frame, inset from its edges', () => {
    expect(edgePoint(0, size, 20)).toEqual([20, 20]);
    expect(edgePoint(0.5, size, 20)).toEqual([980, 480]);
    // A quarter of the way round a 960 x 460 loop (perimeter 2840) is 710 px along the top.
    expect(edgePoint(0.25, size, 20)).toEqual([730, 20]);
  });
  it('wraps past the end', () => {
    expect(edgePoint(1.25, size, 20)).toEqual(edgePoint(0.25, size, 20));
  });
});

describe('fireSpot', () => {
  it('always lands near the edges, never in the middle of the map', () => {
    let seed = 1;
    const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < 400; i++) {
      const [x, y] = fireSpot(size, random);
      const fromEdge = Math.min(x, y, size.width - x, size.height - y);
      expect(fromEdge).toBeGreaterThanOrEqual(0);
      expect(fromEdge).toBeLessThan(size.height * 0.2);
    }
  });
});

describe('flame', () => {
  it('rises from its spot', () => {
    const f = flame([300, 200], 30, 1, () => 0.5);
    expect(f.dy).toBeLessThan(0);
    expect(Math.hypot(f.x - 300, f.y - 200)).toBeLessThan(30);
  });
});

describe('fireScale', () => {
  it('lights fewer, smaller fires on a phone than on a big screen', () => {
    const big = fireScale({ width: 1440, height: 900 }), phone = fireScale({ width: 390, height: 844 });
    expect(big).toEqual({ fires: 6, size: 34 });
    expect(phone.fires).toBeLessThanOrEqual(2);
    expect(phone.size).toBeLessThan(20);
    expect(fireScale({ width: 320, height: 568 })).toEqual({ fires: 2, size: 16 });
  });
});
