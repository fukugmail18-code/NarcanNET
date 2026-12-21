/**
 * The 3D pictures on the R2R screen, all drawn from scratch and rendered by one small WebGL renderer:
 *   user  : the member as an X-ray: glass skin, ribs, spine, lungs that breathe and a heart at their pulse;
 *   nurse : two dressed torsos, a woman and a man, in scrubs with stethoscope, badge and Narcan pocket.
 * The map beside them is drivemap.js.
 */
import * as THREE from 'three';

const TAU = Math.PI * 2;
const mix = (a, b, k) => a + (b - a) * k;

/** A smooth value through rows of [y, ...values]. */
function through(rows, y) {
  let i = 0; while (i < rows.length - 2 && y < rows[i + 1][0]) i += 1;
  const a = rows[Math.max(0, i - 1)], b = rows[i], c = rows[i + 1], d = rows[Math.min(rows.length - 1, i + 2)];
  const k = Math.max(0, Math.min(1, (b[0] - y) / (b[0] - c[0])));
  return b.slice(1).map((_, j) => {
    const [p, q, r, s] = [a[j + 1], b[j + 1], c[j + 1], d[j + 1]];
    return 0.5 * (2 * q + (r - p) * k + (2 * p - 5 * q + 4 * r - s) * k * k + (3 * q - p - 3 * r + s) * k ** 3);
  });
}

// Body outlines from the top down: height, half width, half depth, how far the middle sits forward
const BODY = {
  her: [[1.02, 0.108, 0.112, 0.0], [0.9, 0.112, 0.116, 0.0], [0.82, 0.17, 0.13, -0.01], [0.76, 0.31, 0.15, -0.015], [0.68, 0.41, 0.17, -0.01], [0.56, 0.425, 0.19, 0], [0.38, 0.385, 0.2, 0.01], [0.16, 0.335, 0.185, 0.01], [-0.06, 0.3, 0.17, 0.01], [-0.3, 0.345, 0.2, 0], [-0.56, 0.41, 0.23, -0.01], [-0.9, 0.42, 0.235, -0.01]],
  him: [[1.02, 0.135, 0.135, 0.0], [0.9, 0.142, 0.14, 0.0], [0.82, 0.22, 0.155, -0.015], [0.76, 0.38, 0.175, -0.02], [0.68, 0.485, 0.2, -0.01], [0.54, 0.5, 0.225, 0], [0.36, 0.46, 0.235, 0.01], [0.12, 0.415, 0.22, 0.01], [-0.1, 0.385, 0.21, 0.01], [-0.32, 0.38, 0.215, 0.01], [-0.56, 0.395, 0.225, 0], [-0.9, 0.4, 0.225, 0]],
};

function torso(rows, { swell = 0, seg = 96, rings = 120 } = {}) {
  const top = rows[0][0], bottom = rows.at(-1)[0], pos = [], uv = [], idx = [];
  for (let r = 0; r <= rings; r += 1) {
    const v = r / rings, y = mix(top, bottom, v), [w, d, z0] = through(rows, y);
    for (let s = 0; s <= seg; s += 1) {
      const u = s / seg, a = (u - 0.5) * TAU, sq = 0.86; // a little squarer than an ellipse, like a rib cage
      const sx = Math.sin(a), cz = Math.cos(a);
      const x = Math.sign(sx) * Math.abs(sx) ** sq * w;
      let z = Math.sign(cz) * Math.abs(cz) ** sq * d + z0;
      if (cz > 0) z += swell * (Math.exp(-(((x - 0.155) / 0.12) ** 2) - ((y - 0.37) / 0.13) ** 2) + Math.exp(-(((x + 0.155) / 0.12) ** 2) - ((y - 0.37) / 0.13) ** 2));
      else z += 0.03 * Math.exp(-((x / 0.05) ** 2)); // the line of the spine
      pos.push(x, y, z); uv.push(u, 1 - v);
    }
  }
  for (let r = 0; r < rings; r += 1) for (let s = 0; s < seg; s += 1) { const a = r * (seg + 1) + s, b = a + seg + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}

/** A limb: a tube along a curve whose thickness changes. radius(k) for k from 0 to 1. */
function limb(points, radius, { seg = 32, rings = 40 } = {}) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p))), g = new THREE.TubeGeometry(curve, rings, 1, seg, false);
  const p = g.attributes.position, c = new THREE.Vector3(), q = new THREE.Vector3();
  for (let r = 0; r <= rings; r += 1) {
    curve.getPointAt(r / rings, c);
    for (let s = 0; s <= seg; s += 1) { const i = r * (seg + 1) + s; q.fromBufferAttribute(p, i).sub(c).multiplyScalar(radius(r / rings)).add(c); p.setXYZ(i, q.x, q.y, q.z); }
  }
  g.computeVertexNormals();
  return g;
}
const tube = (points, r, seg = 48) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p))), seg, r, 10, false);

