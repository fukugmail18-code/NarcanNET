// The relays in 3D: city blocks of red brick buildings, all one height and packed wall to wall like Philly rowhomes,
// with black trim, matte black roofs, lit windows, glowing relay beacons and light running along the streets.
// The walls, roofs, beacons and street lights take any colour: see `set` at the end, and look.js for the choices.
// Every wall is cut off at its building's current height and the roof rides on top of the cut, so each one
// goes up brick by brick. All of it is drawn here: no models or pictures are loaded.
import {
  ACESFilmicToneMapping, AdditiveBlending, Box3, BoxGeometry, CanvasTexture, Color, DirectionalLight, DoubleSide, DynamicDrawUsage,
  EdgesGeometry, Fog, HalfFloatType, HemisphereLight, InstancedBufferAttribute, InstancedMesh, LineBasicMaterial, LineSegments,
  Matrix4, Mesh, MeshBasicMaterial, MeshDepthMaterial, MeshStandardMaterial, PCFShadowMap, PerspectiveCamera, PlaneGeometry,
  RGBADepthPacking, Raycaster, RepeatWrapping, SRGBColorSpace, Scene, Vector2, Vector3, WebGLRenderTarget, WebGLRenderer,
} from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { HIDDEN_BLOCK, HOME, STREET, SUNK, cityPlan, noise, riseAt } from './logic.js';
import { CITY } from './look.js';
import { addTraffic } from './traffic.js';

const NIGHT = '#0A0708', H = HOME.height, VARIANTS = 4;
const box = (w, h, d, x = 0, y = 0, z = 0) => new BoxGeometry(w, h, d).translate(x, y, z);

// ---------------------------------------------------------------- painted textures
function sheet(w, h, paint, { color = true } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  paint(canvas.getContext('2d'), w, h);
  const texture = new CanvasTexture(canvas);
  if (color) texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}
/** Paint over a sheet made earlier. */
function repaint(texture, paint) {
  paint(texture.image.getContext('2d'), texture.image.width, texture.image.height);
  texture.needsUpdate = true;
}

/** How each wall is laid: the size of one piece, the joint round it, and how much the pieces differ. */
const LAID = {
  brick: { w: 46, h: 17, joint: 1.5, vary: 1 }, painted: { w: 46, h: 17, joint: 1, vary: 0.2, flush: true }, long: { w: 98, h: 12, joint: 1.5, vary: 1 },
  stone: { w: 86, h: 44, joint: 2.5, vary: 1.2 }, siding: { w: 2048, h: 24, joint: 1.5, vary: 0.25 }, stucco: { w: 2048, h: 2048, joint: 0, vary: 0, rough: true },
};
/** Every piece of a wall: each(x, y, w, h, n, m) with two repeatable 0..1 numbers for its shade. */
function lay({ w, h, joint }, W, T, seed, each) {
  for (let r = 0; r * h < T; r++) for (let i = -1; i * w < W; i++) {
    each(i * w + (r % 2 ? w / 2 : 0) + joint, r * h + joint, w - joint * 2, h - joint * 2, noise(r * 57 + i * 11 + seed * 401), noise(r * 13 + i * 7 + seed));
  }
}
const speckle = (g, W, T, count, seed, shade) => {
  for (let i = 0; i < count; i++) { g.fillStyle = shade(noise(i * 3 + seed)); const s = 1 + 3 * noise(i * 7 + seed); g.fillRect(noise(i * 5 + seed) * W, noise(i * 11 + seed + 0.5) * T, s, s); }
};

