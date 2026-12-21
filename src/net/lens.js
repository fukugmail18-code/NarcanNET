/**
 * Liquid glass. Each picture is bent through a lens cut to the portal's own shape, once, onto a canvas; after that it
 * costs nothing to move. convex: a dome, the middle magnified, light on its shoulder. concave: a dish, the middle
 * drawn away, the shadow on the opposite lip.
 */
import { SHAPE_CLIP } from './shape.js';

export const LENS_SIZE = 224;
const TAU = Math.PI * 2, luts = new Map();

/** Distance from the centre to the edge of a shape, at each of 720 angles (1 = half the box). */
export function edgeOf(shape) {
  const pts = [...(SHAPE_CLIP[shape] ?? '').matchAll(/([\d.]+)%? ([\d.]+)%?(?=,|\))/g)].map(m => [m[1] / 50 - 1, m[2] / 50 - 1]);
  return Float32Array.from({ length: 720 }, (_, k) => {
    const a = (k / 720) * TAU, dx = Math.cos(a), dy = Math.sin(a);
    if (shape === 'square') return Math.min(1 / Math.max(Math.abs(dx), Math.abs(dy)), 1.32);
    if (!pts.length || shape === 'circle') return 1;
    let best = 0;
    for (let i = 0; i < pts.length; i += 1) {
      const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length], ex = x2 - x1, ey = y2 - y1, det = dx * ey - dy * ex;
      if (Math.abs(det) < 1e-9) continue;
      const t = (x1 * ey - y1 * ex) / det, s = (x1 * dy - y1 * dx) / det;
      if (t > 0 && s >= -1e-6 && s <= 1 + 1e-6) best = Math.max(best, t);
    }
    return best || 1;
  });
}

function lutFor(shape, kind, S = LENS_SIZE) {
  const key = `${shape}|${kind}|${S}`;
  if (luts.has(key)) return luts.get(key);
  const R = edgeOf(shape), from = new Int32Array(S * S), fx = new Float32Array(S * S), fy = new Float32Array(S * S), mul = new Float32Array(S * S), add = new Float32Array(S * S);
  const L = [-0.52, -0.66, 0.54]; // light from the upper left
  for (let y = 0; y < S; y += 1) for (let x = 0; x < S; x += 1) {
    const px = ((x + 0.5) / S) * 2 - 1, py = ((y + 0.5) / S) * 2 - 1, r = Math.hypot(px, py) || 1e-6;
    const edge = R[Math.floor(((Math.atan2(py, px) + TAU) % TAU) / TAU * 720) % 720], u = Math.min(1, r / edge);
    const bend = kind === 'convex' ? 0.56 + 0.44 * u ** 3.4 : 1.32 - 0.32 * u ** 2;
    const sx = Math.max(-0.995, Math.min(0.995, px * bend)), sy = Math.max(-0.995, Math.min(0.995, py * bend));
    const i = y * S + x;
    const qx = Math.max(0, Math.min(S - 1.001, (sx + 1) / 2 * S - 0.5)), qy = Math.max(0, Math.min(S - 1.001, (sy + 1) / 2 * S - 0.5));
    from[i] = (Math.floor(qy) * S + Math.floor(qx)) * 4; fx[i] = qx % 1; fy[i] = qy % 1; // between four dots, so edges stay smooth
    const slope = (kind === 'convex' ? 1 : -1) * 0.94 * u ** 2.2, nx = (px / r) * slope, ny = (py / r) * slope, nz = Math.sqrt(Math.max(0, 1 - slope * slope));
    const lit = nx * L[0] + ny * L[1] + nz * L[2], hz = L[2] + 1, hl = Math.hypot(L[0], L[1], hz), spec = Math.max(0, (nx * L[0] + ny * L[1] + nz * hz) / hl);
    mul[i] = 0.62 + 0.7 * Math.max(0, lit) - (kind === 'convex' ? 0.2 * u ** 8 : 0.28 * u ** 3 * Math.max(0, -(nx * L[0] + ny * L[1])));
    const lip = Math.max(0, 1 - Math.abs(u - 0.955) / 0.035); // the bright line round the rim
    add[i] = 210 * spec ** 38 + 62 * spec ** 7 * u + lip * (46 + 60 * Math.max(0, -(px * 0.6 + py * 0.8) / r));
  }
  const lut = { from, fx, fy, mul, add };
  luts.set(key, lut);
  return lut;
}

/** The lens's light and shade alone, to lay over something that moves and so cannot be bent picture by picture. */
const shades = new Map();
export function shadeOf(shape, kind) {
  const key = `${shape}|${kind}`;
  if (shades.has(key)) return shades.get(key);
  const c = document.createElement('canvas'); c.width = c.height = LENS_SIZE; shades.set(key, c);
  const g = c.getContext('2d'); if (!g) return c;
  const { mul, add } = lutFor(shape, kind), d = g.createImageData(LENS_SIZE, LENS_SIZE);
  for (let i = 0, j = 0; i < mul.length; i += 1, j += 4) {
    const light = add[i] * 0.8 + Math.max(0, mul[i] - 1) * 90, dark = Math.max(0, 1 - mul[i]) * 190;
    const v = light > dark ? 255 : 0;
    d.data[j] = d.data[j + 1] = d.data[j + 2] = v; d.data[j + 3] = Math.min(235, Math.abs(light - dark));
  }
  g.putImageData(d, 0, 0);
  return c;
}