const canvasTexture = (w, h, draw) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};

/** Soft folds in cloth, as a height picture. */
function folds() {
  const t = canvasTexture(512, 512, (g, w, h) => {
    g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); g.filter = 'blur(7px)';
    for (let i = 0; i < 70; i += 1) {
      const x = (Math.sin(i * 91.7) * 0.5 + 0.5) * w, y = (Math.sin(i * 37.3 + 2) * 0.5 + 0.5) * h, len = 60 + (i * 29) % 130, lean = (Math.sin(i * 5.1)) * 70;
      g.strokeStyle = i % 2 ? 'rgba(255,255,255,.34)' : 'rgba(0,0,0,.4)'; g.lineWidth = 5 + (i % 5) * 3;
      g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + lean, y + len / 2, x + lean * 0.4, y + len); g.stroke();
    }
    g.filter = 'none';
    for (let y = 0; y < h; y += 3) { g.fillStyle = `rgba(${y % 2 ? 255 : 0},${y % 2 ? 255 : 0},${y % 2 ? 255 : 0},.05)`; g.fillRect(0, y, w, 1); }
  });
  t.colorSpace = THREE.NoColorSpace; return t;
}

/** A scrub top painted flat, front in the middle: V neck, seams, one chest pocket with Narcan in it. */
function scrubs({ cloth, dark, skin, neckV }) {
  return canvasTexture(2048, 1024, (g, w, h) => {
    const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, cloth); f.addColorStop(1, dark); g.fillStyle = f; g.fillRect(0, 0, w, h);
    const m = w / 2, top = h * 0.085;
    // Skin above the collar all round, and the V at the front
    g.fillStyle = skin; g.fillRect(0, 0, w, top);
    const V = () => { g.beginPath(); g.moveTo(m - w * 0.17, top - 4); g.quadraticCurveTo(m - w * 0.1, h * 0.17, m, h * neckV); g.quadraticCurveTo(m + w * 0.1, h * 0.17, m + w * 0.17, top - 4); };
    V(); g.closePath(); g.fill();
    g.strokeStyle = dark; g.lineWidth = 26; V(); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 2; g.setLineDash([7, 6]); g.save(); g.translate(0, 17); V(); g.stroke(); g.restore(); g.setLineDash([]);
    g.strokeStyle = dark; g.lineWidth = 20; g.beginPath(); g.moveTo(0, top); g.lineTo(m - w * 0.17, top); g.moveTo(m + w * 0.17, top); g.lineTo(w, top); g.stroke();
    // Side seams
    g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 4; [0.25, 0.75].forEach(x => { g.beginPath(); g.moveTo(w * x, h * 0.2); g.lineTo(w * x, h); g.stroke(); });
    // Pocket on the wearer's left chest
    const px = m + w * 0.075, py = h * 0.335, pw = w * 0.085, ph = h * 0.16;
    g.fillStyle = 'rgba(0,0,0,.13)'; g.fillRect(px, py, pw, ph); g.strokeStyle = 'rgba(0,0,0,.38)'; g.lineWidth = 4; g.strokeRect(px, py, pw, ph); g.fillStyle = dark; g.fillRect(px, py, pw, 15);
    g.fillStyle = '#f2f2ee'; g.fillRect(px + 34, py - 34, 26, 36); g.fillRect(px + 24, py - 6, 46, 8); g.fillStyle = '#e2527d'; g.fillRect(px + 34, py - 34, 26, 9); // the spray, nozzle up
    g.fillStyle = 'rgba(255,255,255,.9)'; g.font = '700 27px "Bricolage Grotesque Variable", system-ui'; g.textAlign = 'center'; g.fillText('NARCAN', px + pw / 2, py + 62);
    g.fillStyle = 'rgba(255,255,255,.55)'; g.font = '600 19px "Bricolage Grotesque Variable", system-ui'; g.fillText('READY2RESPOND', px + pw / 2, py + 92);
  });
}

