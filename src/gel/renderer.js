import {
  DataTexture, DataUtils, GLSL3, HalfFloatType, LinearFilter, Mesh, OrthographicCamera,
  PlaneGeometry, RawShaderMaterial, RGBAFormat, RGFormat, Scene, Vector2, Vector3, Vector4, WebGLRenderer,
} from 'three';
import { sceneAt, span } from '../timeline.js';
import { distanceField } from './distance.js';
import { gelAt, iconFit } from './geometry.js';
import { MAX_DENTS } from './ripple.js';
import { fragmentShader, MAX_BEADS, vertexShader } from './shader.js';

const QUALITY = {
  full: { pixelRatio: 2, beads: 24, split: 1 },
  light: { pixelRatio: 1.25, beads: 10, split: 0 },
};
const FIELD = 384;        // distance texture size: fine enough for fingers, noses and laces
const DRAWN = FIELD * 2;  // artwork is measured at twice that, then averaged down
const PAINTED = 1024;     // the clothes, faces and shoes are drawn this many pixels across

async function draw(svg, size = DRAWN) {
  svg.setAttribute('width', size);
  svg.setAttribute('height', size);
  const image = new Image();
  image.src = `data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(svg))}`;
  await image.decode();
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.drawImage(image, 0, 0, size, size);
  return context.getImageData(0, 0, size, size).data;
}

async function measure(svg, keep) {
  const copy = svg.cloneNode(true);
  for (const id of ['figure', 'props', 'paint']) if (id !== keep) copy.querySelector(`#${id}`)?.remove();
  if (!copy.querySelector(`#${keep}`)) return null;
  const data = await draw(copy);
  const alpha = new Uint8ClampedArray(DRAWN * DRAWN);
  for (let i = 0; i < alpha.length; i++) alpha[i] = data[i * 4 + 3];
  return distanceField(alpha, DRAWN, DRAWN);
}

/** Average down to texture size, then soften: pixel steps would show up as ridges in the gloss. */
function settle(field) {
  let out = new Float32Array(FIELD * FIELD);
  for (let y = 0; y < FIELD; y++) for (let x = 0; x < FIELD; x++) {
    const i = y * 2 * DRAWN + x * 2;
    out[y * FIELD + x] = (field[i] + field[i + 1] + field[i + DRAWN] + field[i + DRAWN + 1]) / 4 / DRAWN;
  }
  for (const step of [1, FIELD, 1, FIELD]) {
    const from = out;
    out = from.map((d, i) => ((from[i - step] ?? d) + 2 * d + (from[i + step] ?? d)) / 4);
  }
  return out;
}

/**
 * The clothes: #paint drawn alone, in colour. It is masked by the body, so the body moves into <defs>,
 * where the mask can still use it but it is not drawn itself.
 */
