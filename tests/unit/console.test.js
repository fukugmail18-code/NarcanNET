import { describe, expect, it } from 'vitest';
import {
  FALLBACK_REPLY, HOME, ROUTE, along, buildTarget, cityPlan, formatEta, legs, milesLeft, nextReady, pleth, plethPoints, replyTo, riseAt, vitalState,
} from '../../src/console/logic.js';

describe('the city', () => {
  const { homes, blocks, streets } = cityPlan({ across: 3, down: 2 });
  it('puts six buildings on every block, with a street all round', () => {
    expect(blocks).toHaveLength(6);
    expect(homes).toHaveLength(36);
    expect(streets).toHaveLength(4 + 3);
  });
  it('packs neighbours almost wall to wall', () => {
    const [a, b] = homes;
    expect(b.x - a.x - HOME.width).toBeCloseTo(HOME.gap);
    expect(HOME.gap).toBeLessThan(0.05 * HOME.width);
  });
  it('is the same city on every visit', () => expect(cityPlan({ across: 3, down: 2 }).homes).toEqual(homes));
  it('starts as bare ground, goes up from the middle, and ends all one height', () => {
    const all = cityPlan().homes;
    expect(all.every(h => riseAt(h, 0) === 0)).toBe(true);
    expect(riseAt({ x: 0, z: 0 }, 0.4)).toBeGreaterThan(riseAt({ x: 18, z: 0 }, 0.4));
    expect(all.every(h => riseAt(h, 1) === 1)).toBe(true);
  });
  it('follows the scroll: nothing as it enters, all of it once in view', () => {
    expect(buildTarget(900, 600, 900)).toBe(0);
    expect(buildTarget(660, 600, 900)).toBeCloseTo(0.5);
    expect(buildTarget(150, 600, 900)).toBe(1);
  });
});

describe('the oxygen wave', () => {
  it('peaks early in each pulse and repeats', () => {
    expect(pleth(0.18)).toBeGreaterThan(pleth(0.5));
    expect(pleth(0.5)).toBeGreaterThan(pleth(0.85));
    expect(pleth(1.18)).toBeCloseTo(pleth(0.18));
  });
  it('stays inside the canvas', () => {
    for (const [x, y] of plethPoints({ width: 200, height: 60, seconds: 3.3 })) {
      expect(x).toBeLessThanOrEqual(200);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(y).toBeLessThanOrEqual(60);
    }
  });
});

describe('vital signs', () => {
  it('flags a slow heart and low oxygen', () => {
    expect(vitalState('bpm', 42)).toBe('Low');
    expect(vitalState('bpm', 72)).toBe('Normal');
    expect(vitalState('bpm', 130)).toBe('High');
    expect(vitalState('spo2', 84)).toBe('Hypoxemia');
    expect(vitalState('spo2', 92)).toBe('Low');
    expect(vitalState('spo2', 97)).toBe('Normal');
    expect(vitalState('spo2', NaN)).toBe('No reading');
  });
});

describe('READY2RESPOND', () => {
  it('goes alert, hold, confirmed', () => {
    let s = 'idle';
    for (const e of ['alert', 'press', 'held']) s = nextReady(s, e);
    expect(s).toBe('verified');
  });
  it('lets go too soon goes back to alerted', () => expect(nextReady('scanning', 'release')).toBe('alerted'));
  it('offers a way in without a thumbprint', () => expect(nextReady('alerted', 'fallback')).toBe('verified'));
  it('ignores a thumb before any alert', () => expect(nextReady('idle', 'press')).toBe('idle'));
  it('starts over from anywhere', () => expect(nextReady('verified', 'reset')).toBe('idle'));
});

describe('the route', () => {
  it('starts and ends where the map says', () => {
    expect(along(ROUTE.points, 0).at).toEqual(ROUTE.points[0]);
    expect(along(ROUTE.points, 1).at).toEqual(ROUTE.points.at(-1));
    expect(along(ROUTE.points, 1).step).toBe(ROUTE.steps.length - 1);
  });
  it('has one turn per leg', () => expect(legs(ROUTE.points)).toHaveLength(ROUTE.steps.length));
  it('turns the car to face the way it drives', () => expect(along(ROUTE.points, 0.01).angle).toBe(0));
  it('counts miles down', () => {
    expect(milesLeft(ROUTE.steps, 0, 0)).toBeCloseTo(0.9);
    expect(milesLeft(ROUTE.steps, 2, 1)).toBeCloseTo(0);
  });
  it('words the ETA', () => {
    expect(formatEta(240, 0.9)).toBe('4 min · 0.9 mi');
    expect(formatEta(30, 0.1)).toBe('Under 1 min · 0.1 mi');
    expect(formatEta(0, 0)).toBe('Arrived');
  });
});

describe('demo replies', () => {
  it('always says to call 911 first for Narcan', () => expect(replyTo('how do I give the narcan')).toMatch(/^Call 911 first/));
  it('admits it is a demo for anything else', () => expect(replyTo('what is the weather')).toBe(FALLBACK_REPLY));
});

describe('the Street View drive', async () => {
  const { CORNERS, headingTo, turnBetween } = await import('../../src/console/street.js');
  it('heads east along Tasker, north up 9th, then east along Wharton', () => {
    const legs = CORNERS.slice(1).map((c, i) => headingTo(CORNERS[i], c));
    expect(turnBetween(legs[0], 90)).toBeLessThan(25);
    expect(turnBetween(legs[1], 0)).toBeLessThan(25);
    expect(turnBetween(legs[2], 90)).toBeLessThan(25);
  });
  it('measures turns the short way round', () => {
    expect(turnBetween(350, 10)).toBe(20);
    expect(turnBetween(90, 270)).toBe(180);
  });
});