function dressed(rows, { swell, cloth, dark, skin, neckV, name, arm }) {
  const group = new THREE.Group(), bump = folds();
  const fabric = extra => new THREE.MeshPhysicalMaterial({ roughness: 0.86, bumpMap: bump, bumpScale: 5, sheen: 0.6, sheenRoughness: 0.5, sheenColor: new THREE.Color(cloth), side: THREE.DoubleSide, ...extra });
  const flesh = new THREE.MeshPhysicalMaterial({ color: skin, roughness: 0.56, clearcoat: 0.08, side: THREE.DoubleSide });
  group.add(new THREE.Mesh(torso(rows, { swell }), fabric({ map: scrubs({ cloth, dark, skin, neckV }) })));
  const steel = new THREE.MeshStandardMaterial({ color: '#cfd6dc', metalness: 0.95, roughness: 0.22 });
  for (const s of [-1, 1]) {
    const w = arm.at, p = [[s * w, 0.65, -0.01], [s * (w + 0.1), 0.42, -0.01], [s * (w + 0.135), 0.08, 0.0], [s * (w + 0.12), -0.3, 0.07], [s * (w + 0.09), -0.78, 0.16]];
    group.add(new THREE.Mesh(limb(p, k => mix(arm.r, arm.r * 0.62, k ** 0.8)), flesh));
    // The sleeve: looser than the arm, open at the bottom
    const sleeve = [[s * (w - 0.07), 0.7, -0.015], p[0], p[1], [s * (w + 0.128), 0.2, -0.005]];
    group.add(new THREE.Mesh(limb(sleeve, k => arm.r * (k < 0.12 ? 0.72 + k * 3.2 : mix(1.1, 1.22, k))), fabric({ color: cloth })));
  }
  // Stethoscope round the neck
  const d = through(rows, 0.45)[1] + swell * 0.55, rubber = new THREE.MeshStandardMaterial({ color: '#15181c', roughness: 0.42 });
  const L = [[-0.13, 0.86, -0.1], [-0.19, 0.83, 0.05], [-0.19, 0.66, d * 0.92], [-0.16, 0.42, d + 0.045], [-0.1, 0.2, d + 0.03]];
  const R = [[-0.13, 0.86, -0.1], [0, 0.89, -0.15], [0.13, 0.86, -0.1], [0.19, 0.82, 0.05], [0.185, 0.66, d * 0.92], [0.15, 0.4, d + 0.045], [0.12, 0.26, d + 0.035]];
  group.add(new THREE.Mesh(tube(L, 0.0125), rubber), new THREE.Mesh(tube(R, 0.0125), rubber));
  const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.056, 0.026, 40), steel); bell.position.set(-0.095, 0.16, d + 0.03); bell.rotation.x = Math.PI / 2 - 0.12; group.add(bell);
  [[0.1, 0.2], [0.14, 0.2]].forEach(([x, y]) => { const e = new THREE.Mesh(tube([[0.12, 0.26, d + 0.035], [x, y, d + 0.034]], 0.007, 8), steel); group.add(e); });
  // Badge
  const badge = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.2, 0.008), new THREE.MeshStandardMaterial({ roughness: 0.4, map: canvasTexture(300, 400, (g, w, h) => {
    g.fillStyle = '#f4f3ee'; g.fillRect(0, 0, w, h); g.fillStyle = '#0c0d0b'; g.fillRect(0, 0, w, 104); g.textAlign = 'center';
    g.fillStyle = '#ff8a1f'; g.font = '400 62px "Sedgwick Ave Display", cursive'; g.fillText('NarcanNET', w / 2, 74);
    g.fillStyle = '#111'; g.font = '800 78px "Bricolage Grotesque Variable", system-ui'; g.fillText('NURSE', w / 2, 212); g.font = '600 50px "Bricolage Grotesque Variable", system-ui'; g.fillText(name, w / 2, 282);
    for (let i = 0; i < 34; i += 1) g.fillRect(36 + i * 7, 322, i % 3 ? 3 : 5, 48);
  }) }));
  badge.position.set(-0.17, -0.06, through(rows, -0.06)[1] + 0.03); badge.rotation.x = -0.05; group.add(badge);
  return group;
}

const xray = (color, power, strength, side = THREE.FrontSide) => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side,
  uniforms: { color: { value: new THREE.Color(color) }, power: { value: power }, strength: { value: strength }, scan: { value: 0 } },
  vertexShader: 'varying vec3 n; varying vec3 v; varying float y; void main(){ y = position.y; vec4 p = modelViewMatrix * vec4(position,1.); n = normalize(normalMatrix * normal); v = normalize(-p.xyz); gl_Position = projectionMatrix * p; }',
  fragmentShader: 'uniform vec3 color; uniform float power, strength, scan; varying vec3 n; varying vec3 v; varying float y; void main(){ float f = pow(1. - abs(dot(normalize(n), normalize(v))), power); float s = smoothstep(.05, 0., abs(y - scan)); gl_FragColor = vec4(color * (f + s * .35) * strength, 1.); }',
});

