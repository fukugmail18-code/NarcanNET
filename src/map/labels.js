// Which place names show at a zoom, without overlapping. Pure.

const TOWN_RANK = 20;

/** Natural Earth cities plus Census towns as one list, biggest first, without a town that repeats a city. */
export function mergePlaces(cities, towns) {
  const same = (c, [name, lon, lat]) => c.name === name && Math.abs(c.lon - lon) < 0.15 && Math.abs(c.lat - lat) < 0.15;
  const extra = towns.filter(town => !cities.some(c => same(c, town)))
    .map(([name, lon, lat]) => ({ name, lon, lat, rank: TOWN_RANK }));
  return [...cities, ...extra];
}

/** The largest rank shown at zoom k. */
export const rankShown = k => (k >= 24 ? TOWN_RANK : k >= 16 ? 10 : k >= 8 ? 8 : k >= 3 ? 5 : 2);

const sizeFor = (place) => (place.name === 'Philadelphia' ? 16 : place.rank <= 1 ? 15 : place.rank <= 4 ? 13 : place.rank <= 8 ? 12 : 11);
const GAP = 6;

// Where a label can go around its dot, in order of preference.
function boxes(x, y, width, size) {
  const half = size * 0.6;
  return [
    { align: 'left', tx: x + GAP, ty: y, box: [x + GAP, y - half, x + GAP + width, y + half] },
    { align: 'right', tx: x - GAP, ty: y, box: [x - GAP - width, y - half, x - GAP, y + half] },
    { align: 'center', tx: x, ty: y - GAP - half, box: [x - width / 2, y - GAP - 2 * half, x + width / 2, y - GAP] },
    { align: 'center', tx: x, ty: y + GAP + half, box: [x - width / 2, y + GAP, x + width / 2, y + GAP + 2 * half] },
  ];
}
// Town names keep a little air around them, so a zoomed-in map still reads.
const hits = (a, b, air) => a[0] < b[2] + air && b[0] < a[2] + air && a[1] < b[3] + air && b[1] < a[3] + air;

/**
 * Labels for zoom t = { k, x, y } in view { width, height }: Philadelphia first, then by rank, each placed
 * where it overlaps nothing already placed. project(lon, lat) gives the base position at k = 1.
 */
export function visibleLabels(places, t, view, project) {
  const most = rankShown(t.k), placed = [];
  const order = [...places.filter(p => p.name === 'Philadelphia' && p.rank <= 2), ...places.filter(p => !(p.name === 'Philadelphia' && p.rank <= 2))];
  for (const place of order) {
    if (place.rank > most) continue;
    const [bx, by] = project(place.lon, place.lat);
    const x = bx * t.k + t.x, y = by * t.k + t.y;
    if (x < 0 || y < 0 || x > view.width || y > view.height) continue;
    const size = sizeFor(place), width = place.name.length * size * 0.56;
    const spot = boxes(x, y, width, size).find(({ box }) =>
      box[0] >= 0 && box[1] >= 0 && box[2] <= view.width && box[3] <= view.height && !placed.some(p => hits(p.box, box, place.rank >= TOWN_RANK ? 5 : 0)));
    if (spot) placed.push({ name: place.name, x, y, size, rank: place.rank, ...spot });
  }
  return placed;
}