/** One brick front: the colour, the bumps (mortar and window recesses) and the lit windows. */
function front(variant) {
  const W = 512, T = 1024, COLS = 3, FLOORS = 6;
  const base = T / FLOORS, bay = W / COLS;
  const windows = [];
  for (let f = 0; f < FLOORS; f++) for (let c = 0; c < COLS; c++) {
    const door = f === 0 && c === variant % COLS;
    const w = door ? 66 : 58, h = door ? 128 : 94;
    windows.push({
      x: c * bay + (bay - w) / 2, y: T - f * base - (door ? h : h + 34), w, h, door,
      lit: !door && noise(variant * 97 + f * 13 + c * 5) > 0.6, warm: noise(variant * 31 + f * 7 + c),
    });
  }
  const paintMap = ({ color, texture }) => g => {
    const { h, s, l } = new Color(color).getHSL({}, SRGBColorSpace), laid = LAID[texture];
    const shade = (dh, ds, dl) => `hsl(${h * 360 + dh} ${Math.max(0, s * 100 + (s > 0.03 ? ds : 0))}% ${l * 100 + dl}%)`;
    g.fillStyle = laid.flush ? shade(0, 0, -l * 25) : `hsl(${h * 360} ${s * 72}% ${Math.min(12, l * 60)}%)`; g.fillRect(0, 0, W, T);
    lay(laid, W, T, variant, (x, y, w, t, n, m) => { g.fillStyle = shade((n - 0.5) * 7 * laid.vary, (n - 0.5) * 14 * laid.vary, (m - 0.5) * 13 * laid.vary); g.fillRect(x, y, w, t); });
    if (laid.rough) speckle(g, W, T, 9000, variant, n => shade(0, 0, (n - 0.5) * 9));
    for (const o of windows) {
      // Marble lintel and sill, black frame, dark glass: the rowhome front.
      g.fillStyle = '#A79A90'; g.fillRect(o.x - 9, o.y - 17, o.w + 18, 13);
      if (!o.door) g.fillRect(o.x - 7, o.y + o.h + 3, o.w + 14, 8);
      g.fillStyle = '#050404'; g.fillRect(o.x - 4, o.y - 4, o.w + 8, o.h + 8);
      g.fillStyle = o.door ? '#1C0F0E' : '#11141A'; g.fillRect(o.x + 3, o.y + 3, o.w - 6, o.h - 6);
      g.fillStyle = '#050404'; g.fillRect(o.x, o.y + o.h * 0.48, o.w, 5);
    }
  };
  const paintBump = ({ texture }) => g => {
    g.fillStyle = '#555'; g.fillRect(0, 0, W, T);
    lay(LAID[texture], W, T, variant, (x, y, w, t) => { g.fillStyle = '#BBB'; g.fillRect(x, y, w, t); });
    if (LAID[texture].rough) speckle(g, W, T, 9000, variant, n => (n > 0.5 ? '#DDD' : '#8A8A8A'));
    for (const o of windows) {
      g.fillStyle = '#FFF'; g.fillRect(o.x - 9, o.y - 17, o.w + 18, 13);
      g.fillStyle = '#000'; g.fillRect(o.x, o.y, o.w, o.h);
    }
  };
  const map = sheet(W, T, paintMap(CITY.walls)), bump = sheet(W, T, paintBump(CITY.walls), { color: false });
  const light = sheet(W, T, g => {
    g.fillStyle = '#000'; g.fillRect(0, 0, W, T);
    for (const o of windows) {
      if (!o.lit && !o.door) continue;
      const glass = g.createLinearGradient(0, o.y, 0, o.y + o.h);
      glass.addColorStop(0, o.warm > 0.5 ? '#FFC98A' : '#FFE3BC'); glass.addColorStop(1, '#A8511C');
      g.fillStyle = glass;
      if (o.door) g.fillRect(o.x + 6, o.y + 5, o.w - 12, 18);
      else { g.fillRect(o.x + 4, o.y + 4, o.w - 8, o.h * 0.48 - 6); g.fillRect(o.x + 4, o.y + o.h * 0.48 + 7, o.w - 8, o.h * 0.52 - 11); }
    }
  });
  return { map, bump, light, paint(walls) { repaint(map, paintMap(walls)); repaint(bump, paintBump(walls)); } };
}

/** A roof covering in greys, to be tinted: the same picture gives the colour and the bumps. */
const paintRoof = texture => (g, W, T) => {
  const grey = l => `hsl(0 0% ${l}%)`;
  g.fillStyle = grey(86); g.fillRect(0, 0, W, T);
  if (texture === 'gravel') speckle(g, W, T, 7000, 3, n => grey(45 + n * 55));
  else speckle(g, W, T, 2500, 3, n => grey(83 + n * 6));
  if (texture === 'tar') for (let i = 0; i < 5; i++) { g.fillStyle = grey(76 + 14 * noise(i + 2)); g.fillRect(0, i * T / 5, W, T / 5 - 3); g.fillStyle = grey(30); g.fillRect(0, (i + 1) * T / 5 - 4, W, 4); }
  if (texture === 'pavers') for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) { g.fillStyle = grey(30); g.fillRect(x * W / 6, y * T / 6, W / 6, T / 6); g.fillStyle = grey(72 + 24 * noise(x * 7 + y * 31)); g.fillRect(x * W / 6 + 2, y * T / 6 + 2, W / 6 - 4, T / 6 - 4); }
  if (texture === 'metal') for (let i = 0; i < 9; i++) { g.fillStyle = grey(40); g.fillRect(i * W / 9, 0, 3, T); g.fillStyle = grey(100); g.fillRect(i * W / 9 + 3, 0, 5, T); }
};

