/**
 * The large pictures the puzzles are made of. Four tell the founder's story, with the drawings and the words of the
 * classic page, over moving fire. The fifth is a board where people say goodbye. The people on it are made up, and it
 * says so: the founder's own friends are named on the classic page, never here.
 */
import dentist from '../art/dentist.svg?raw';
import aftermath from '../art/aftermath.svg?raw';
import refills from '../art/refills.svg?raw';
import athlete from '../art/athlete.svg?raw';

export const SCENES = [
  { art: dentist, words: 'Seventeen. A toothache. Sixty Vicodin, no questions asked.' },
  { art: aftermath, words: 'OxyContin hit the streets of Philly.' },
  { art: refills, words: 'Fentanyl came around, and everybody started dying.' },
  { art: athlete, words: 'Everybody tried to outrun it. Nobody made it.' },
  { board: true },
];
export const FACES_LOST = 8, FACES_GOODBYE = 8;
const LOST = [['Maya', 12], ['Jonah', 15], ['Tia', 17], ['Eli', 14], ['Sofia', 13], ['Andre', 16], ['Grace', 17], ['Noah', 12]];
const NEWS = ['ONE PILL. TWELVE YEARS OLD.', 'AN EMPTY DESK IN HOMEROOM', 'IT WAS NOT WHAT THEY SAID IT WAS', 'THE FOURTH ONE ON OUR BLOCK'];
const NOTES = ['I still set your plate.', 'Save me a seat, kid.', 'Your bike is still on the porch.', 'You were so loved.', 'Love you, little man.', 'I kept your jersey.'];
const TAG = '"Sedgwick Ave Display", cursive', PRESS = '"Big Shoulders Stencil Display", Georgia, serif';

/** The drawings without the lettering on the clothes. */
const plain = svg => svg.replace(/<text[\s\S]*?<\/text>/g, '');

// ── Fire: flames that rise, curl and tear, in one small picture shared by whichever scene is showing ──
const FIRE = `precision highp float; varying vec2 q; uniform float t, wide;
  float h(vec2 p){ vec3 a = fract(vec3(p.xyx) * .1031); a += dot(a, a.yzx + 33.33); return fract((a.x + a.y) * a.z); } // steady for large p: a coarser one tears into squares
  float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
  float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 5; i++) { v += a * n(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.; a *= .5; } return v; }
  void main(){
    vec2 p = vec2(q.x * wide, q.y); float c = 0.; vec3 col = vec3(.035, .012, .008) + vec3(.16, .035, .01) * pow(1. - q.y, 2.);
    for (int k = 0; k < 2; k++) {
      float s = k == 0 ? 2.1 : 3.6, sp = k == 0 ? .5 : .85; vec2 u = vec2(p.x * s + float(k) * 9., p.y * s * .62 - t * sp);
      vec2 w = vec2(fbm(u + vec2(0., -t * .22)), fbm(u + 5.2)); float f = fbm(u + (w - .5) * 1.9);
      float reach = .52 + .4 * n(vec2(p.x * 1.3 + float(k) * 4., t * .22));
      c = max(c, smoothstep(.0, .62, f * 1.5 - .3 - p.y / reach * (.5 + .18 * float(k))));
    }
    col = mix(col, vec3(.62, .07, .01), smoothstep(.02, .3, c)); col = mix(col, vec3(1., .33, .02), smoothstep(.24, .58, c)); col = mix(col, vec3(1., .6, .13), smoothstep(.55, .92, c)); col = mix(col, vec3(1., .84, .45), smoothstep(.93, 1., c) * .6);
    vec2 e = vec2(p.x * 16. + sin(t * .6 + q.y * 5.) * .6, q.y * 12. - t * 1.3); vec2 id = floor(e); float r = h(id); // sparks
    col += vec3(1., .5, .12) * smoothstep(.09, .0, length(fract(e) - vec2(.3 + .4 * r, .5))) * step(.93, r) * (1. - q.y);
    gl_FragColor = vec4(col, 1.);
  }`;
function createFire() {
  const canvas = document.createElement('canvas'); let g = null, at = {}, seen = -1;
  const start = () => {
    g = canvas.getContext('webgl', { preserveDrawingBuffer: true, antialias: false }); if (!g) return false;
    const p = g.createProgram();
    [[g.VERTEX_SHADER, 'attribute vec2 a; varying vec2 q; void main(){ q = a * .5 + .5; gl_Position = vec4(a, 0., 1.); }'], [g.FRAGMENT_SHADER, FIRE]].forEach(([type, src]) => { const s = g.createShader(type); g.shaderSource(s, src); g.compileShader(s); g.attachShader(p, s); });
    g.linkProgram(p); g.useProgram(p);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
    at = { t: g.getUniformLocation(p, 't'), wide: g.getUniformLocation(p, 'wide') }; return true;
  };
  return { canvas, draw(ms, wide) {
    if (seen < 0 && !start()) { seen = 0; }
    if (!g || ms === seen) return canvas; seen = ms;
    const w = Math.round(wide > 1 ? 460 : 260), h = Math.round(w / wide); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    g.viewport(0, 0, w, h); g.uniform1f(at.t, (ms / 1000) % 900); g.uniform1f(at.wide, wide); g.drawArrays(g.TRIANGLES, 0, 3); return canvas;
  } };
}

