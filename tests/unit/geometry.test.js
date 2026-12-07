import { gelAt, iconFit, logoFit } from '../../src/gel/geometry.js';

const view = { width: 1440, height: 900 };
const f = logoFit(view);

test('starts exactly on the logo', () => {
  const g = gelAt(0, view);
  expect(g.disc).toEqual({ x: f.x + 280 * f.scale, y: f.y + 280 * f.scale, r: 150 * f.scale });
  expect(g.drop.y).toBeCloseTo(f.y + 308 * f.scale);
  expect(g.drop.rx).toBeCloseTo(78 * f.scale);
  expect(g.dropShape).toBe(1);
});

test('the icon takes center stage once the wordmark has gone', () => {
  expect(iconFit(0, view)).toEqual(f);
  const { disc } = gelAt(0.05, view);
  expect(disc.x).toBeCloseTo(720);
  expect(disc.r).toBeGreaterThan(gelAt(0, view).disc.r * 1.3);
});

test('splash beads are strung to the puddle first, then break free', () => {
  const strand = p => gelAt(p, view).beads.map(b => Math.hypot(b.x - b.tx, b.y - b.ty) / (b.r + 1));
  expect(Math.max(...strand(0.157))).toBeGreaterThan(2);
  expect(Math.max(...strand(0.199))).toBeLessThan(1);
});

test('rests on the rim, necks, snaps and lands', () => {
  const rest = gelAt(0.10, view);
  expect(rest.drop.y + rest.drop.ry).toBeCloseTo(rest.disc.y + rest.disc.r);
  expect(gelAt(0.125, view).neck.r).toBeGreaterThan(0);
  expect(gelAt(0.136, view).neck).toBeNull();
  const land = gelAt(0.15, view);
  expect(land.drop.y + land.drop.ry).toBeCloseTo(view.height);
});

test('the drop keeps its volume while it stretches and only ever moves down', () => {
  const r2 = gelAt(0.05, view).drop.rx ** 2;
  let last = 0;
  for (let p = 0.05; p <= 0.15; p += 0.001) {
    const { drop } = gelAt(p, view);
    expect(drop.rx * drop.ry / r2).toBeCloseTo(1);
    expect(drop.y).toBeGreaterThanOrEqual(last - 1e-9);
    last = drop.y;
  }
});

test('splatter repeats exactly and the flood fills every corner', () => {
  expect(gelAt(0.18, view).beads).toHaveLength(24);
  expect(gelAt(0.18, view).beads).toEqual(gelAt(0.18, view).beads);
  expect(gelAt(0.18, view, 10).beads).toHaveLength(10);
  const { flood } = gelAt(0.25, view);
  for (const [x, y] of [[0, 0], [1440, 0], [0, 900], [1440, 900]])
    expect(Math.hypot(x - flood.x, y - flood.y)).toBeLessThan(flood.r);
});

test.each([[320, 640], [768, 1024], [844, 390], [1920, 1080]])('the logo icon fits at %i by %i', (width, height) => {
  const { disc } = gelAt(0, { width, height });
  expect(disc.x - disc.r).toBeGreaterThanOrEqual(0);
  expect(disc.x + disc.r).toBeLessThanOrEqual(width);
  expect(disc.y - disc.r).toBeGreaterThanOrEqual(0);
  expect(disc.y + disc.r).toBeLessThanOrEqual(height);
});

test('the ending gathers the orange world back into the logo disc', () => {
  const start = gelAt(0.90, view).disc, end = gelAt(1, view).disc;
  for (const [x, y] of [[0, 0], [1440, 0], [0, 900], [1440, 900]])
    expect(Math.hypot(x - start.x, y - start.y)).toBeLessThan(start.r);
  expect(end.r).toBeCloseTo(logoFit(view, 1).scale * 150);
});
