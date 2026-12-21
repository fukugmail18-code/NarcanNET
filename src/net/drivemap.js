/**
 * The map beside the jeep film: a dark city at night in 3D, laid out on the film's own streets (Brick Row, Teal Ave,
 * Mercy St, Linden Ct), so the marker is always where the jeep is. Light pours from the streets and off the shore,
 * the houses she has passed stay lit, and the way ahead burns until she has driven it.
 *
 * createDriveMap(canvas, ink, live): `live()` returns { s, miles, bpm, spo2, driving, arrived, nurse, backup }.
 * One film unit is 1/20 of a map unit. The city, the people and the route are simulated.
 */
import * as THREE from 'three';

const U = 1 / 20, STREET_X = 2, STREET_Z = 1.5, MAIN = 0.3, SIDE = 0.13;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k;
const ease = x => { const k = clamp(x); return k * k * (3 - 2 * k); };
const FONT = '"Bricolage Grotesque Variable", system-ui';

// ── The route, exactly as ready2respond.html drives it ──
function measured(pts) {
  const at = [0]; for (let i = 1; i < pts.length; i += 1) at.push(at[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const total = at.at(-1);
  return { pts, at, total, point(k) {
    const s = clamp(k) * total; let i = 1; while (i < at.length - 1 && at[i] < s) i += 1;
    const [a, b] = [pts[i - 1], pts[i]], l = at[i] - at[i - 1] || 1, f = clamp((s - at[i - 1]) / l);
    return { x: mix(a[0], b[0], f), z: mix(a[1], b[1], f), dx: (b[0] - a[0]) / l, dz: (b[1] - a[1]) / l };
  } };
}
function filmRoute() {
  const pts = [];
  const line = (x0, z0, x1, z1) => { const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 3); for (let i = 0; i < n; i += 1) pts.push([mix(x0, x1, i / n), mix(z0, z1, i / n)]); };
  const arc = (cx, cz, r, a0, a1) => { for (let i = 0; i < 12; i += 1) { const a = mix(a0, a1, i / 12); pts.push([cx + r * Math.cos(a), cz + r * Math.sin(a)]); } };
  line(3, -6, 3, -141); arc(9, -141, 6, Math.PI, 1.5 * Math.PI);
  line(9, -147, 391, -147); arc(391, -159, 12, Math.PI / 2, 0);
  line(403, -159, 403, -372); pts.push([403, -372]);
  return measured(pts.map(([x, z]) => [x * U, z * U]));
}
export const ROUTE = filmRoute();
const BACKUP = measured([[14, -21], [14, -18], [20.15, -18], [20.15, -18.5]]);
const HOUSE = { x: 20.85, z: -18.6 };
const TURN_AT = [6.75 / ROUTE.total, (6.75 + 0.47 + 19.1) / ROUTE.total];
const TURNS = [[TURN_AT[0], '↱', 'Teal Ave'], [TURN_AT[1], '↰', 'Mercy St']];

// ── The land: a shoreline with bays, and a river that Teal Ave crosses ──
const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
function noise(x, z) {
  const i = Math.floor(x), j = Math.floor(z), u = ease(x - i), v = ease(z - j);
  return mix(mix(hash(i, j), hash(i + 1, j), u), mix(hash(i, j + 1), hash(i + 1, j + 1), u), v);
}
const riverX = z => 10 + Math.sin(z * 0.22) * 2.2 + (z + 9) * 0.25;
const shore = (x, z) => (1 - Math.hypot((x - 9.5) / 22, (z + 9) / 17)) * 16 + (noise(x * 0.28 + 9, z * 0.28) - 0.5) * 6.5 + (noise(x * 0.9, z * 0.9 + 4) - 0.5) * 1.6;
const bank = (x, z) => Math.abs(x - riverX(z)) * 0.93 - 0.95 - noise(3, z * 0.5) * 0.35;
export const land = (x, z) => Math.min(shore(x, z), bank(x, z)); // above 0 is dry

const SAMPLES = Array.from({ length: 220 }, (_, i) => { const p = ROUTE.point(i / 219); return [p.x, p.z, i / 219]; });
/** How far a place is from the route, and how far along the route that is. */
function near(x, z) { let best = 1e9, k = 0; for (const s of SAMPLES) { const d = (s[0] - x) ** 2 + (s[1] - z) ** 2; if (d < best) { best = d; k = s[2]; } } return [Math.sqrt(best), k]; }
const isMain = (axis, i) => (axis === 'x' ? i === 0 || i === 10 || i === 5 : i === -5 || i === -12);

/** Every building: [x, z, width, depth, height, chance, distance to the route, how far along it]. */
function buildings() {
  const lots = [];
  for (let ix = -9; ix < 18; ix += 1) for (let iz = -20; iz < 7; iz += 1) {
    const x0 = ix * STREET_X + (isMain('x', ix) ? MAIN : SIDE) + 0.07, x1 = (ix + 1) * STREET_X - (isMain('x', ix + 1) ? MAIN : SIDE) - 0.07;
    const z0 = iz * STREET_Z + (isMain('z', iz) ? MAIN : SIDE) + 0.07, z1 = (iz + 1) * STREET_Z - (isMain('z', iz + 1) ? MAIN : SIDE) - 0.07;
    if (land((x0 + x1) / 2, (z0 + z1) / 2) < -1 || hash(ix + 40, iz) < 0.045) continue;
    const across = 3 + Math.floor(hash(ix, iz + 7) * 3), deep = 2 + Math.floor(hash(ix + 5, iz) * 2);
    for (let a = 0; a < across; a += 1) for (let b = 0; b < deep; b += 1) {
      const w = (x1 - x0) / across, d = (z1 - z0) / deep, x = x0 + (a + 0.5) * w, z = z0 + (b + 0.5) * d, r = hash(x * 3.1, z * 5.7);
      if (land(x, z) < 0.24 || r < 0.05) continue;
      const [dist, along] = near(x, z);
      const core = Math.exp(-((x - 14.5) ** 2 + (z + 12.6) ** 2) / 26) + 0.7 * Math.exp(-((x - 4) ** 2 + (z + 14) ** 2) / 20) + 0.45 * Math.exp(-((x - 26) ** 2 + (z + 6) ** 2) / 16);
      let h = 0.14 + r * 0.2 + r ** 5 * 0.8 + core * (0.25 + hash(z, x) ** 3 * 3.1);
      h = Math.min(h, dist < 1.1 ? 0.2 + r * 0.2 : dist < 2.6 ? 0.45 + r * 0.5 : 9); // never in front of the way
      if (Math.hypot(x - HOUSE.x, z - HOUSE.z) < 1.4) h = Math.min(h, 0.26);
      lots.push([x, z, w * (0.8 + r * 0.14), d * (0.8 + hash(z, r) * 0.14), h, r, dist, along]);
      if (h > 1.3 && r > 0.4) lots.push([x, z, w * 0.45, d * 0.45, h * 1.22, hash(r, 2), dist, along]); // a set-back top
    }
  }
  return lots;
}

const SHARED = `
  uniform float uTime, uS, uRise, uJeep; uniform vec3 uFocus;
  float h21(vec2 p){ p = fract(p * vec2(234.34, 435.345)); p += dot(p, p + 34.23); return fract(p.x * p.y); }
  const vec3 NIGHT = vec3(.012,.016,.026);
  vec3 haze(vec3 c, vec3 w){ float d = length(w.xz - uFocus.xz); return mix(c, NIGHT, smoothstep(9., 30., d) * uFocus.y); }`;
const FLAT_UV = 'varying vec2 q; void main(){ q = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }';
const X0 = -30, Z0 = -46, W = 80, D = 74;

const GROUND = `${SHARED} varying vec3 w; uniform sampler2D mask; uniform vec2 uHouse;
  float line(float d, float r){ float a = fwidth(d) * 1.2; return 1. - smoothstep(r - a, r + a, d); }
  // tail lights one way, headlights the other
  vec3 cars(float along, float across, float id, float wide){
    vec3 sum = vec3(0.);
    for (int k = 0; k < 2; k++) {
      float s = k == 0 ? 1. : -1., u = along * s + uTime * (.32 + .2 * h21(vec2(id, s))) + h21(vec2(id, s + 3.)) * 9., cell = floor(u / 1.3), f = fract(u / 1.3) * 1.3;
      float on = step(.52, h21(vec2(cell, id + s))), lane = abs(across - s * wide * .45);
      float body = smoothstep(.028, .0, lane) * smoothstep(.0, .03, f) * smoothstep(.2, .02, f);
      sum += on * body * (k == 0 ? vec3(1., .82, .6) : vec3(1., .16, .08));
    }
    return sum;
  }
  void main(){
    vec2 p = w.xz; vec4 m = texture2D(mask, (p - vec2(${X0}., ${Z0}.)) / vec2(${W}., ${D}.));
    float sea = (m.r - .5) * 24., river = (m.g - .5) * 6., d = min(sea, river);
    vec2 grid = vec2(${STREET_X.toFixed(1)}, ${STREET_Z.toFixed(1)}), id = floor(p / grid + .5), off = p - id * grid;
    float mx = (id.x == 0. || id.x == 10. || id.x == 5.) ? 1. : 0., mz = (id.y == -5. || id.y == -12.) ? 1. : 0.;
    float wx = mix(${SIDE}, ${MAIN}, mx), wz = mix(${SIDE}, ${MAIN}, mz);
    float sx = line(abs(off.x), wx), sz = line(abs(off.y), wz), street = max(sx, sz);
    vec3 ember = vec3(1., .36, .07);
    float heat = .25 + .75 * m.b, glow = exp(-min(abs(off.x) / (wx * 2.2), abs(off.y) / (wz * 2.2)));
    vec3 c = vec3(.012,.014,.02) + ember * glow * .16 * heat;
    c = mix(c, vec3(.05,.036,.032) + ember * (.09 + .16 * max(mx * sx, mz * sz)) * heat, street);
    c += vec3(.5,.42,.36) * (mx * line(abs(off.x), .008) * step(.5, fract(p.y * 3.)) + mz * line(abs(off.y), .008) * step(.5, fract(p.x * 3.))) * .5;
    c += cars(p.y, off.x, id.x, wx) * sx * (1. - sz) * 1.3 + cars(p.x, off.y, id.y + 50., wz) * sz * (1. - sx) * 1.3;
    // water: black, with depth lines like a chart
    float depth = -d, k = depth * 1.15 - .12 * sin(uTime * .35 + p.x * .4), f = abs(fract(k) - .5), a = fwidth(k);
    vec3 water = vec3(.008,.013,.024) + vec3(.1,.25,.42) * (1. - smoothstep(.0, a * 1.6 + .012, .5 - f)) * exp(-depth * .2) * .55;
    water += ember * (exp(-max(depth, 0.) * 2.2) * .5 + exp(-max(depth, 0.) * .5) * .06);
    float bridge = line(abs(p.y + 7.5), .3) * step(0., sea);
    c = mix(water, c, smoothstep(-.03, .03, max(d, bridge * .5 - .04)));
    c += ember * exp(-abs(d) * 14.) * .7;
    // rings round the member, bent like contours
    vec2 q = p - uHouse; float ang = atan(q.y, q.x), r = length(q) * (1. + .09 * sin(ang * 3. + 1.) + .05 * sin(ang * 7.));
    float g = r * 2.6 - uTime * .7, gf = abs(fract(g) - .5), rings = (1. - smoothstep(0., .1, .5 - gf)) * exp(-r * .62) * smoothstep(.15, .5, r);
    c += vec3(1., .3, .2) * (rings * 1.1 + exp(-r * 1.9) * .5 * (.8 + .2 * sin(uTime * 3.)));
    gl_FragColor = vec4(haze(c, w), 1.);
  }`;

const CITY_V = `${SHARED} attribute vec4 info; varying vec3 w, n, l; varying vec4 v; varying float tall;
  void main(){
    l = position; v = info; n = normal; vec4 p = instanceMatrix * vec4(position, 1.); tall = instanceMatrix[1][1];
    float t = clamp(uRise * 2.2 - length(p.xz) * .05, 0., 1.); t = 1. - pow(1. - t, 3.); p.y *= t; w = p.xyz;
    gl_Position = projectionMatrix * modelViewMatrix * p;
  }`;
const CITY_F = `${SHARED} varying vec3 w, n, l; varying vec4 v; varying float tall;
  void main(){
    vec3 ember = vec3(1., .38, .09); float side = 1. - step(.5, n.y), passed = smoothstep(v.w - .012, v.w + .02, uS) * exp(-v.z * .9);
    vec3 cool = mix(mix(vec3(.05,.3,.48), vec3(.22,.14,.55), smoothstep(.3,.55,v.y)), vec3(.62,.1,.36), smoothstep(.62,.8,v.y)); // by neighbourhood
    vec3 c = vec3(.026,.03,.04) * (.7 + .7 * v.x) * (.75 + .5 * max(0., dot(n, normalize(vec3(-.5,.6,.6)))));
    // windows
    vec2 g = vec2((abs(n.x) > .5 ? w.z : w.x) * 13., w.y * 11.), cell = floor(g), f = fract(g);
    float pane = step(.24, f.x) * step(f.x, .76) * step(.26, f.y) * step(f.y, .74), far = clamp(1. - max(fwidth(g.x), fwidth(g.y)) * 1.1, 0., 1.);
    float on = step(.74 - .4 * passed, h21(cell + v.x * 91.)), warm = h21(cell.yx + v.x);
    c += side * mix(.12, pane, far) * on * mix(ember * .8 + vec3(.2,.2,.1), vec3(.5,.8,1.), step(.8, warm)) * (.34 + .5 * passed) * step(.03, w.y);
    // the glow of the street climbing the walls
    c += side * ember * (exp(-w.y * 7.5) * (.42 + .8 * passed) + exp(-w.y * 1.9) * .055);
    // roofs
    float edge = max(abs(l.x), abs(l.z)), roof = 1. - side;
    c += roof * (cool * (.2 + .42 * v.x) * (.7 + .6 * passed) + smoothstep(.44, .49, edge) * (cool * .8 + vec3(.12)) * .75 + passed * ember * .12);
    c += side * smoothstep(tall - .03, tall, w.y) * cool * .35;
    gl_FragColor = vec4(haze(c, w), 1.);
  }`;

export function createDriveMap(canvas, ink, live) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); } catch { return { stop() {}, setView() {}, view: 'none', frameMs: 0 }; }
  renderer.toneMapping = THREE.NoToneMapping; renderer.setClearColor('#030407');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(36, 1, 0.1, 140), o = new THREE.Object3D();
  const uniforms = { uTime: { value: 0 }, uS: { value: 0 }, uRise: { value: 0 }, uJeep: { value: 0.01 }, uFocus: { value: new THREE.Vector3() } };
  const shader = opts => new THREE.ShaderMaterial({ ...opts, uniforms: { ...uniforms, ...opts.uniforms } });
  const additive = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };

  // ── Ground: streets full of light, traffic, water with depth lines, rings around the member ──
  const MW = 512, MD = 474, data = new Uint8Array(MW * MD * 4);
  for (let j = 0; j < MD; j += 1) for (let i = 0; i < MW; i += 1) {
    const x = X0 + ((i + 0.5) / MW) * W, z = Z0 + ((j + 0.5) / MD) * D, q = (j * MW + i) * 4;
    data[q] = clamp(shore(x, z) / 24 + 0.5) * 255; data[q + 1] = clamp(bank(x, z) / 6 + 0.5) * 255; data[q + 2] = noise(x * 0.35, z * 0.35) * 255; data[q + 3] = 255;
  }
  const mask = new THREE.DataTexture(data, MW, MD); mask.magFilter = mask.minFilter = THREE.LinearFilter; mask.needsUpdate = true;
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(W, D).rotateX(-Math.PI / 2).translate(X0 + W / 2, 0, Z0 + D / 2), shader({
    uniforms: { mask: { value: mask }, uHouse: { value: new THREE.Vector2(HOUSE.x, HOUSE.z) } }, fragmentShader: GROUND,
    vertexShader: 'varying vec3 w; void main(){ w = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  })));

  // ── Buildings: graphite, lit from the street up; roofs coloured by neighbourhood ──
  const lots = buildings(), info = new Float32Array(lots.length * 4);
  const box = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), city = new THREE.InstancedMesh(box, shader({ vertexShader: CITY_V, fragmentShader: CITY_F }), lots.length);
  lots.forEach(([x, z, w, d, h, r, dist, along], i) => {
    o.position.set(x, 0, z); o.scale.set(w, h, d); o.updateMatrix(); city.setMatrixAt(i, o.matrix);
    info.set([r, noise(x * 0.16 + 3, z * 0.2), dist, along], i * 4);
  });
  box.setAttribute('info', new THREE.InstancedBufferAttribute(info, 4)); city.frustumCulled = false; scene.add(city);

  // ── The shore: threads of light spilling into the water, a pulse running down each ──
  const pos = [], alongs = [];
  for (let x = -16; x < 36; x += 0.13) for (let z = -30; z < 12; z += 0.13) {
    const jx = x + (hash(x, z) - 0.5) * 0.12, jz = z + (hash(z, x) - 0.5) * 0.12, s = shore(jx, jz);
    if (Math.abs(s) > 0.11 || hash(x * 3, z * 7) < 0.45 || bank(jx, jz) < 0) continue;
    let gx = shore(jx + 0.2, jz) - s, gz = shore(jx, jz + 0.2) - s; const l = -Math.hypot(gx, gz) || 1; gx /= l; gz /= l;
    const long = 0.5 + hash(z * 9, x) ** 2 * 2.6 * (0.35 + noise(x * 0.4, z * 0.4)), seed = hash(x, z * 2), lean = (seed - 0.5) * 0.5;
    for (let q = 0; q < 6; q += 1) for (const e of [q, q + 1]) { const u = e / 6; pos.push(jx + (gx + lean * u * gz) * long * u, 0.1 * (1 - u) * (1 + u * 3) + 0.01, jz + (gz - lean * u * gx) * long * u); alongs.push(u, seed); }
  }
  const threads = new THREE.BufferGeometry(); threads.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); threads.setAttribute('u', new THREE.Float32BufferAttribute(alongs, 2));
  scene.add(new THREE.LineSegments(threads, shader({ ...additive,
    vertexShader: 'attribute vec2 u; varying vec2 q; varying vec3 w; void main(){ q = u; w = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `${SHARED} varying vec2 q; varying vec3 w; void main(){ float run = fract(uTime * .22 + q.y), a = pow(1. - q.x, 1.4) * (.5 + .4 * q.y) + 1.2 * smoothstep(.12, 0., abs(q.x - run)) * (1. - q.x); gl_FragColor = vec4(vec3(1., .42, .12) * a * clamp(uRise * 1.5 - .4, 0., 1.) * (1. - smoothstep(12., 34., length(w.xz - uFocus.xz)) * uFocus.y), 1.); }`,
  })));

  // ── The bridge that carries Teal Ave over the river ──
  const steel = new THREE.MeshBasicMaterial({ color: '#3b2a26' }), wire = [], bx = riverX(-7.5);
  for (const s of [-1, 1]) {
    const z = -7.5 + s * 0.34, y = u => (Math.abs(u) < 0.62 ? 0.3 + (u / 0.62) ** 2 * 0.62 : 0.92 * (1 - (Math.abs(u) - 0.62) / 0.95) + 0.04);
    for (const e of [-1, 1]) { const t = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.95, 0.06), steel); t.position.set(bx + e * 0.62, 0.47, z); scene.add(t); }
    for (let i = 0; i < 40; i += 1) { const a = -1.55 + (i / 40) * 3.1, b = -1.55 + ((i + 1) / 40) * 3.1; wire.push(bx + a, y(a), z, bx + b, y(b), z); if (i % 2) wire.push(bx + a, y(a), z, bx + a, 0.03, z); }
  }
  const wires = new THREE.BufferGeometry(); wires.setAttribute('position', new THREE.Float32BufferAttribute(wire, 3));
  scene.add(new THREE.LineSegments(wires, new THREE.LineBasicMaterial({ ...additive, color: '#ff9a55', opacity: 0.75 })));

  // ── The way: burning ahead, baby blue once driven ──
  function ribbon(route, width, y) {
    const p = [], uv = [], idx = [], n = 420;
    for (let i = 0; i <= n; i += 1) {
      const q = route.point(i / n);
      for (const s of [-1, 1]) { p.push(q.x - q.dz * s * width, y, q.z + q.dx * s * width); uv.push(i / n, s); }
      if (i < n) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g;
  }
  const lay = (route, width, y, body) => {
    const m = new THREE.Mesh(ribbon(route, width, y), shader({ ...additive, depthTest: false, side: THREE.DoubleSide, vertexShader: FLAT_UV,
      fragmentShader: `${SHARED} varying vec2 q; void main(){ float ahead = smoothstep(uS - .002, uS + .002, q.x), drawn = step(q.x, uRise * 1.6 - .5) * (.12 + .88 * smoothstep(uJeep * .7, uJeep * 1.5, abs(q.x - uS))), a = abs(q.y); vec3 hot = mix(vec3(1.,.2,.13), vec3(1.,.5,.16), .5 + .5 * sin(q.x * 9. - uTime * 1.4)), done = vec3(.45,.78,1.); ${body} }` }));
    m.renderOrder = 3; scene.add(m);
  };
  lay(ROUTE, 0.75, 0.05, 'float g = exp(-a * a * 7.); gl_FragColor = vec4(mix(done * .16, hot * .5, ahead) * g * drawn, 1.);');
  lay(ROUTE, 0.085, 0.06, 'float flow = pow(fract(q.x * 26. - uTime * .9), 5.), e = 1. - smoothstep(.72, 1., a); gl_FragColor = vec4(mix(done * .75, hot * 1.15 + vec3(1.,.75,.55) * flow * .9, ahead) * e * drawn, 1.);');
  lay(BACKUP, 0.045, 0.055, 'gl_FragColor = vec4(vec3(1., .74, .3) * (1. - smoothstep(.6, 1., a)) * step(.4, fract(q.x * 26. - uTime * .6)) * .8 * drawn, 1.);');

  // ── Glass pins: a drop of light held in blown glass ──
  const halo = (() => {
    const k = document.createElement('canvas'); k.width = k.height = 128; const g = k.getContext('2d'), f = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    [[0, 1], [0.18, 0.5], [0.5, 0.1], [1, 0]].forEach(([at, a]) => f.addColorStop(at, `rgba(255,255,255,${a})`)); g.fillStyle = f; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(k);
  })();
  const profile = [[0, 0], [0.1, 0.01], [0.05, 0.05], [0.032, 0.3], [0.042, 0.62], [0.1, 0.84], [0.185, 1.0], [0.22, 1.14], [0.19, 1.29], [0.11, 1.38], [0, 1.41]];
  const drop = new THREE.LatheGeometry(new THREE.SplineCurve(profile.map(p => new THREE.Vector2(...p))).getPoints(60).map(p => new THREE.Vector2(Math.max(0, p.x), p.y)), 40);
  const sprite = (color, size, alpha = 1) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo, color, opacity: alpha, ...additive, depthTest: false })); s.scale.setScalar(size); s.renderOrder = 6; return s; };
  function pin(color, foots = true) {
    const g = new THREE.Group(), glass = new THREE.Mesh(drop, new THREE.ShaderMaterial({ ...additive, depthTest: false, side: THREE.DoubleSide, uniforms: { tint: { value: new THREE.Color(color) } },
      vertexShader: 'varying vec3 n, v; varying float y; void main(){ y = position.y; vec4 p = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(-p.xyz); gl_Position = projectionMatrix * p; }',
      fragmentShader: 'uniform vec3 tint; varying vec3 n, v; varying float y; void main(){ vec3 m = normalize(n); float f = pow(1. - abs(dot(m, normalize(v))), 2.2), s = pow(max(0., dot(reflect(-normalize(v), m), normalize(vec3(-.5,.8,.5)))), 36.); gl_FragColor = vec4(tint * (f * .85 + .07 + .25 * smoothstep(.7, 1.1, y)) + vec3(1.) * (s * .8 + f * .15), 1.); }' }));
    glass.renderOrder = 5;
    const core = sprite(color, 0.95), heart = sprite('#ffffff', 0.26), foot = sprite(color, 0.9, 0.8); core.position.y = heart.position.y = 1.14; foot.position.y = 0.04;
    foot.visible = foots; g.add(glass, core, heart, foot); scene.add(g); return { g, core };
  }
  const member = pin('#ff4a2c'), nurse = pin('#ff8a1f', false), other = pin('#ffc04d');
  member.g.position.set(HOUSE.x, 0.2, HOUSE.z);

  // ── The jeep, larger than life so it can be seen, with its headlights on the road ──
  const jeep = new THREE.Group(), basic = color => new THREE.MeshBasicMaterial({ color }), paint = basic('#d9dee2'), hood = basic('#a9b3ba'), dark = basic('#14181d'), rim = basic('#b9e6ff'), red = basic('#ff3420');
  const part = (w, h, d, m, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); jeep.add(b); };
  part(0.2, 0.075, 0.42, paint, 0, 0.115, 0); part(0.18, 0.07, 0.2, dark, 0, 0.185, 0.05); part(0.19, 0.012, 0.21, paint, 0, 0.226, 0.05); part(0.17, 0.02, 0.1, hood, 0, 0.158, -0.13);
  for (const x of [-0.11, 0.11]) for (const z of [-0.14, 0.14]) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.05, 18).rotateZ(Math.PI / 2), dark), r = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.007, 6, 18).rotateY(Math.PI / 2), rim);
    w.position.set(x, 0.062, z); r.position.set(x * 1.26, 0.062, z); jeep.add(w, r);
  }
  for (const x of [-0.07, 0.07]) { part(0.03, 0.02, 0.01, red, x, 0.13, 0.213); const l = sprite('#fff2d6', 0.2); l.position.set(x, 0.12, -0.22); jeep.add(l); }
  const beam = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.9).rotateX(-Math.PI / 2).translate(0, 0.075, -1.12), new THREE.ShaderMaterial({ ...additive, depthTest: false, vertexShader: FLAT_UV,
    fragmentShader: 'varying vec2 q; void main(){ float x = abs(q.x - .5) / (.08 + q.y * .42); gl_FragColor = vec4(vec3(1.,.93,.78) * (1. - smoothstep(.3, 1., x)) * pow(1. - q.y, 1.7) * .55, 1.); }' }));
  beam.renderOrder = 4; const under = sprite('#ff4fa8', 0.75, 0.55); under.position.y = 0.03; jeep.add(beam, under); scene.add(jeep);

  // ── Street names, lying on the city and turning to stay readable ──
  const names = [['BRICK ROW', -1.15, -3.4], ['TEAL AVE', 5.6, -8.55], ['TEAL AVE', 15.6, -8.55], ['MERCY ST', 18.7, -12.6], ['LINDEN CT', 22.6, -17.3]].map(([text, x, z]) => {
    const k = document.createElement('canvas'); k.width = 768; k.height = 128; const g = k.getContext('2d');
    g.font = `700 84px "Big Shoulders Stencil Display", ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.letterSpacing = '10px'; g.shadowColor = '#000'; g.shadowBlur = 18; g.fillStyle = '#fff'; g.fillText(text, 384, 68); g.fillText(text, 384, 68);
    const t = new THREE.CanvasTexture(k); t.anisotropy = 8;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(3, 0.5).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false }));
    m.position.set(x, 0.32, z); m.renderOrder = 4; scene.add(m); return m;
  });

  // ── Camera ──
  let view = 'follow', at = 0, heading = 0, close = 0, raf = 0, last = performance.now(), slow = 0.016; const born = last;
  const eye = new THREE.Vector3(9, 30, 16), look = new THREE.Vector3(9.5, 0, -8), wantEye = new THREE.Vector3(), wantLook = new THREE.Vector3(), p3 = new THREE.Vector3(), ctx = ink.getContext('2d');

  function aim(age, dt, L) {
    const q = ROUTE.point(at), far = clamp(1.05 / camera.aspect, 1, 2);
    const mode = view !== 'follow' ? view : L.arrived ? 'arrive' : (!L.driving && age < 14) || calm ? 'whole' : 'follow';
    const want = Math.atan2(-q.dx, -q.dz); heading += Math.atan2(Math.sin(want - heading), Math.cos(want - heading)) * (1 - Math.exp(-dt * 2.7));
    const fx = -Math.sin(heading), fz = -Math.cos(heading), drift = calm ? 0 : age;
    if (mode === 'whole') { wantLook.set(8.6, 0, -8.4); wantEye.set(6.6 + Math.sin(drift * 0.12) * 2, 33 * far, 17 * far); }
    else if (mode === 'above') { wantLook.set(q.x, 0, q.z - 0.6); wantEye.set(q.x, 11 * far, q.z + 0.1); }
    else if (mode === 'arrive') { const a = 0.5 + drift * 0.09; wantLook.set(HOUSE.x - 0.2, 0.55, HOUSE.z); wantEye.set(HOUSE.x + Math.sin(a) * 4.4, 3.3 * far, HOUSE.z + Math.cos(a) * 4.4); }
    else {
      const next = [...TURN_AT, 1].find(t => t > at) ?? 1, away = ease(((next - at) * ROUTE.total - 1.5) / 6), side = Math.sin(drift * 0.17) * 0.5;
      const back = mix(2.9, 4.1, away) * Math.sqrt(far), up = mix(2.7, 3.9, away) * far, lead = mix(0.9, 1.5, away); // low and near at a turn, high on the long stretches
      wantLook.set(q.x + fx * lead, 0, q.z + fz * lead); wantEye.set(q.x - fx * back - fz * side, up, q.z - fz * back + fx * side);
    }
    return mode;
  }

  /** A small label with a line down to the thing it names. */
  function chip(text, sub, [x, y], color, w, h) {
    const big = `800 15px ${FONT}`, small = `600 13px ${FONT}`; ctx.font = big; let wide = ctx.measureText(text).width; if (sub) { ctx.font = small; wide = Math.max(wide, ctx.measureText(sub).width); }
    const bw = wide + 24, bh = sub ? 46 : 28, bx0 = clamp(x + 22, 10, Math.max(10, w - bw - 10)), by = clamp(y - bh - 16, 96, h - bh - 10);
    ctx.strokeStyle = color; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(bx0, by + bh / 2); ctx.stroke();
    ctx.fillStyle = 'rgba(5,7,11,.86)'; ctx.beginPath(); ctx.roundRect(bx0, by, bw, bh, 10); ctx.fill(); ctx.fillStyle = color; ctx.fillRect(bx0, by + 8, 3, bh - 16);
    ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.font = big; ctx.fillText(text, bx0 + 13, by + (sub ? 15 : 14.5));
    if (sub) { ctx.fillStyle = color; ctx.font = small; ctx.fillText(sub, bx0 + 13, by + 33); }
  }
  const screen = (x, y, z, w, h) => { p3.set(x, y, z).project(camera); return p3.z < 1 && Math.abs(p3.x) < 1 && Math.abs(p3.y) < 1 ? [((p3.x + 1) / 2) * w, ((1 - p3.y) / 2) * h] : null; };

  function frame(now) {
    raf = requestAnimationFrame(frame);
    const w = canvas.clientWidth, h = canvas.clientHeight; if (w < 4 || h < 4) return;
    const gap = (now - last) / 1000, dt = Math.min(0.1, gap), L = live(), age = (now - born) / 1000; last = now;
    slow = mix(slow, dt, 0.02); // on a busy machine, draw fewer pixels rather than fewer frames
    const r = Math.min(devicePixelRatio || 1, 1.5) * (slow > 0.026 ? 0.72 : 1);
    if (canvas.width !== Math.floor(w * r) || canvas.height !== Math.floor(h * r)) { renderer.setPixelRatio(r); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
    at += (L.s - at) * Math.min(1, dt * 9);
    uniforms.uTime.value = calm ? 0 : age; uniforms.uS.value = at; uniforms.uRise.value = calm ? 1 : clamp(age / 2.6);
    const q = ROUTE.point(at), b = BACKUP.point(at * 0.94), mode = aim(age, dt, L), k = calm ? 1 : 1 - Math.exp(-dt * (mode === 'follow' ? 2.6 : 1.5));
    eye.lerp(wantEye, k); look.lerp(wantLook, k); camera.position.copy(eye); camera.lookAt(look);
    close = mix(close, mode === 'whole' ? 0 : 1, 1 - Math.exp(-dt * 2.4)); uniforms.uFocus.value.set(look.x, close * 0.92, look.z);
    jeep.position.set(q.x, 0, q.z); jeep.rotation.y = Math.atan2(-q.dx, -q.dz); jeep.scale.setScalar(mix(2.6, 1.15, close)); uniforms.uJeep.value = mix(2.6, 1.15, close) * 0.24 / ROUTE.total;
    nurse.g.position.set(q.x, 0.28, q.z); nurse.g.scale.setScalar(mix(1.3, 0.62, close)); other.g.position.set(b.x, 0.02, b.z); other.g.scale.setScalar(mix(1, 0.5, close));
    member.g.scale.setScalar(mix(1.9, 1.05, close)); member.core.scale.setScalar(0.95 + 0.3 * Math.abs(Math.sin(age * (L.bpm / 60) * Math.PI)));
    const yaw = Math.atan2(eye.x - look.x, eye.z - look.z); names.forEach(m => { m.rotation.y = yaw; m.scale.setScalar(mix(1.5, 0.62, close)); m.material.opacity = clamp(age - 1.4) * 0.9; });
    renderer.render(scene, camera);

    const dpr = Math.min(devicePixelRatio || 1, 2); if (ink.width !== Math.round(w * dpr) || ink.height !== Math.round(h * dpr)) { ink.width = Math.round(w * dpr); ink.height = Math.round(h * dpr); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h); if (age < 1.8) return;
    const m = screen(HOUSE.x, 0.2 + 1.2 * member.g.scale.x, HOUSE.z, w, h), n = screen(q.x, 0.28 + 1.2 * nurse.g.scale.x, q.z, w, h), s2 = screen(b.x, 1.2 * other.g.scale.x, b.z, w, h);
    const turn = TURNS.find(t => t[0] > at), corner = turn && ROUTE.point(turn[0] + 0.008), t = corner && screen(corner.x, 0.1, corner.z, w, h);
    if (s2 && at < 0.97) chip(L.backup, 'Backing up', s2, '#ffc04d', w, h);
    if (t && mode === 'follow') chip(`${turn[1]} ${turn[2]}`, '', t, '#ff8a5c', w, h);
    if (m) chip('ANON M-207', `${L.spo2}% oxygen · ${L.bpm} bpm`, m, '#ff7a5c', w, h);
    if (n && !L.arrived) chip(L.nurse, L.driving ? L.miles : 'In the jeep', n, '#ff8a1f', w, h);
  }
  raf = requestAnimationFrame(frame);

  return {
    get view() { return view; },
    get frameMs() { return slow * 1000; },
    setView(v) { view = v; },
    stop() { cancelAnimationFrame(raf); scene.traverse(n => { n.geometry?.dispose(); n.material?.map?.dispose(); n.material?.dispose?.(); }); mask.dispose(); renderer.dispose(); renderer.forceContextLoss(); },
  };
}
