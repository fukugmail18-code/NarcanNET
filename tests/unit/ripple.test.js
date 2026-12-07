import { createRipple } from '../../src/gel/ripple.js';

test('a poke dents the gel', () => {
  const r = createRipple();
  r.poke(10, 20, 1);
  r.step(0.02);
  expect(r.dents()).toHaveLength(1);
  expect(r.dents()[0]).toMatchObject({ x: 10, y: 20 });
  expect(r.dents()[0].amount).toBeGreaterThan(0.5);
});

test('the dent is completely gone after 1.6 seconds', () => {
  const r = createRipple();
  r.poke(0, 0, 1);
  for (let i = 0; i < 100; i++) r.step(0.016);
  expect(r.dents()).toEqual([]);
});

test('a ninth poke replaces the oldest', () => {
  const r = createRipple();
  for (let i = 0; i < 9; i++) r.poke(i, 0, 1);
  expect(r.dents().map(d => d.x)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
});