/** A soft strip of light: brightest along the middle, gone at the edges (and at the ends for a streak). */
const glowStrip = ends => sheet(128, 64, (g, w, h) => {
  const image = g.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const across = 1 - Math.abs((y + 0.5) / h * 2 - 1), along = ends ? Math.sin(Math.PI * (x + 0.5) / w) : 1;
    const v = 255 * across ** 3 * along ** 2, at = (y * w + x) * 4;
    image.data[at] = image.data[at + 1] = image.data[at + 2] = v; image.data[at + 3] = 255;
  }
  g.putImageData(image, 0, 0);
});

// ---------------------------------------------------------------- walls that stop at the height built so far
/** `aRise` is each building's (height built, heat): nothing is drawn above the height, and the cut glows with the heat. */
function cutAtHeight(material, { lit = true, street = null } = {}) {
  material.onBeforeCompile = shader => {
    if (lit) shader.uniforms.uStreet = street;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec2 aRise; varying vec2 vRise; varying float vUp;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRise = aRise; vUp = (instanceMatrix * vec4(transformed, 1.0)).y;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec2 vRise; varying float vUp;${lit ? ' uniform vec3 uStreet;' : ''}`)
      .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vUp > vRise.x) discard;');
    if (lit) {
      shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * uStreet * 0.6 * exp(-vUp * 1.9);
        totalEmissiveRadiance += vec3(3.2, 1.0, 0.22) * vRise.y * exp(-(vRise.x - vUp) * 11.0);`);
    }
  };
  material.customProgramCacheKey = () => `cut-${lit}`;
  return material;
}