async function paintTexture(svg) {
  let pixels = new Uint8Array(4), size = 1;
  if (svg?.querySelector('#paint')) {
    const copy = svg.cloneNode(true);
    copy.querySelector('#props')?.remove();
    const defs = copy.querySelector('defs') ?? copy.insertBefore(document.createElementNS(copy.namespaceURI, 'defs'), copy.firstChild);
    defs.append(copy.querySelector('#figure'));
    pixels = new Uint8Array(await draw(copy, PAINTED));
    // Premultiplied, so smoothing between pixels never darkens the edges of a colour.
    for (let i = 0; i < pixels.length; i += 4) for (let k = 0; k < 3; k++) pixels[i + k] = Math.round(pixels[i + k] * pixels[i + 3] / 255);
    size = PAINTED;
  }
  const texture = new DataTexture(pixels, size, size, RGBAFormat);
  texture.minFilter = texture.magFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

/** SVG artwork to a shape texture (red is distance to #figure, green to #props, in box widths) and a paint texture. */
async function artTextures(url) {
  const pixels = new Uint16Array(FIELD * FIELD * 2).fill(DataUtils.toHalfFloat(4));
  let svg = null;
  if (url) {
    const response = await fetch(url, { signal: AbortSignal.timeout(15_000) });
    if (!response.ok) throw new Error(`Artwork did not load: ${url}`);
    svg = new DOMParser().parseFromString(await response.text(), 'image/svg+xml').documentElement;
    const fields = [await measure(svg, 'figure'), await measure(svg, 'props')];
    fields.forEach((field, channel) => {
      if (!field) return;
      settle(field).forEach((d, i) => { pixels[i * 2 + channel] = DataUtils.toHalfFloat(d); });
    });
  }
  const shape = new DataTexture(pixels, FIELD, FIELD, RGFormat, HalfFloatType);
  shape.minFilter = shape.magFilter = LinearFilter;
  shape.needsUpdate = true;
  return [shape, await paintTexture(svg)];
}

export async function createGel(canvas, { quality = 'full', shapes, onLost, adaptive = true, splatter = true,
  moving = !matchMedia('(prefers-reduced-motion: reduce)').matches }) {
  const level = QUALITY[quality];
  const art = await Promise.all(
    ['drop', 'dentist', 'aftermath', 'refills', 'athlete'].map(name => artTextures(shapes[name])));
  const textures = art.map(([shape]) => shape), paints = art.map(([, paint]) => paint);
  const renderer = new WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });
  const lost = event => { event.preventDefault(); onLost?.(); };
  canvas.addEventListener('webglcontextlost', lost);

  const value = v => ({ value: v });
  const uniforms = {
    uView: value(new Vector2()), uPixelRatio: value(1), uTime: value(0), uGloss: value(0), uHalo: value(0),
    uSplit: value(level.split), uDisc: value(new Vector3()), uDrop: value(new Vector4()), uDropShape: value(1),
    uMove: value(moving ? 1 : 0), uSkin: value(0), uRim: value(0), uBlend: value(1), uUnit: value(1), uOpening: value(1),
    uPinch: value(new Vector2()), uNeck: value(new Vector4()), uNeckR: value(0),
    uBeads: value(Array.from({ length: MAX_BEADS }, () => new Vector3())), uTails: value(Array.from({ length: MAX_BEADS }, () => new Vector2())), uBeadCount: value(0),
    uFlood: value(new Vector4()), uFigure: value(new Vector3()), uChapter: value(0), uMorph: value(0),
    uDistortion: value(0), uDents: value(Array.from({ length: MAX_DENTS }, () => new Vector4())), uDentCount: value(0),
    tDrop: value(textures[0]), tOne: value(textures[1]), tTwo: value(textures[2]),
    tThree: value(textures[3]), tFour: value(textures[4]),
    pOne: value(paints[1]), pTwo: value(paints[2]), pThree: value(paints[3]), pFour: value(paints[4]),
  };
  const material = new RawShaderMaterial({ glslVersion: GLSL3, uniforms, vertexShader: `in vec3 position;\n${vertexShader}`, fragmentShader, depthTest: false });
  const geometry = new PlaneGeometry(2, 2);
  const mesh = new Mesh(geometry, material);
  mesh.frustumCulled = false;
  const scene = new Scene().add(mesh);
  const camera = new OrthographicCamera();

  let view = { width: 1, height: 1 }, resolution = 1, last = null, frames = 0, spent = 0;

  function applySize() {
    const ratio = Math.min(window.devicePixelRatio || 1, level.pixelRatio) * resolution;
    renderer.setPixelRatio(ratio);
    renderer.setSize(view.width, view.height, false);
    uniforms.uPixelRatio.value = canvas.height / view.height;
    uniforms.uView.value.set(view.width, view.height);
  }

  /** Lower the resolution when frames run slow. It never changes what is drawn. */
  function watchSpeed() {
    const now = performance.now(), took = last === null ? 0 : now - last;
    last = now;
    if (took <= 0 || took > 200) return;
    spent += took;
    if (++frames < 45) return;
    if (spent / frames > 24 && resolution > 0.6) {
      resolution = Math.max(0.6, resolution * 0.8);
      applySize();
    }
    frames = spent = 0;
  }

  let broken = false;
  renderer.debug.onShaderError = () => { broken = true; };

  const gel = {
    resize(next) { view = { ...next }; applySize(); },
    render(p, seconds, dents = []) {
      const s = sceneAt(p), g = gelAt(p, view, level.beads), u = uniforms;
      const { scale } = iconFit(p, view);
      u.uTime.value = seconds;
      // Flat like the printed logo at both ends of the story, glossy in between.
      u.uGloss.value = s.chapter === 5 ? 1 - s.reform : span(p, 0.015, 0.07);
      u.uHalo.value = (150 + 120 * s.wordmark) * scale;
      u.uDisc.value.set(g.disc.x, g.disc.y, g.disc.r);
      // Once the fire has landed, the jelly drop is gone: it became the fire.
      u.uDrop.value.set(g.drop.x, !splatter && p >= 0.15 ? -1e4 : g.drop.y, g.drop.rx, g.drop.ry);
      u.uDropShape.value = g.dropShape;
      // The film only exists while the drop is pushing on the rim.
      u.uSkin.value = p > 0.085 ? g.skin - (1 - span(p, 0.085, 0.105)) * 78 * scale : -1e4;
      u.uRim.value = g.rim;
      u.uBlend.value = g.blend;
      u.uUnit.value = 78 * scale;
      u.uOpening.value = p < 0.25 ? 1 : 0;
      u.uPinch.value.set(g.pinch.y, g.pinch.amount);
      u.uNeckR.value = g.neck ? g.neck.r : 0;
      if (g.neck) u.uNeck.value.set(g.neck.x0, g.neck.y0, g.neck.x1, g.neck.y1);
      // With the fire burst running, it replaces the jelly beads.
      u.uBeadCount.value = splatter && s.impact > 0 ? g.beads.length : 0;
      g.beads.forEach((b, i) => { u.uBeads.value[i].set(b.x, b.y, b.r); u.uTails.value[i].set(b.tx, b.ty); });
      u.uFlood.value.set(g.flood.x, g.flood.y, g.flood.r, g.flood.hole);
      u.uFigure.value.set(g.figure.x, g.figure.y, g.figure.size);
      u.uChapter.value = s.chapter;
      u.uMorph.value = s.morph;
      u.uDistortion.value = s.distortion;
      u.uDentCount.value = dents.length;
      dents.forEach((d, i) => u.uDents.value[i].set(d.x, d.y, d.amount, d.age));
      renderer.render(scene, camera);
      if (adaptive) watchSpeed();
    },
    dispose() {
      canvas.removeEventListener('webglcontextlost', lost);
      [...textures, ...paints].forEach(t => t.dispose());
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };

  // Compile now, so a graphics driver that rejects the shader is found before anything is shown.
  gel.render(0, 0);
  if (broken) {
    gel.dispose();
    throw new Error('The gel shader did not compile on this device.');
  }
  last = null;
  return gel;
}