function member() {
  const g = new THREE.Group(), skin = xray('#3fa9ff', 1.9, 1.05), bone = xray('#d6efff', 0.75, 0.85), faint = xray('#4a8cff', 1.3, 0.42);
  g.add(new THREE.Mesh(torso(BODY.him), skin));
  const head = [[1.62, 0.02, 0.02, 0.0], [1.6, 0.1, 0.12, 0], [1.53, 0.165, 0.2, 0], [1.42, 0.19, 0.225, 0.0], [1.3, 0.185, 0.215, 0.01], [1.18, 0.165, 0.19, 0.025], [1.09, 0.125, 0.15, 0.04], [1.03, 0.08, 0.1, 0.05], [1.0, 0.03, 0.04, 0.05]];
  g.add(new THREE.Mesh(torso(head, { rings: 60 }), skin));
  for (const s of [-1, 1]) {
    g.add(new THREE.Mesh(limb([[s * 0.46, 0.66, 0], [s * 0.57, 0.42, 0], [s * 0.61, 0.05, 0], [s * 0.6, -0.35, 0.05], [s * 0.58, -0.85, 0.1]], k => mix(0.13, 0.07, k)), skin));
    g.add(new THREE.Mesh(limb([[s * 0.5, 0.68, 0], [s * 0.6, 0.1, 0], [s * 0.59, -0.1, 0]], k => 0.024 + 0.014 * Math.abs(k - 0.5) * 2, { seg: 14 }), bone));
    g.add(new THREE.Mesh(tube([[s * 0.03, 0.74, 0.15], [s * 0.2, 0.775, 0.13], [s * 0.34, 0.76, 0.03], [s * 0.45, 0.735, -0.02]], 0.017), bone));
    for (let i = 0; i < 11; i += 1) { // ribs: round from the spine, falling, then up again to the breastbone
      const y = 0.72 - i * 0.078, k = Math.sin(((i + 1.6) / 12.5) * Math.PI), w = 0.2 + 0.19 * k, d = 0.12 + 0.085 * k, reach = i < 7 ? 1 : 0.8 - (i - 7) * 0.13, pts = [];
      for (let q = 0; q <= 14; q += 1) { const u = (q / 14) * reach, a = Math.PI * (1 - u * 0.96); pts.push([s * Math.sin(a) * w + s * 0.022, y - Math.sin(u * Math.PI * 0.8) * 0.13 + (u > 0.8 ? (u - 0.8) * 0.22 : 0), Math.cos(a) * d]); }
      g.add(new THREE.Mesh(tube(pts, 0.0115, 36), bone));
    }
  }
  const lungs = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 30), faint); m.position.set(s * 0.17, 0.42, 0.0); m.scale.set(0.135, 0.28, 0.12); g.add(m); return m; });
  g.add(new THREE.Mesh(tube([[0, 0.69, 0.19], [0, 0.5, 0.21], [0, 0.34, 0.205]], 0.026), bone));
  for (let i = 0; i < 20; i += 1) { const v = new THREE.Mesh(new THREE.CylinderGeometry(0.036 + i * 0.0009, 0.038 + i * 0.0009, 0.05, 14), bone); v.position.set(0, 0.98 - i * 0.082, -0.13 + 0.03 * Math.sin(i * 0.42)); g.add(v); }
  const heart = new THREE.Mesh(new THREE.SphereGeometry(0.105, 40, 30), new THREE.MeshBasicMaterial({ color: '#ff3b2f', transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
  const p = heart.geometry.attributes.position;
  for (let i = 0; i < p.count; i += 1) { const y = p.getY(i) / 0.105; p.setXYZ(i, p.getX(i) * (0.72 + 0.32 * y) - y * 0.018, p.getY(i) * 1.18, p.getZ(i) * 0.8); }
  heart.position.set(0.045, 0.4, 0.08); heart.rotation.z = 0.5; g.add(heart);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ blending: THREE.AdditiveBlending, depthWrite: false, map: canvasTexture(128, 128, q => { const f = q.createRadialGradient(64, 64, 0, 64, 64, 64); f.addColorStop(0, 'rgba(255,70,45,.9)'); f.addColorStop(0.35, 'rgba(255,50,40,.28)'); f.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = f; q.fillRect(0, 0, 128, 128); }) }));
  halo.position.copy(heart.position); g.add(halo);
  let beat = 0;
  return { group: g, update(dt, time, bpm) {
    beat = (beat + (dt * bpm) / 60) % 1;
    const k = Math.exp(-(((beat - 0.1) / 0.06) ** 2)) + 0.5 * Math.exp(-(((beat - 0.32) / 0.07) ** 2));
    heart.scale.setScalar(1 + k * 0.13); halo.scale.setScalar(0.42 + k * 0.36);
    const breath = Math.sin(time * (bpm < 50 ? 0.75 : 1.5)); lungs.forEach(l => l.scale.set(0.135 + breath * 0.007, 0.28 + breath * 0.012, 0.12 + breath * 0.01));
    skin.uniforms.scan.value = 1.7 - ((time * 0.4) % 1) * 2.8;
    g.rotation.y = Math.sin(time * 0.4) * 0.55;
  } };
}

