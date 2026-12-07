// Builds the map data the site ships, from public-domain sources downloaded into vendor-src/map/:
//   Natural Earth (naturalearthdata.com) 50m land, 50m admin-1 lines, 10m populated places (simple),
//   US Census 2024 Gazetteer places. See src/map/data/SOURCES.md for the addresses.
// Run: npm run map:data
import { readFileSync, writeFileSync } from 'node:fs';

const RAW = 'vendor-src/map/', OUT = 'src/map/data/';
const BOUNDS = [[-170, -56], [-30, 72]];
const STEP = 0.6, TOLERANCE = 0.05;
const [[WEST, SOUTH], [EAST, NORTH]] = BOUNDS;

const geojson = name => JSON.parse(readFileSync(`${RAW}${name}.geojson`, 'utf8'));
const r3 = n => Math.round(n * 1000) / 1000;
const r1 = n => Math.round(n * 10) / 10;

function bbox(points) {
  let w = Infinity, s = Infinity, e = -Infinity, n = -Infinity;
  for (const [x, y] of points) { w = Math.min(w, x); e = Math.max(e, x); s = Math.min(s, y); n = Math.max(n, y); }
  return [w, s, e, n];
}
const overlapsMap = ([w, s, e, n]) => e >= WEST && w <= EAST && n >= SOUTH && s <= NORTH;

/** Douglas-Peucker in degrees. */
function simplify(points, tolerance) {
  if (points.length < 3) return points;
  const keep = new Uint8Array(points.length);
  keep[0] = keep[points.length - 1] = 1;
  const stack = [[0, points.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, ay] = points[a], [bx, by] = points[b];
    const dx = bx - ax, dy = by - ay, length = Math.hypot(dx, dy) || 1;
    let far = 0, at = -1;
    for (let i = a + 1; i < b; i++) {
      const d = length === 1 && dx === 0 && dy === 0
        ? Math.hypot(points[i][0] - ax, points[i][1] - ay)
        : Math.abs(dy * points[i][0] - dx * points[i][1] + bx * ay - by * ax) / length;
      if (d > far) { far = d; at = i; }
    }
    if (far > tolerance) { keep[at] = 1; stack.push([a, at], [at, b]); }
  }
  return points.filter((_, i) => keep[i]);
}
const roundLine = line => line.map(([x, y]) => [r3(x), r3(y)]);

/** Even-odd ray cast over all the rings of one polygon. */
function inside(x, y, rings) {
  let hit = false;
  for (const ring of rings) {
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i], [xj, yj] = ring[j];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
    }
  }
  return hit;
}

// Land: polygons that reach the map, with their boxes for a quick first test.
const polygons = [];
for (const { geometry } of geojson('ne_50m_land').features) {
  const list = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
  for (const rings of list) {
    const box = bbox(rings[0]);
    if (overlapsMap(box)) polygons.push({ rings, box });
  }
}

const dots = [];
for (let y = SOUTH + STEP / 2; y < NORTH; y += STEP) {
  for (let x = WEST + STEP / 2; x < EAST; x += STEP) {
    if (polygons.some(({ rings, box: [w, s, e, n] }) => x >= w && x <= e && y >= s && y <= n && inside(x, y, rings))) {
      dots.push(r1(x), r1(y));
    }
  }
}

const coast = polygons.flatMap(({ rings }) => rings)
  .map(ring => simplify(ring, TOLERANCE)).filter(ring => ring.length >= 4).map(roundLine);

const states = geojson('ne_50m_admin_1_states_provinces_lines').features
  .filter(f => ['USA', 'CAN', 'MEX'].includes(f.properties.ADM0_A3))
  .flatMap(({ geometry }) => geometry.type === 'LineString' ? [geometry.coordinates] : geometry.coordinates)
  .map(line => simplify(line, TOLERANCE)).filter(line => line.length >= 2).map(roundLine);

const cities = geojson('ne_10m_populated_places_simple').features
  .map(({ properties: p }) => ({ name: p.name, lon: r3(p.longitude), lat: r3(p.latitude), rank: p.scalerank }))
  .filter(c => c.lon >= WEST && c.lon <= EAST && c.lat >= SOUTH && c.lat <= NORTH)
  .sort((a, b) => a.rank - b.rank);

writeFileSync(`${OUT}americas.json`, JSON.stringify({
  projection: { type: 'mercator', center: [-80, 10], bounds: BOUNDS }, dots, coast, states, cities,
}));

// US towns for deep zoom, largest by land area first: incorporated places only (LSAD 25 city, 43 town, 21 borough, 47 village).
const KINDS = { 25: ' city', 43: ' town', 21: ' borough', 47: ' village' };
const rows = readFileSync(`${RAW}2024_Gaz_place_national.txt`, 'utf8').trim().split(/\r?\n/).slice(1);
const places = [];
for (const row of rows) {
  const cells = row.split('\t').map(c => c.trim());
  const suffix = KINDS[cells[4]];
  if (!suffix) continue;
  const name = cells[3].endsWith(suffix) ? cells[3].slice(0, -suffix.length) : cells[3];
  places.push({ entry: [name, r3(+cells[11]), r3(+cells[10])], land: +cells[6] });
}
// Biggest first: the Gazetteer has no population, so land area decides which towns get a label first.
places.sort((a, b) => b.land - a.land);
writeFileSync(`${OUT}places-us.json`, JSON.stringify(places.map(p => p.entry)));

// The whole world for ANON's first look: a land mask, one bit per half-degree cell, and hub cities to link.
const WORLD = [[-180, -58], [180, 84]], CELL = 0.5;
const worldPolygons = geojson('ne_50m_land').features.flatMap(({ geometry }) =>
  (geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates).map(rings => ({ rings, box: bbox(rings[0]) })));
const columns = (WORLD[1][0] - WORLD[0][0]) / CELL, rowsCount = (WORLD[1][1] - WORLD[0][1]) / CELL;
const bits = new Uint8Array(Math.ceil((columns * rowsCount) / 8));
for (let row = 0; row < rowsCount; row++) {
  const y = WORLD[1][1] - (row + 0.5) * CELL;
  for (let col = 0; col < columns; col++) {
    const x = WORLD[0][0] + (col + 0.5) * CELL;
    if (worldPolygons.some(({ rings, box: [w, s, e, n] }) => x >= w && x <= e && y >= s && y <= n && inside(x, y, rings))) {
      const i = row * columns + col;
      bits[i >> 3] |= 1 << (i & 7);
    }
  }
}
const hubs = geojson('ne_10m_populated_places_simple').features
  .filter(({ properties: p }) => p.scalerank <= 3 && p.latitude >= WORLD[0][1] && p.latitude <= WORLD[1][1])
  .map(({ properties: p }) => [Math.round(p.longitude * 100) / 100, Math.round(p.latitude * 100) / 100]);
writeFileSync(`${OUT}world.json`, JSON.stringify({
  mask: { width: columns, height: rowsCount, bounds: WORLD, bits: Buffer.from(bits).toString('base64') }, hubs,
}));
console.log(`world mask ${columns}x${rowsCount}, hubs ${hubs.length}`);

console.log(`dots ${dots.length / 2}, coast rings ${coast.length}, state lines ${states.length}, cities ${cities.length}, US places ${places.length}`);
