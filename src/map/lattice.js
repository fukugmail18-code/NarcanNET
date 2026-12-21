// The ANON-NET lattice: which cities join which. Every city joins its natural neighbours (a Delaunay
// triangulation), so the lines make triangles and hexagons, and the bigger triangles each hold a star.

const MAX_EDGE = 10.5, STAR_EDGE = 3.2; // in degrees
const squash = ([lo, la]) => [lo * Math.cos(38 * Math.PI / 180), la];

/** `places` is { name: [lon, lat] }; `onLand(lon, lat)` keeps lines off the water. Returns edges [a, b] and stars [a, b, c], as names. */
export function latticeOf(places, onLand = () => true) {
  const names = Object.keys(places), p = names.map(n => squash(places[n])), count = names.length;
  const far = (i, j) => Math.hypot(p[i][0] - p[j][0], p[i][1] - p[j][1]);
  const edges = [], stars = [], seen = new Set();
  // Mostly over land: a line may cut a bay's corner, but not cross the sea.
  const dry = (i, j) => {
    const [a, b] = [places[names[i]], places[names[j]]];
    let land = 0;
    for (let k = 1; k < 12; k++) if (onLand(a[0] + (b[0] - a[0]) * k / 12, a[1] + (b[1] - a[1]) * k / 12)) land++;
    return land >= 7;
  };
  const join = (i, j) => { const key = i < j ? i * count + j : j * count + i; if (i !== j && !seen.has(key)) { seen.add(key); edges.push([names[i], names[j]]); } };
  for (let i = 0; i < count; i++) for (let j = i + 1; j < count; j++) for (let k = j + 1; k < count; k++) {
    const [ax, ay] = p[i], bx = p[j][0] - ax, by = p[j][1] - ay, cx = p[k][0] - ax, cy = p[k][1] - ay, d = 2 * (bx * cy - by * cx);
    if (Math.abs(d) < 1e-9) continue;
    const b2 = bx * bx + by * by, c2 = cx * cx + cy * cy, ux = (cy * b2 - by * c2) / d, uy = (bx * c2 - cx * b2) / d, r2 = ux * ux + uy * uy;
    // A triangle counts when no other city is inside the circle through its corners.
    if (p.some(([x, y], m) => m !== i && m !== j && m !== k && (x - ax - ux) ** 2 + (y - ay - uy) ** 2 < r2 - 1e-9)) continue;
    const sides = [[i, j], [j, k], [k, i]], lengths = sides.map(([a, b]) => far(a, b));
    const good = sides.map(([a, b], n) => lengths[n] <= MAX_EDGE && (lengths[n] < 1.5 || dry(a, b)));
    sides.forEach(([a, b], n) => { if (good[n]) join(a, b); });
    if (good.every(Boolean) && Math.min(...lengths) >= STAR_EDGE) stars.push([names[i], names[j], names[k]]);
  }
  // Nobody is left out: a far-off city still joins its nearest.
  for (let i = 0; i < count; i++) {
    if (edges.some(([a, b]) => a === names[i] || b === names[i])) continue;
    let best = -1;
    for (let j = 0; j < count; j++) if (j !== i && (best < 0 || far(i, j) < far(i, best))) best = j;
    if (best >= 0) join(i, best);
  }
  return { edges, stars };
}
