/**
 * The wall behind the whole site: glossy dark glass, with one long channel of light folding back and forth between
 * rounded panels. Thin lines glow along both banks of the channel; each panel ends in a bar of hot light, and what lies
 * under the bar shines in a second colour. It is our own drawing, made here by arithmetic: no picture is loaded.
 *
 * It is painted once per size and colour (a graphics program that runs for one frame, then lets go), so it costs
 * nothing while the page moves. The dimmer is a plain brightness filter. A soft gleam drifts across it (wall.css).
 * The same drawing, small, is handed to the page as --wall-img, for boxes that wear it.
 */
import './wall.css';
import { WALLS } from './walls.js';

const VERT = 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }';
const frag = n => `precision highp float;
uniform vec2 res; uniform float unit, wide; uniform vec3 line, hot, fill, sheen, base;
const float R = .085, W1 = .021, W2 = .05;
float hash(float x){ return fract(sin(x * 91.7) * 43758.5453); }
float seg(vec2 p, vec2 a, vec2 b){ vec2 q = p - a, d = b - a; return length(q - d * clamp(dot(q, d) / max(dot(d, d), 1e-6), 0., 1.)); }
// Heights of the folds: uneven, and the same in every column, so a panel runs on into the next column's without a seam.
float level(float k){ return k * .272 + (hash(k * 3.1 + 1.) - .5) * .1 - .15; }
void main(){
  vec2 p = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y) / unit; // 1 = the height of the wall, y down
  float cw = wide / ${n.toFixed(1)}, c = floor(p.x / cw), d = 9., above = -1., below = 2., id = 0., dir;
  for (int i = -1; i <= 1; i++) {
    float col = c + float(i), x0 = col * cw + W2, x1 = (col + 1.) * cw - W2;
    for (int k = 0; k < 6; k++) {
      float y = level(float(k)), yn = level(float(k + 1)); dir = mod(float(k) + mod(col, 2.), 2.);
      d = min(d, seg(p, vec2(x0 + R, y), vec2(x1 - R, y)));
      // The turn at one end: two quarter circles and the straight between them.
      float side = dir < .5 ? 1. : -1., xe = dir < .5 ? x1 : x0, cx = xe - side * R;
      vec2 a = p - vec2(cx, y + R), b = p - vec2(cx, yn - R);
      if (a.x * side > 0. && a.y < 0.) d = min(d, abs(length(a) - R));
      if (b.x * side > 0. && b.y > 0.) d = min(d, abs(length(b) - R));
      d = min(d, seg(p, vec2(xe, y + R), vec2(xe, yn - R)));
      if (i == 0) { if (y < p.y && y > above) { above = y; id = float(k) + (col - (dir < .5 ? 1. : 0.)) * 9.; } // the two halves of one panel share a number
        if (y >= p.y && y < below) below = y; }
    }
  }
  float px = 1.2 / unit, tall = max(.02, below - above - 2. * W2), v = (p.y - above - W2) / tall;
  float inside = smoothstep(W2 - px, W2 + px, d), room = max(0., d - W2);
  // The bar of light across the panel, curling up where it meets the walls.
  float at = .62 + hash(id + 2.) * .14, lift = .3 * exp(-room / .02), bar = (v + lift - at) * tall, lit = step(.3, hash(id + 5.));
  float edge = smoothstep(0., .035, room);
  vec3 col = base;
  // The panel: its colour gathers toward the bar; past it, the second colour, fading down.
  float over = exp(min(bar, 0.) * 9.), up = smoothstep(0., -.24, bar);
  vec3 rest = fill * (.2 + .26 * exp(-room * 26.));
  vec3 body = mix(rest, fill * (.16 + .5 * over + .3 * exp(-room * 26.)) * mix(1., .55, up), lit);
  vec3 deep = sheen * exp(-max(bar, 0.) * 15.) * .72 + base;
  body = mix(body, deep, smoothstep(-.001, .004, bar) * lit);
  body += line * .34 * exp(-abs(bar) * (bar > 0. ? 120. : 46.)) * edge * lit;
  col = mix(col, body, inside);
  float glow = exp(-abs(bar) * 260.) * 1.25 + exp(-abs(bar) * 90.) * .5;
  col += (hot * glow + line * exp(-abs(bar) * (bar > 0. ? 110. : 34.)) * .3) * inside * lit * mix(.35, 1., edge);
  // The channel: glossy, a little of the panel's colour caught in the middle of it.
  col += fill * (1. - inside) * (.12 + .32 * exp(-d * d * 5200.));
  // Lines of light on both banks, brighter where the light comes from: above left, and by the bars.
  float key = .5 + .5 * sin(p.x * 2.3 + p.y * 3.1 + c * 1.7), breath = .34 + .86 * key * key;
  float l1 = abs(d - W1), l2 = abs(d - W2);
  float thin1 = smoothstep(px * 1.5, 0., l1), thin2 = smoothstep(px * 1.7, 0., l2);
  col += mix(line, hot, .35 + .4 * key) * (thin1 * .75 + thin2 * .95) * breath;
  col += line * (exp(-l1 * 210.) * .3 + exp(-l2 * 120.) * .32 + exp(-l2 * 34.) * .075) * breath;
  // The gloss: a long soft reflection over everything, and the corners falling away.
  float gloss = exp(-pow((p.x * .55 + p.y - .42) * 3.2, 2.)) * .05;
  col += (hot * .5 + line * .5) * gloss;
  vec2 m = gl_FragCoord.xy / res - .5; col *= 1. - dot(m, m) * .7;
  col = col / (1. + max(max(col.r, col.g), col.b) * .16);
  gl_FragColor = vec4(pow(max(col, 0.), vec3(.92)) + (hash(dot(gl_FragCoord.xy, vec2(.137, .731))) - .5) / 160., 1.);
}`;
const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);

