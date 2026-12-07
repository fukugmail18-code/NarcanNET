import americas from '../../src/map/data/americas.json';
import places from '../../src/map/data/places-us.json';
import { SITES, SPREAD, spreadAt } from '../../src/map/spread.js';

test('the spread starts in Philadelphia and covers 44 cities', () => {
  expect(SPREAD[0]).toBe('Philadelphia');
  expect(SPREAD).toHaveLength(44);
  expect(SPREAD.slice(1, 4)).toEqual(['Camden', 'Wilmington', 'Trenton']);
  expect(SPREAD.at(-1)).toBe('Houston');
});

test('every city sits on a same-named place in the map data, in the right state', () => {
  const known = [...americas.cities.map(c => [c.name, c.lon, c.lat]), ...places, ['Washington', -77.011, 38.901]];
  for (const name of SPREAD) {
    const [lon, lat] = SITES[name].at;
    const match = known.some(([n, x, y]) => (n === name || n.startsWith(`${name}-`) || n.startsWith(`${name}/`)) && Math.abs(x - lon) < 0.3 && Math.abs(y - lat) < 0.3);
    expect(match, name).toBe(true);
  }
});

test('nothing is lit at the start, only Philadelphia just after', () => {
  expect(spreadAt(0).nodes.every(n => n.on === 0)).toBe(true);
  expect(spreadAt(0).links.every(l => l.drawn === 0)).toBe(true);
  const early = spreadAt(0.03);
  expect(early.nodes.filter(n => n.on > 0).map(n => n.name)).toEqual(['Philadelphia']);
  expect(early.nodes[0].on).toBe(1);
});

test('everything is lit at the end', () => {
  const end = spreadAt(1);
  expect(end.nodes).toHaveLength(SPREAD.length);
  expect(end.nodes.every(n => n.on === 1)).toBe(true);
  expect(end.links.every(l => l.drawn === 1)).toBe(true);
});

test('each city links back to the network; East Coast cities link twice', () => {
  const { links } = spreadAt(1);
  for (const name of SPREAD.slice(1)) {
    const mine = links.filter(l => l.to === name);
    expect(mine.length, name).toBe(SITES[name].region === 'east' && name !== 'Camden' ? 2 : 1);
    for (const l of mine) expect(SPREAD.indexOf(l.from)).toBeLessThan(SPREAD.indexOf(name));
  }
});

test('a link draws before its city lights, and the same scroll gives the same picture', () => {
  const half = spreadAt(0.5);
  for (const l of half.links) {
    const node = half.nodes.find(n => n.name === l.to);
    if (node.on > 0) expect(l.drawn).toBe(1);
  }
  expect(spreadAt(0.5)).toEqual(half);
});