/** Words set in lines no wider than `w`. */
export function linesOf(g, text, w) {
  const out = []; let line = '';
  for (const word of text.split(' ')) { const next = line ? `${line} ${word}` : word; if (line && g.measureText(next).width > w) { out.push(line); line = word; } else line = next; }
  return line ? [...out, line] : out;
}

/** What lies over the fire in a story scene: the drawing, and its words. */
function storyLayer(g, w, h, img, words) {
  const wide = w > h * 1.15, s = wide ? h * 0.86 : Math.min(w * 1.02, h * 0.5), x = wide ? w * 0.6 - s / 2 + w * 0.06 : (w - s) / 2, y = wide ? h * 0.08 : h * 0.19;
  g.save(); g.shadowColor = 'rgba(0,0,0,.75)'; g.shadowBlur = h * 0.03; g.drawImage(img, x, y, s, s); g.restore();
  // Close up, a tall screen shows only the middle, so its words stay narrower.
  let px = h * (wide ? 0.084 : 0.046); const room = wide ? w * 0.36 : w * 0.62; g.font = `${px}px ${TAG}`;
  let lines = linesOf(g, words, room); while (lines.some(l => g.measureText(l).width > room) || lines.length > 5) { px *= 0.92; g.font = `${px}px ${TAG}`; lines = linesOf(g, words, room); }
  g.fillStyle = '#fff3e2'; g.shadowColor = 'rgba(0,0,0,.9)'; g.shadowBlur = px * 0.35; g.textBaseline = 'top';
  const top = wide ? h * 0.19 : h * 0.68; g.textAlign = wide ? 'left' : 'center';
  lines.forEach((l, i) => g.fillText(l, wide ? w * 0.08 : w / 2, top + i * px * 1.02));
}

