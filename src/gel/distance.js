const FAR = 1e12;

/** Squared distance to the nearest zero in one row or column (Felzenszwalb). */
function pass(grid, offset, stride, n, f, v, z) {
  for (let q = 0; q < n; q++) f[q] = grid[offset + q * stride];
  let k = 0;
  v[0] = 0; z[0] = -Infinity; z[1] = Infinity;
  for (let q = 1; q < n; q++) {
    let s;
    do {
      const r = v[k];
      s = (f[q] - f[r] + q * q - r * r) / (2 * (q - r));
    } while (s <= z[k] && --k > -1);
    k++;
    v[k] = q; z[k] = s; z[k + 1] = Infinity;
  }
  for (let q = 0, i = 0; q < n; q++) {
    while (z[i + 1] < q) i++;
    grid[offset + q * stride] = (q - v[i]) ** 2 + f[v[i]];
  }
}

function transform(grid, width, height) {
  const n = Math.max(width, height);
  const f = new Float64Array(n), v = new Int32Array(n), z = new Float64Array(n + 1);
  for (let x = 0; x < width; x++) pass(grid, x, width, height, f, v, z);
  for (let y = 0; y < height; y++) pass(grid, y * width, 1, width, f, v, z);
}

/** Signed pixel distance to the edge of an image's opaque area, negative inside. */
export function distanceField(alpha, width, height) {
  const outside = new Float64Array(width * height), inside = new Float64Array(width * height);
  for (let i = 0; i < alpha.length; i++) {
    const filled = alpha[i] > 127;
    outside[i] = filled ? 0 : FAR;
    inside[i] = filled ? FAR : 0;
  }
  transform(outside, width, height);
  transform(inside, width, height);
  return Float32Array.from(outside, (d, i) => Math.sqrt(d) - Math.sqrt(inside[i]));
}
