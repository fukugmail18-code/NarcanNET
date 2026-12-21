import { describe, expect, it } from 'vitest';
import { CARS, HIDDEN_BLOCK, LAP_SECONDS, carAt, cityPlan, lapAt, liftKey, people, personAt } from '../../src/console/logic.js';
import { BOXES, CITY, SMALLEST, cleanLook, dragBox, lookCss, windowColor } from '../../src/console/look.js';

describe('a saved look', () => {
  it('is the original look when nothing is saved', () => {
    expect(cleanLook(null)).toEqual({ city: CITY, boxes: {}, layout: {} });
    expect(lookCss(cleanLook({}))).toBe('');
  });
  it('drops what it does not know, so nothing odd reaches the page', () => {
    const look = cleanLook({ city: { walls: { color: 'red;}', texture: 'lava' }, lamps: { color: '#00ff00', level: 99 } }, boxes: { all: { color: 'url(x)', dot: 500 }, nope: {} } });
    expect(look.city.walls).toEqual(CITY.walls);
    expect(look.city.lamps).toEqual({ color: '#00FF00', level: 3 });
    expect(look.boxes).toEqual({ all: { material: 'mesh', color: '#1E1E1E', strength: 32, scale: 12, dot: 66 } });
  });
  it('places boxes on wide screens only, and only when every box has a place', () => {
    const r = { x: 0, y: 0, w: 0.5, h: 300 };
    expect(cleanLook({ layout: { answer: r } }).layout).toEqual({});
    const css = lookCss(cleanLook({ layout: Object.fromEntries(BOXES.map(([n]) => [n, r])) }));
    expect(css).toMatch(/^@media \(min-width: 1181px\)/);
    expect(css).toContain('.panel.answer { left: 0%; top: 0px; width: 50%; height: 300px; }');
  });
  it('makes the mesh dots bigger without moving them apart', () => {
    const css = lookCss(cleanLook({ boxes: { all: { dot: 50 } } }));
    expect(css).toContain('50%, transparent 54%');
    expect(css).toContain('background-size: 12px 12px');
  });
});

describe('dragging a box', () => {
  const box = { x: 100, y: 100, w: 300, h: 300 };
  it('moves it, inside the console', () => {
    expect(dragBox(box, 'move', 50, 30, 1000)).toEqual({ x: 150, y: 130, w: 300, h: 300 });
    expect(dragBox(box, 'move', 5000, -500, 1000)).toEqual({ x: 700, y: 0, w: 300, h: 300 });
  });
  it('resizes from any edge, down to the smallest size', () => {
    expect(dragBox(box, 'e', -60, 0, 1000).w).toBe(240);
    expect(dragBox(box, 'nw', 40, 40, 1000)).toEqual({ x: 140, y: 140, w: 260, h: 260 });
    expect(dragBox(box, 'se', -900, -900, 1000)).toMatchObject({ x: 100, y: 100, ...SMALLEST });
  });
  it('lines up with its neighbours, one gap away', () => {
    expect(dragBox(box, 'e', 80, 0, 1000, [{ x: 500, y: 0, w: 100, h: 100 }]).w).toBe(384);
  });
});

it('hides a different colour behind every window, the marked ones along the top', () => {
  const all = Array.from({ length: 36 }, (_, i) => windowColor(i % 6, Math.floor(i / 6)).color);
  expect(new Set(all).size).toBe(36);
  expect([0, 1, 2, 3, 4].map(c => windowColor(c, 0).name)).toEqual(['Red', 'Blue', 'Orange', 'Yellow', 'Green']);
});

it('raises with Windows+O or Alt+O and sinks with Windows+J or Alt+J, and nothing else', () => {
  const key = (code, held = {}) => liftKey({ code, metaKey: false, altKey: false, ctrlKey: false, shiftKey: false, ...held });
  expect(key('KeyO', { metaKey: true })).toBe('raise');
  expect(key('KeyO', { altKey: true })).toBe('raise');
  expect(key('KeyJ', { metaKey: true })).toBe('sink');
  expect(key('KeyJ', { altKey: true })).toBe('sink');
  expect([key('KeyO'), key('KeyJ', { ctrlKey: true }), key('KeyP', { altKey: true })]).toEqual([null, null, null]);
});

describe('traffic', () => {
  const plan = cityPlan(), inside = ({ x, z }, pad) => plan.blocks.some(b => Math.abs(x - b.x) < b.w / 2 + pad && Math.abs(z - b.z) < b.d / 2 + pad);
  it('drives a lap without a jump, either way round', () => {
    for (const back of [false, true]) for (let i = 0; i < 400; i++) {
      const a = lapAt({ x0: 0, x1: 10, z0: 0, z1: 6 }, 1, i / 400, back), b = lapAt({ x0: 0, x1: 10, z0: 0, z1: 6 }, 1, (i + 1) / 400, back);
      const step = Math.hypot(b.x - a.x, b.z - a.z);
      expect(step).toBeLessThan(0.08);
      // It faces the way it goes.
      expect(((b.x - a.x) * Math.cos(a.angle) + (b.z - a.z) * Math.sin(a.angle)) / step).toBeGreaterThan(0.95);
    }
  });
  it('keeps every car off the pavements and clear of the others', () => {
    for (let i = 0; i < 400; i++) {
      const at = CARS.map(c => carAt(plan, c, i / 400 * LAP_SECONDS));
      at.forEach((p, n) => {
        for (const k of [-0.6, 0, 0.6]) expect(inside({ x: p.x + Math.cos(p.angle) * k, z: p.z + Math.sin(p.angle) * k }, 0.25)).toBe(false);
        for (const q of at.slice(n + 1)) expect(Math.hypot(p.x - q.x, p.z - q.z)).toBeGreaterThan(0.8);
      });
    }
  });
  it('keeps people on the pavement, outside the walls', () => {
    for (const p of people(plan)) for (const s of [0, 13, 40]) {
      const at = personAt(p, s);
      expect(inside(at, 0.03)).toBe(false);
      expect(inside(at, 0.25)).toBe(true);
    }
  });
  it('leaves the block with the hidden controls free of beacons', () => {
    expect(plan.homes.slice(HIDDEN_BLOCK * 6, HIDDEN_BLOCK * 6 + 6).some(h => h.beacon)).toBe(false);
  });
});