/** The board: photographs, headlines and notes pinned to dark wood, with the candles' fire below. */
function boardLayer(g, w, h, faces) {
  const wide = w > h, cols = wide ? 4 : 2, rows = 8 / cols, rnd = i => { const v = Math.sin(i * 91.7 + 3.1) * 43758.5; return v - Math.floor(v); };
  const wood = g.createLinearGradient(0, 0, 0, h); wood.addColorStop(0, '#1d100a'); wood.addColorStop(0.72, 'rgba(38,20,11,.97)'); wood.addColorStop(0.86, 'rgba(24,11,6,.6)'); wood.addColorStop(1, 'rgba(20,9,5,0)');
  g.fillStyle = wood; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(160,92,50,.09)'; for (let i = 0; i < 70; i += 1) { g.lineWidth = 0.6 + rnd(i) * 1.6; g.beginPath(); const y = rnd(i + 9) * h * 0.86; g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + rnd(i) * 14, w * 0.6, y - rnd(i + 3) * 14, w, y + 4); g.stroke(); }
  const title = h * (wide ? 0.088 : 0.05); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffd3a1'; g.font = `${title}px ${TAG}`; g.fillText('Rest in peace, kid', w / 2, title * 0.95);
  const top = title * 1.85, cw = w / cols, ch = (h * (wide ? 0.86 : 0.88) - top) / rows, pin = (x, y, r) => { g.fillStyle = '#c4622a'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.arc(x - r * 0.3, y - r * 0.35, r * 0.3, 0, 7); g.fill(); };
  const sheet = (x, y, sw, sh, tilt, fill, draw) => { g.save(); g.translate(x, y); g.rotate(tilt); g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = h * 0.018; g.shadowOffsetY = h * 0.006; g.fillStyle = fill; g.fillRect(-sw / 2, -sh / 2, sw, sh); g.shadowColor = 'transparent'; draw(); pin(0, -sh / 2 + sh * 0.035, h * 0.007); g.restore(); };
  LOST.forEach(([name, age], i) => {
    const c = i % cols, r = Math.floor(i / cols), ph = Math.min(ch * 0.92, cw * 0.86), pw = ph * 0.72, side = (c + r) % 2 ? -1 : 1, x = cw * (c + 0.5) - side * (cw - pw) * 0.47, y = top + ch * (r + 0.5);
    const lean = (rnd(i + 40) - 0.5) * 0.09, nw = (cw - pw) * 0.94, nx = cw * (c + 0.5) + side * pw * 0.5;
    // Beside each photograph, a headline or a note
    if (i % 2 === (r % 2)) sheet(nx, y - ph * 0.12, nw, ph * 0.52, -lean * 1.2, '#ddd2b8', () => { g.fillStyle = '#1c140e'; let px = ph * 0.13; g.font = `700 ${px}px ${PRESS}`; let l = linesOf(g, NEWS[(i >> 1) % 4], nw * 0.86); while (l.length * px > ph * 0.36 || l.some(t => g.measureText(t).width > nw * 0.88)) { px *= 0.93; g.font = `700 ${px}px ${PRESS}`; l = linesOf(g, NEWS[(i >> 1) % 4], nw * 0.86); } l.forEach((t, k) => g.fillText(t, 0, -ph * 0.15 + k * px * 1.02)); g.fillStyle = 'rgba(28,20,14,.4)'; for (let k = 0; k < 4; k += 1) g.fillRect(-nw * 0.42, ph * 0.13 + k * ph * 0.028, nw * (k === 3 ? 0.5 : 0.84), ph * 0.008); });
    else sheet(nx, y + ph * 0.1, nw * 0.94, ph * 0.42, -lean * 1.4, i % 3 ? '#f0dfb4' : '#cfe3ea', () => { g.fillStyle = '#2a1a22'; let px = ph * 0.125; g.font = `${px}px ${TAG}`; let l = linesOf(g, NOTES[i % 6], nw * 0.8); while (l.length * px > ph * 0.34) { px *= 0.93; g.font = `${px}px ${TAG}`; l = linesOf(g, NOTES[i % 6], nw * 0.8); } l.forEach((t, k) => g.fillText(t, 0, (k - (l.length - 1) / 2) * px * 1.05)); });
    sheet(x, y, pw, ph, lean, '#f3eee2', () => { const m = pw * 0.06, iw = pw - m * 2, ih = ph * 0.78, f = faces[i], fk = Math.max(iw / f.naturalWidth, ih / f.naturalHeight), sw = iw / fk, sh = ih / fk; g.drawImage(f, (f.naturalWidth - sw) / 2, 0, sw, sh, -iw / 2, -ph / 2 + m, iw, ih); g.fillStyle = '#20130d'; g.font = `${ph * 0.12}px ${TAG}`; g.fillText(`${name}, ${age}`, 0, ph * 0.4); });
  });
  g.fillStyle = '#ffe3c4'; g.shadowColor = '#000'; g.shadowBlur = 10; g.font = `600 ${Math.max(15, h * 0.021)}px "Bricolage Grotesque Variable", system-ui`; g.fillText('Simulated: these faces, names and headlines are made up.', w / 2, h * 0.965);
}

/** get(no, w, h, ms): scene `no` drawn for this moment, or null until its pictures have loaded. */
export function createScenes(loaded) {
  const fire = createFire(), layers = new Map(), out = new Map(), svgs = new Map();
  const pick = no => ((no % SCENES.length) + SCENES.length) % SCENES.length;
  function layerOf(no, w, h) {
    const key = `${no}|${w}|${h}`; if (layers.has(key)) return layers.get(key);
    const scene = SCENES[no];
    if (!svgs.has(no) && scene.art) svgs.set(no, URL.createObjectURL(new Blob([plain(scene.art)], { type: 'image/svg+xml' })));
    const imgs = scene.board ? LOST.map((_, i) => loaded(`memorial/l${i + 1}.webp`)) : [loaded(svgs.get(no))];
    if (imgs.some(i => !i) || (document.fonts && document.fonts.status !== 'loaded')) return null;
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); if (!g) return null;
    if (scene.board) boardLayer(g, w, h, imgs); else storyLayer(g, w, h, imgs[0], scene.words);
    layers.set(key, c); if (layers.size > 4) layers.delete(layers.keys().next().value); return c;
  }
  return {
    count: SCENES.length, isBoard: no => Boolean(SCENES[pick(no)].board),
    get(no, W, H, ms) {
      const n = pick(no), k = Math.min(devicePixelRatio || 1, 1440 / Math.max(W, H)), w = Math.round(W * k), h = Math.round(H * k), layer = layerOf(n, w, h); if (!layer) return null;
      let s = out.get(n); if (s && s.at === ms && s.c.width === w) return s.c;
      if (!s) { s = { c: document.createElement('canvas'), at: -1 }; out.set(n, s); if (out.size > 2) out.delete(out.keys().next().value); }
      if (s.c.width !== w || s.c.height !== h) { s.c.width = w; s.c.height = h; }
      const g = s.c.getContext('2d'); s.at = ms;
      g.imageSmoothingQuality = 'low'; g.drawImage(fire.draw(ms, w / h), 0, 0, w, h); g.drawImage(layer, 0, 0); return s.c;
    },
  };
}
