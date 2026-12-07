import { existsSync, readFileSync, statSync } from 'node:fs';

const AMERICAS = 'src/map/data/americas.json', PLACES = 'src/map/data/places-us.json';
const load = path => JSON.parse(readFileSync(path, 'utf8'));
const near = (a, b) => Math.abs(a[0] - b[0]) <= 0.2 && Math.abs(a[1] - b[1]) <= 0.2;

test('the data files exist and stay small', () => {
  expect(existsSync(AMERICAS) && existsSync(PLACES)).toBe(true);
  expect(statSync(AMERICAS).size).toBeLessThan(1.5 * 1024 * 1024);
  expect(statSync(PLACES).size).toBeLessThan(1.2 * 1024 * 1024);
});

test('Philadelphia is a city on the map', () => {
  const { cities } = load(AMERICAS);
  expect(cities.some(c => c.name === 'Philadelphia' && near([c.lon, c.lat], [-75.16, 39.95]))).toBe(true);
});

test('the land is a grid of dots inside the map', () => {
  const { dots, projection } = load(AMERICAS);
  const [[west, south], [east, north]] = projection.bounds;
  expect(dots.length % 2).toBe(0);
  expect(dots.length / 2).toBeGreaterThan(8000);
  expect(dots.length / 2).toBeLessThan(40000);
  for (let i = 0; i < dots.length; i += 2) {
    expect(dots[i] >= west && dots[i] <= east && dots[i + 1] >= south && dots[i + 1] <= north).toBe(true);
  }
});

test('the coast and state lines are there', () => {
  const { coast, states } = load(AMERICAS);
  expect(coast.length).toBeGreaterThan(50);
  expect(states.length).toBeGreaterThan(50);
});

test('towns are there for deep zoom, Camden NJ among them', () => {
  const places = load(PLACES);
  expect(places.some(([name, lon, lat]) => name === 'Camden' && near([lon, lat], [-75.11, 39.94]))).toBe(true);
});