/** Paint the wall onto a 2D canvas, w × h dots. False when the machine has no graphics program for it. */
export function drawWall(canvas, w, h, colors) {
  canvas.width = w; canvas.height = h;
  const g = canvas.getContext('2d'); if (!g) return false;
  const pad = document.createElement('canvas'); pad.width = w; pad.height = h;
  let gl = null; try { gl = pad.getContext('webgl', { preserveDrawingBuffer: true, antialias: false }); } catch { /* none */ }
  if (!gl) {
    const f = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h) * 0.7); f.addColorStop(0, colors.fill); f.addColorStop(1, colors.base);
    g.fillStyle = f; g.fillRect(0, 0, w, h); return false;
  }
  const columns = Math.max(1, Math.round((w / h) / 0.62)), program = gl.createProgram();
  for (const [type, text] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, frag(columns)]]) {
    const s = gl.createShader(type); gl.shaderSource(s, text); gl.compileShader(s); gl.attachShader(program, s);
    if (import.meta.env?.DEV && !gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error('wall:', gl.getShaderInfoLog(s));
  }
  gl.linkProgram(program); gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(program, 0, 'p'); const at = gl.getAttribLocation(program, 'p'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  const u = n => gl.getUniformLocation(program, n);
  gl.viewport(0, 0, w, h); gl.uniform2f(u('res'), w, h); gl.uniform1f(u('unit'), h); gl.uniform1f(u('wide'), w / h);
  for (const k of ['line', 'hot', 'fill', 'sheen', 'base']) gl.uniform3fv(u(k), rgb(colors[k]));
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  g.drawImage(pad, 0, 0);
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return true;
}

const swatches = {};
/** A small picture of a wall colour, for the studio. */
export function wallSwatch(id) {
  if (!swatches[id]) { const c = document.createElement('canvas'); drawWall(c, 132, 164, WALLS[id]); swatches[id] = c.toDataURL('image/jpeg', 0.86); }
  return swatches[id];
}

/** Put the wall behind the page and keep it matched to the look. */
export function mountWall(store) {
  const holder = document.createElement('div'); holder.className = 'wall'; holder.setAttribute('aria-hidden', 'true');
  const canvas = document.createElement('canvas'), gleam = document.createElement('i'); holder.append(canvas, gleam);
  document.body.prepend(holder); document.documentElement.classList.add('has-wall');
  let was = '', url = '', later = 0;
  function paint(look = store.get()) {
    const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio || 1, 1.5), { color, light } = look.wall, colors = WALLS[color], root = document.documentElement.style;
    canvas.style.filter = light === 1 ? '' : `brightness(${light})`;
    root.setProperty('--rim', colors.rim); root.setProperty('--wall-line', colors.line); root.setProperty('--wall-hot', colors.hot); root.setProperty('--wall-base', colors.base);
    const key = `${color}|${w}|${h}|${dpr}`; if (key === was || w < 2 || h < 2) return;
    const recolour = !was.startsWith(`${color}|`); was = key;
    drawWall(canvas, Math.round(w * dpr), Math.round(h * dpr), colors);
    if (!recolour) return;
    const small = document.createElement('canvas'); drawWall(small, 760, 620, colors);
    small.toBlob(b => { if (!b) return; const old = url; url = URL.createObjectURL(b); root.setProperty('--wall-img', `url(${url})`); if (old) setTimeout(() => URL.revokeObjectURL(old), 2000); }, 'image/jpeg', 0.9);
  }
  paint(); store.subscribe(paint);
  addEventListener('resize', () => { clearTimeout(later); later = setTimeout(paint, 180); });
  return holder;
}
