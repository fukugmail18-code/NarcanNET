import { describe, expect, it } from 'vitest';
import { burstPlan } from '../../src/fluid/splash.js';
import { dropAt, SQUEEZE, LAND, END, fallPoint, mapFirePlan } from '../../src/map/anon-drop.js';

describe('dropAt', () => {
  it('starts with the drop at rest in the badge and no fire', () => {
    expect(dropAt(0)).toMatchObject({ squeeze: 0, fall: 0, falling: false, landed: false, fire: 0, done: false });
  });
  it('squeezes the drop out before it lets go', () => {
    expect(dropAt(SQUEEZE / 2).squeeze).toBeGreaterThan(0);
    expect(dropAt(SQUEEZE / 2).falling).toBe(false);
    expect(dropAt(SQUEEZE + 0.01).falling).toBe(true);
  });
  it('falls faster and faster, like something dropped', () => {
    const middle = (SQUEEZE + LAND) / 2;
    expect(dropAt(middle).fall).toBeLessThan(0.5);
    expect(dropAt(LAND - 0.001).fall).toBeLessThan(1);
    expect(dropAt(LAND).fall).toBe(1);
  });
  it('lands, bursts into fire, and burns out by the end', () => {
    const landed = dropAt(LAND + 0.01);
    expect(landed).toMatchObject({ landed: true, falling: false });
    expect(landed.fire).toBe(1);
    expect(dropAt(END - 1).fire).toBeGreaterThan(0);
    expect(dropAt(END - 1).fire).toBeLessThan(1);
    expect(dropAt(END)).toMatchObject({ fire: 0, done: true });
  });
  it('refills the badge after the drop has gone', () => {
    expect(dropAt(LAND).refill).toBeLessThan(1);
    expect(dropAt(END).refill).toBe(1);
  });
});

describe('fallPoint', () => {
  it('runs from the start to the landing along a gentle arc', () => {
    expect(fallPoint([10, 20], [110, 420], 0)).toEqual([10, 20]);
    expect(fallPoint([10, 20], [110, 420], 1)).toEqual([110, 420]);
    // Most of the sideways drift happens early, so it drops onto the spot rather than sliding into it.
    const [x] = fallPoint([10, 20], [110, 420], 0.5);
    expect(x).toBeGreaterThan(60);
  });
});

describe('mapFirePlan', () => {
  const view = { width: 1330, height: 580 };
  const plan = mapFirePlan({ x: 380, y: 200 }, view);
  it('is a fire on one spot, not an explosion across the whole map', () => {
    const story = burstPlan({ x: 380, y: 200 }, view, 8);
    const fastest = p => Math.max(...p.map(s => Math.hypot(s.dx, s.dy)));
    expect(fastest(plan)).toBeLessThan(fastest(story) * 0.35);
    for (const s of plan) expect(Math.hypot(s.x - 380, s.y - 200)).toBeLessThan(view.height * 0.08);
  });
  it('burns upward', () => {
    for (const s of plan) expect(s.dy).toBeLessThan(0);
  });
});
