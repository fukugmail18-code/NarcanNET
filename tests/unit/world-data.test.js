import { readFileSync, statSync } from 'node:fs';
import { isLand, readMask } from '../../src/map/mask.js';

const WORLD = 'src/map/data/world.json';
const world = JSON.parse(readFileSync(WORLD, 'utf8'));
const mask = readMask(world.mask);

test('the world mask is small and covers the whole world', () => {
  expect(statSync(WORLD).size).toBeLessThan(200 * 1024);
  expect(world.mask.width).toBe(720);
  expect(world.mask.bounds).toEqual([[-180, -58], [180, 84]]);
});

test('land is land and sea is sea', () => {
  for (const [lon, lat] of [[-75.16, 39.95], [2.35, 48.86], [-47.9, -15.8], [116.4, 39.9], [151.2, -33.87]]) expect(isLand(mask, lon, lat), `${lon},${lat}`).toBe(true);
  for (const [lon, lat] of [[-40, 30], [-140, 0], [80, -30], [160, 10]]) expect(isLand(mask, lon, lat), `${lon},${lat}`).toBe(false);
});

test('there are hubs to link, all on the map', () => {
  expect(world.hubs.length).toBeGreaterThan(100);
  for (const [lon, lat] of world.hubs) expect(lon >= -180 && lon <= 180 && lat >= -58 && lat <= 84).toBe(true);
});