/** Start drawing into two canvases. `live()` returns { bpm } each time. */
export function startFigures({ user, nurses, live }) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { return { stop() {} }; }
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const A = new THREE.Scene(), body = member(); A.add(body.group);
  const camA = new THREE.PerspectiveCamera(28, 1, 0.1, 20); camA.position.set(0, 0.46, 4.9); camA.lookAt(0, 0.46, 0);

  const B = new THREE.Scene();
  const her = dressed(BODY.her, { swell: 0.075, cloth: '#1f8f8a', dark: '#125a59', skin: '#8d5a3f', neckV: 0.25, name: 'Rosa', arm: { at: 0.375, r: 0.088 } });
  const him = dressed(BODY.him, { swell: 0.018, cloth: '#2c3f78', dark: '#1a274f', skin: '#c08a68', neckV: 0.22, name: 'Marcus', arm: { at: 0.445, r: 0.112 } });
  her.position.set(-0.66, 0, 0); him.position.set(0.68, 0, -0.08); B.add(her, him);
  const light = (color, power, x, y, z) => { const l = new THREE.DirectionalLight(color, power); l.position.set(x, y, z); B.add(l); };
  light('#fff1dc', 2.6, -2.5, 2.6, 3.4); light('#b9e6ff', 2.6, 3.2, 1.4, -2.2); light('#ff9ad0', 1.3, -3.4, 0.6, -2); B.add(new THREE.HemisphereLight('#a9b8d6', '#15120f', 0.7));
  const camB = new THREE.PerspectiveCamera(24, 1, 0.1, 20); camB.position.set(0, 0.32, 5.1); camB.lookAt(0, 0.22, 0);

  const views = [
    { canvas: user, scene: A, camera: camA, update: (dt, t) => body.update(dt, t, live().bpm) },
    { canvas: nurses, scene: B, camera: camB, update: (dt, t) => { her.rotation.y = 0.22 + Math.sin(t * 0.45) * 0.2; him.rotation.y = -0.24 + Math.sin(t * 0.4 + 1) * 0.2; const k = 1 + Math.sin(t * 1.5) * 0.004; her.scale.set(k, 1, k); him.scale.set(k, 1, k); } },
  ].map(v => ({ ...v, g: v.canvas.getContext('2d'), last: performance.now() }));
  let raf = 0, turn = 0;
  // One small picture every other frame, in turn: the film and the map need the rest of the graphics chip.
  let skip = false;
  const frame = now => {
    raf = requestAnimationFrame(frame);
    skip = !skip; if (skip) return;
    const v = views[turn = (turn + 1) % views.length], box = v.canvas.getBoundingClientRect(); if (box.width < 4) return;
    const r = Math.min(devicePixelRatio || 1, 1.5), w = Math.round(box.width * r), h = Math.round(box.height * r);
    if (v.canvas.width !== w || v.canvas.height !== h) { v.canvas.width = w; v.canvas.height = h; }
    const size = renderer.getSize(new THREE.Vector2()); if (size.x < w || size.y < h) renderer.setSize(Math.max(size.x, w), Math.max(size.y, h), false);
    v.update(Math.min(0.1, (now - v.last) / 1000), now / 1000); v.last = now;
    v.camera.aspect = w / h; v.camera.updateProjectionMatrix();
    renderer.setViewport(0, 0, w, h); renderer.setScissor(0, 0, w, h); renderer.setScissorTest(true); renderer.clear(); renderer.render(v.scene, v.camera);
    v.g.clearRect(0, 0, w, h); v.g.drawImage(renderer.domElement, 0, renderer.domElement.height - h, w, h, 0, 0, w, h);
  };
  raf = requestAnimationFrame(frame);
  return { stop() {
    cancelAnimationFrame(raf);
    views.forEach(v => v.scene.traverse(o => { o.geometry?.dispose(); [o.material].flat().forEach(m => { m?.map?.dispose(); m?.bumpMap?.dispose(); m?.dispose(); }); }));
    renderer.dispose(); renderer.forceContextLoss();
  } };
}