const benches = new Map(); // one working canvas per size
function benchOf(S) {
  if (!benches.has(S)) { const c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d', { willReadFrequently: true }); benches.set(S, { g, out: g?.createImageData(S, S) }); }
  return benches.get(S);
}

// The same bend on the graphics card. Reading a picture back from it to bend it in script stalls the whole page.
let card; // undefined = not tried yet, null = this browser cannot
const FRAG = `#version 300 es
  precision highp float; uniform sampler2D pic; uniform highp sampler2D lut; uniform int S; out vec4 dot_;
  void main(){ vec4 l = texelFetch(lut, ivec2(int(gl_FragCoord.x), S - 1 - int(gl_FragCoord.y)), 0); dot_ = vec4(clamp(texture(pic, l.xy).rgb * l.z + l.w, 0., 1.), 1.); }`;
function cardOf() {
  if (card !== undefined) return card;
  const canvas = document.createElement('canvas'), flat = document.createElement('canvas'), q = flat.getContext('2d'), gl = canvas.getContext('webgl2', { antialias: false, alpha: false });
  if (!gl || !q) return (card = null);
  const p = gl.createProgram();
  [[gl.VERTEX_SHADER, '#version 300 es\nin vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }'], [gl.FRAGMENT_SHADER, FRAG]].forEach(([type, src]) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); });
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return (card = null);
  gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  gl.uniform1i(gl.getUniformLocation(p, 'pic'), 0); gl.uniform1i(gl.getUniformLocation(p, 'lut'), 1);
  const texture = filter => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, filter], [gl.TEXTURE_MAG_FILTER, filter], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
  canvas.addEventListener('webglcontextlost', () => { card = null; });
  return (card = { canvas, flat, q, gl, texture, pic: texture(gl.LINEAR), size: gl.getUniformLocation(p, 'S'), luts: new Map() });
}
function bendOnCard(g, img, crop, shape, kind, S) {
  const c = cardOf(); if (!c) return false;
  const { gl, q, flat, canvas } = c, key = `${shape}|${kind}|${S}`;
  if (flat.width !== S) flat.width = flat.height = S;
  if (canvas.width !== S) canvas.width = canvas.height = S;
  q.drawImage(img, ...crop, 0, 0, S, S);
  gl.activeTexture(gl.TEXTURE1);
  if (!c.luts.has(key)) {
    const { from, fx, fy, mul, add } = lutFor(shape, kind, S), d = new Float32Array(S * S * 4);
    for (let i = 0, j = 0; i < from.length; i += 1, j += 4) { const at = from[i] / 4; d[j] = (at % S + fx[i] + 0.5) / S; d[j + 1] = (Math.floor(at / S) + fy[i] + 0.5) / S; d[j + 2] = mul[i]; d[j + 3] = add[i] / 255; }
    c.luts.set(key, c.texture(gl.NEAREST)); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, S, S, 0, gl.RGBA, gl.FLOAT, d);
  } else gl.bindTexture(gl.TEXTURE_2D, c.luts.get(key));
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, c.pic); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, flat);
  gl.viewport(0, 0, S, S); gl.uniform1i(c.size, S); gl.drawArrays(gl.TRIANGLES, 0, 3);
  g.drawImage(canvas, 0, 0); return true;
}

/** Draw `img` through the lens onto `canvas`. */
export function bend(canvas, img, shape, kind, S = LENS_SIZE) {
  const iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height, im = Math.min(iw, ih);
  if (canvas.width !== S) canvas.width = canvas.height = S;
  const to = canvas.getContext('2d'); if (to && bendOnCard(to, img, [(iw - im) / 2, (ih - im) / 2, im, im], shape, kind, S)) return;
  const { g: wg, out } = benchOf(S);
  if (canvas.width !== S) canvas.width = canvas.height = S;
  const g = canvas.getContext('2d'); if (!g || !wg) return;
  const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height, m = Math.min(w, h);
  wg.drawImage(img, (w - m) / 2, (h - m) / 2, m, m, 0, 0, S, S);
  const src = wg.getImageData(0, 0, S, S).data, { from, fx, fy, mul, add } = lutFor(shape, kind, S);
  const d = out.data, row = S * 4;
  for (let i = 0, j = 0; i < from.length; i += 1, j += 4) {
    const f = from[i], k = mul[i], a = add[i], u = fx[i], v = fy[i], p = (1 - u) * (1 - v) * k, q = u * (1 - v) * k, r = (1 - u) * v * k, s = u * v * k, b = f + row;
    d[j] = src[f] * p + src[f + 4] * q + src[b] * r + src[b + 4] * s + a;
    d[j + 1] = src[f + 1] * p + src[f + 5] * q + src[b + 1] * r + src[b + 5] * s + a;
    d[j + 2] = src[f + 2] * p + src[f + 6] * q + src[b + 2] * r + src[b + 6] * s + a; d[j + 3] = 255;
  }
  g.putImageData(out, 0, 0);
}

/** Which lens portal i gets. */
export const lensOf = (look, i) => (look.lens === 'both' ? (i % 2 ? 'concave' : 'convex') : look.lens);