/** Start the city on `canvas`. Throws if the browser has no WebGL 2. `rich` adds bloom and finer shadows. */
export function startCity(canvas, { rich = true } = {}) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;

  const scene = new Scene(), camera = new PerspectiveCamera(20, 1, 1, 160);
  scene.background = new Color(NIGHT);
  scene.fog = new Fog(NIGHT, 44, 74);
  const plan = cityPlan(), { homes, streets } = plan;

  scene.add(new HemisphereLight('#C9CEE0', '#4A2A24', 1.5));
  const moon = new DirectionalLight('#FFF1E8', 3.4);
  moon.position.set(-9, 17, 15);
  moon.castShadow = true;
  moon.shadow.mapSize.setScalar(rich ? 2048 : 1024);
  Object.assign(moon.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, near: 1, far: 60 });
  moon.shadow.bias = -0.0006; moon.shadow.normalBias = 0.03;
  scene.add(moon);

  // ---- buildings
  // The street lights' colour, as it falls on the foot of every wall.
  const street = { value: new Color(1, 0.4, 0.2) }, fronts = [];
  const rises = [];
  const instanced = (geometry, material, list, { cut = false } = {}) => {
    const mesh = new InstancedMesh(geometry, material, list.length);
    mesh.frustumCulled = false; mesh.castShadow = mesh.receiveShadow = true;
    mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    if (cut) {
      const attribute = new InstancedBufferAttribute(new Float32Array(list.length * 2), 2);
      attribute.setUsage(DynamicDrawUsage);
      geometry.setAttribute('aRise', attribute);
      mesh.customDepthMaterial = cutAtHeight(new MeshDepthMaterial({ depthPacking: RGBADepthPacking }), { lit: false });
      const at = new Matrix4();
      list.forEach((h, i) => mesh.setMatrixAt(i, at.makeTranslation(h.x, 0, h.z)));
      rises.push({ attribute, list });
    }
    scene.add(mesh);
    return mesh;
  };
  for (let v = 0; v < VARIANTS; v++) {
    const list = homes.filter(h => h.variant === v), face = front(v), { map, bump, light } = face;
    fronts.push(face);
    const material = new MeshStandardMaterial({ map, bumpMap: bump, bumpScale: 2.2, emissiveMap: light, emissive: '#FFFFFF', emissiveIntensity: 1.15, roughness: 0.82 });
    instanced(box(HOME.width, H, HOME.depth, 0, H / 2, 0), cutAtHeight(material, { street }), list, { cut: true });
  }
  // The black outline: posts up every corner and bands round the first floor, then a black cornice and parapet.
  const black = { color: '#070506', roughness: 0.5, metalness: 0.2 }, hw = HOME.width / 2, hd = HOME.depth / 2;
  const posts = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => box(0.1, H, 0.1, a * hw, H / 2, b * hd));
  instanced(mergeGeometries([...posts, box(HOME.width + 0.05, 0.06, HOME.depth + 0.05, 0, H / 6, 0), box(HOME.width + 0.1, 0.12, HOME.depth + 0.1, 0, 0.06, 0)]),
    cutAtHeight(new MeshStandardMaterial(black), { street }), homes, { cut: true });
  const roofs = instanced(mergeGeometries([
    box(HOME.width + 0.12, 0.16, HOME.depth + 0.12, 0, -0.06, 0), box(HOME.width + 0.2, 0.05, HOME.depth + 0.2, 0, 0.04, 0),
    ...[-1, 1].map(s => box(0.07, 0.18, HOME.depth + 0.08, s * hw, 0.13, 0)), ...[-1, 1].map(s => box(HOME.width + 0.08, 0.18, 0.07, 0, 0.13, s * hd)),
  ]), new MeshStandardMaterial({ color: '#080607', roughness: 0.6 }), homes);
  // The covering: matte, so the moon does not shine on it. What stands on a roof is painted to match.
  const roofPicture = sheet(256, 256, paintRoof(CITY.roofs.texture));
  const roofMaterial = new MeshStandardMaterial({ map: roofPicture, bumpMap: roofPicture, bumpScale: 1.5, color: CITY.roofs.color, roughness: 1 });
  const onRoof = new MeshStandardMaterial({ color: CITY.roofs.color, roughness: 1 });
  const decks = instanced(box(HOME.width - 0.08, 0.02, HOME.depth - 0.08, 0, 0.075, 0), roofMaterial, homes);
  // The founder took the relay lights off the roofs: every roof gets a stair hatch instead.
  const plain = homes, beacons = [];
  // Rooftops: a stair hatch on most, a glass relay beacon on the rest. Only one block keeps its chimneys, painted to
  // match the roof: on the dev server its first four open the wall colours, and the next four the street lights.
  const stacked = homes.slice(HIDDEN_BLOCK * 6, HIDDEN_BLOCK * 6 + 6).filter((h, i) => i % 3 < 2);
  const chimneys = instanced(mergeGeometries([box(0.17, 0.5, 0.26, -hw + 0.2, 0.3, -hd + 0.4), box(0.17, 0.5, 0.26, -hw + 0.2, 0.3, hd - 0.4)]),
    onRoof, stacked);
  const hatches = instanced(mergeGeometries([box(0.42, 0.26, 0.5, 0.18, 0.19, 0.1), box(0.3, 0.12, 0.3, 0.2, 0.12, -0.5)]),
    onRoof, plain);
  const lampMaterial = new MeshBasicMaterial();
  const lamps = instanced(box(0.62, 0.1, 0.68, 0, 0.16, 0), lampMaterial, beacons);
  const glassMaterial = new MeshBasicMaterial({ transparent: true, opacity: 0.22, blending: AdditiveBlending, depthWrite: false, side: DoubleSide });
  const glass = instanced(box(0.86, 0.46, 0.94, 0, 0.35, 0), glassMaterial, beacons);
  lamps.castShadow = glass.castShadow = false;
  const rimMaterial = new LineBasicMaterial(), rimShape = new EdgesGeometry(box(0.86, 0.46, 0.94, 0, 0.35, 0));
  const rims = beacons.map(() => {
    const rim = new LineSegments(rimShape, rimMaterial);
    scene.add(rim);
    return rim;
  });

  // ---- ground, pavements and streets
  const slabs = sheet(512, 512, (g, w) => {
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      const l = 8 + noise(x * 7 + y * 31) * 5;
      g.fillStyle = `hsl(12 12% ${l}%)`; g.fillRect(x * w / 8, y * w / 8, w / 8, w / 8);
    }
    g.strokeStyle = '#050303'; g.lineWidth = 3;
    for (let i = 0; i <= 8; i++) { g.strokeRect(i * w / 8, -5, 0, w + 10); g.strokeRect(-5, i * w / 8, w + 10, 0); }
  });
  slabs.wrapS = slabs.wrapT = RepeatWrapping; slabs.repeat.set(14, 14);
  const ground = new Mesh(new PlaneGeometry(130, 130).rotateX(-Math.PI / 2), new MeshStandardMaterial({ map: slabs, roughness: 0.55, metalness: 0.25 }));
  ground.receiveShadow = true;
  scene.add(ground);
  const kerbs = new Mesh(mergeGeometries(plan.blocks.map(b => box(b.w + 0.5, 0.07, b.d + 0.5, b.x, 0.035, b.z))), new MeshStandardMaterial({ color: '#2A2022', roughness: 0.7 }));
  kerbs.receiveShadow = true;
  scene.add(kerbs);

  const flat = (length, width, s, y) => {
    const g = new PlaneGeometry(length, width).rotateX(-Math.PI / 2);
    if (s.along === 'z') g.rotateY(Math.PI / 2);
    return s.along === 'z' ? g.translate(s.at, y, 0) : g.translate(0, y, s.at);
  };
  const additive = (map, color) => new MeshBasicMaterial({ map, color, transparent: true, blending: AdditiveBlending, depthWrite: false });
  const haloMaterial = additive(glowStrip(false), '#FFF'), coreMaterial = new MeshBasicMaterial({ transparent: true });
  scene.add(new Mesh(mergeGeometries(streets.map(s => flat(s.length, STREET * 1.15, s, 0.02))), haloMaterial));
  scene.add(new Mesh(mergeGeometries(streets.map(s => flat(s.length, 0.055, s, 0.03))), coreMaterial));
  const nodeMaterial = new MeshBasicMaterial({ transparent: true });
  const crossings = streets.filter(s => s.along === 'z').flatMap(a => streets.filter(s => s.along === 'x').map(b => box(0.2, 0.05, 0.2, a.at, 0.05, b.at)));
  scene.add(new Mesh(mergeGeometries(crossings), nodeMaterial));
  const streakMaterial = additive(glowStrip(true), '#FFF');
  const streaks = streets.flatMap((s, i) => [0, 1].map(k => {
    const mesh = new Mesh(new PlaneGeometry(2.6, 0.34).rotateX(-Math.PI / 2), streakMaterial);
    if (s.along === 'z') mesh.rotation.y = Math.PI / 2;
    scene.add(mesh);
    return { mesh, s, from: noise(i * 3 + k * 17), speed: (k ? -1 : 1) * (0.035 + 0.03 * noise(i + k * 9)) };
  }));

  // ---- each block's coloured underline: a glowing band round its foot, so the blocks make up boxes round Philly.
  const UNDERLINES = ['#3DEBC4', '#FF7A1F', '#89CFF0', '#FF4FA8', '#B6FF3B', '#FFC15A'];
  const underlineMaterials = UNDERLINES.map(c => new MeshBasicMaterial({ color: new Color(c).multiplyScalar(2.2), transparent: true, opacity: 0, depthWrite: false }));
  UNDERLINES.forEach((_, k) => {
    const mine = plan.blocks.filter((b, i) => (i + Math.floor(i / 7)) % UNDERLINES.length === k);
    if (!mine.length) return;
    const t = 0.09, pad = 0.32;
    const bands = mine.flatMap(b => {
      const w = b.w + pad * 2, d = b.d + pad * 2;
      return [box(w, 0.012, t, b.x, 0.075, b.z - d / 2), box(w, 0.012, t, b.x, 0.075, b.z + d / 2), box(t, 0.012, d, b.x - w / 2, 0.075, b.z), box(t, 0.012, d, b.x + w / 2, 0.075, b.z)];
    });
    const mesh = new Mesh(mergeGeometries(bands), underlineMaterials[k]);
    mesh.renderOrder = 2;
    scene.add(mesh);
  });

  const traffic = addTraffic(scene, plan);

  // ---- colours
  const white = new Color('#FFF'), lamp = new Color();
  /** `to` becomes `color` at `level` times its strength, `pale` of the way to white first: lights are whitest in the middle. */
  const glow = (to, color, level, pale = 0) => to.set(color).lerp(white, pale).multiplyScalar(level);
  const shown = structuredClone(CITY);
  function set(look) {
    const { walls, roofs: cover, lamps: beacon, streets: strip } = look;
    if (walls.color !== shown.walls.color || walls.texture !== shown.walls.texture) fronts.forEach(f => f.paint(walls));
    if (cover.texture !== shown.roofs.texture) repaint(roofPicture, paintRoof(cover.texture));
    roofMaterial.color.set(cover.color); onRoof.color.set(cover.color);
    roofMaterial.metalness = cover.texture === 'metal' ? 0.55 : 0; roofMaterial.roughness = cover.texture === 'metal' ? 0.45 : 1;
    glow(lamp, beacon.color, 2.3 * beacon.level); glow(glassMaterial.color, beacon.color, beacon.level); glow(rimMaterial.color, beacon.color, 1.9 * beacon.level, 0.2);
    glow(haloMaterial.color, strip.color, 0.75 * strip.level); glow(coreMaterial.color, strip.color, 2.6 * strip.level);
    glow(nodeMaterial.color, strip.color, 4 * strip.level, 0.4); glow(streakMaterial.color, strip.color, 5 * strip.level, 0.3);
    glow(street.value, strip.color, strip.level, 0.16);
    Object.assign(shown, structuredClone(look));
  }
  set(CITY);

  // ---- picture
  let composer = null;
  if (rich) {
    composer = new EffectComposer(renderer, new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: 4 }));
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new UnrealBloomPass(new Vector2(1, 1), 0.2, 0.45, 1));
    composer.addPass(new OutputPass());
  }
  let width = 0, height = 0, builtTo = -1;
  // Slow machines: after a run of slow frames, draw fewer pixels, then drop the bloom.
  let easier = 0, slow = 0, lastFrame = 0;
  const target = new Vector3(0, 1.2, 0), at = new Matrix4(), hidden = new Matrix4().makeScale(0, 0, 0), spot = new Vector3();
  const ray = new Raycaster(), spot2 = new Vector2(), bounds = new Box3(), low = new Vector3(), high = new Vector3();

  function size() {
    const r = canvas.getBoundingClientRect(), w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
    if (w === width && h === height) return;
    width = w; height = h;
    const ratio = Math.min(easier ? 1 : rich ? 1.75 : 1.5, window.devicePixelRatio || 1);
    renderer.setPixelRatio(ratio); renderer.setSize(w, h, false);
    composer?.setPixelRatio(ratio); composer?.setSize(w, h);
    camera.aspect = w / h;
  }

  function build(progress) {
    if (progress === builtTo) return;
    builtTo = progress;
    const tops = new Map(homes.map(h => [h, riseAt(h, progress) * H]));
    for (const { attribute, list } of rises) {
      list.forEach((h, i) => { const top = tops.get(h); attribute.setXY(i, top >= H ? H + 1 : top > 0 ? top : -1, top > 0 && top < H ? 1 : 0); });
      attribute.needsUpdate = true;
    }
    const ride = (mesh, list, done = 0) => {
      list.forEach((h, i) => { const top = tops.get(h); mesh.setMatrixAt(i, top > done ? at.makeTranslation(h.x, top, h.z) : hidden); });
      mesh.instanceMatrix.needsUpdate = true;
    };
    // A sunk building keeps its black roof showing at ground level: only the walls go under.
    const keep = (mesh, list) => {
      list.forEach((h, i) => mesh.setMatrixAt(i, at.makeTranslation(h.x, Math.max(0.04, tops.get(h)), h.z)));
      mesh.instanceMatrix.needsUpdate = true;
    };
    keep(roofs, homes); keep(decks, homes);
    // What stands on the roof goes on once the roof is at its height.
    for (const [mesh, list] of [[chimneys, plain], [hatches, plain], [lamps, beacons], [glass, beacons]]) ride(mesh, list, H * 0.995);
    rims.forEach((rim, i) => { const h = beacons[i]; rim.visible = tops.get(h) > H * 0.995; rim.position.set(h.x, H, h.z); });
    renderer.shadowMap.needsUpdate = true;
  }

  return {
    /** Draw one frame. `progress` 0..1 is how much of the city is built; the streets light up first. */
    render(seconds, progress) {
      const now = performance.now(), took = now - lastFrame;
      lastFrame = now;
      // A gap of a quarter second or more is a hidden tab or a pause, not a slow frame.
      if (took < 250) slow = took > 26 ? slow + 1 : Math.max(0, slow - 1);
      if (slow > 30 && easier < 2) { easier++; slow = 0; width = 0; }
      size(); build(progress);
      const on = Math.min(1, progress / SUNK);
      haloMaterial.opacity = coreMaterial.opacity = nodeMaterial.opacity = on;
      streakMaterial.opacity = on;
      underlineMaterials.forEach(m => { m.opacity = on; });
      for (const { mesh, s, from, speed } of streaks) {
        const p = ((((from + seconds * speed) % 1) + 1) % 1 - 0.5) * s.length;
        if (s.along === 'z') mesh.position.set(s.at, 0.06, p); else mesh.position.set(p, 0.06, s.at);
      }
      const pulse = 1 + 0.18 * Math.sin(seconds * 1.7);
      lampMaterial.color.copy(lamp).multiplyScalar(pulse);
      traffic.move(seconds);
      // The camera swings in a little as the city goes up, then barely drifts. Narrow boxes stand further back.
      const turn = Math.PI / 4 + 0.16 * (1 - progress) + 0.012 * Math.sin(seconds * 0.25), away = 50 * Math.max(1, 1.15 / camera.aspect);
      const tilt = 0.66;
      camera.position.set(target.x + Math.sin(turn) * Math.cos(tilt) * away, target.y + Math.sin(tilt) * away, target.z + Math.cos(turn) * Math.cos(tilt) * away);
      camera.lookAt(target); camera.updateProjectionMatrix();
      scene.fog.near = away - 2; scene.fog.far = away + 25;
      if (composer && easier < 2) composer.render(); else renderer.render(scene, camera);
    },
    /** Where a building's roof is on the canvas, in CSS pixels. */
    roofOf(home) {
      spot.set(home.x, H + 0.3, home.z).project(camera);
      return [(spot.x + 1) / 2 * width, (1 - spot.y) / 2 * height];
    },
    /** A building's roof on the canvas as its four corners, in CSS pixels, at the roof's height for `progress`. */
    roofCorners(home, progress = builtTo) {
      const y = Math.max(0.04, riseAt(home, progress) * H) + 0.1;
      return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => {
        spot.set(home.x + a * (hw + 0.06), y, home.z + b * (hd + 0.06)).project(camera);
        return [(spot.x + 1) / 2 * width, (1 - spot.y) / 2 * height];
      });
    },
    /** The city's plan: its homes and blocks. */
    plan,
    /** Change the colours and textures: a whole `city` look from look.js. */
    set,
    /**
     * What is hidden at a point on the canvas (CSS pixels): { kind: 'walls' | 'streets' } for a chimney, or
     * { kind: 'window', col, row } for a window on the right-hand side of `home`'s block. Null for anything else.
     */
    hiddenAt(x, y, home) {
      if (builtTo < 0.995) return null;
      ray.setFromCamera(spot2.set((x / width) * 2 - 1, 1 - (y / height) * 2), camera);
      const far = (min, max) => (ray.ray.intersectBox(bounds.set(min, max), spot) ? spot.distanceTo(camera.position) : Infinity);
      let wall = Infinity, hit = null, on = null;
      for (const b of plan.blocks) {
        const d = far(low.set(b.x - b.w / 2, 0, b.z - b.d / 2), high.set(b.x + b.w / 2, H, b.z + b.d / 2));
        if (d < wall) { wall = d; hit = spot.clone(); on = b; }
      }
      // A little bigger than they look, so they are easy to click.
      const pad = 0.07;
      for (const [i, h] of stacked.entries()) for (const s of [-1, 1]) {
        const cx = h.x - hw + 0.2, cz = h.z + s * (hd - 0.4);
        if (far(low.set(cx - 0.085 - pad, H, cz - 0.13 - pad), high.set(cx + 0.085 + pad, H + 0.55 + pad, cz + 0.13 + pad)) < wall) return { kind: i % 2 ? 'streets' : 'walls' };
      }
      if (!on || Math.abs(home.x - on.x) > on.w / 2 || Math.abs(home.z - on.z) > on.d / 2 || hit.x < on.x + on.w / 2 - 0.01) return null;
      const part = v => Math.min(5, Math.max(0, Math.floor(v * 6)));
      return { kind: 'window', col: part((on.z + on.d / 2 - hit.z) / on.d), row: part((H - hit.y) / H) };
    },
    dispose() {
      scene.traverse(o => { o.geometry?.dispose(); if (o.material) { for (const k of ['map', 'bumpMap', 'emissiveMap']) o.material[k]?.dispose(); o.material.dispose(); } });
      composer?.dispose(); renderer.dispose();
    },
  };
}
