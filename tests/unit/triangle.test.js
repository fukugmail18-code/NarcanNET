import { describe, expect, test } from 'vitest';
import { bounce, STOPS, walls, weights } from '../../src/map/triangle.js';

const TRI = [[50, 0], [0, 100], [100, 100]];

describe('the triangle of globes', () => {
  test('a ball heading into a wall turns back, and says where it touched', () => {
    const ball = { x: 50, y: 95, vx: 0, vy: 100, r: 4 };
    const hits = bounce(ball, walls(TRI), 0.05);
    expect(hits).toHaveLength(1);
    expect(hits[0].wall).toBe(1); // the bottom
    expect(ball.vy).toBeLessThan(0);
    expect(hits[0].y).toBeCloseTo(100, 5);
  });
  test('a ball in the middle going nowhere near a wall hits nothing', () => {
    const ball = { x: 50, y: 66, vx: 10, vy: 0, r: 4 };
    expect(bounce(ball, walls(TRI), 0.01)).toEqual([]);
  });
  test('weights put a corner on its own corner', () => {
    expect(weights([50, 0], TRI).map(w => +w.toFixed(6))).toEqual([1, 0, 0]);
    expect(weights([100, 100], TRI).map(w => +w.toFixed(6))).toEqual([0, 0, 1]);
  });
  test('every nub goes to a part of the page', () => {
    expect(STOPS.map(([id]) => id)).toEqual(['story', 'count', 'why', 'what', 'how', 'console', 'help', 'nurse']);
  });
});
