// How the responder console looks: the city's colours and textures, the boxes' material, and where each box sits.
// The site's own choices are in look.json. On the dev server the founder changes them in the console editor
// (src/editor/console-editor.js), and "Save to site" writes that file. Pure, so the dev server can use it too.
import { MATERIALS, materialLayers } from '../editor/materials.js';

export const WALLS = [['brick', 'Brick'], ['painted', 'Painted brick'], ['long', 'Long thin brick'], ['stone', 'Stone block'], ['siding', 'Siding'], ['stucco', 'Stucco']];
export const ROOFS = [['matte', 'Matte membrane'], ['tar', 'Tar paper rolls'], ['gravel', 'Gravel'], ['pavers', 'Pavers'], ['metal', 'Metal seams']];
/** The console's boxes, by class name. The city is a box too, but it takes no material. */
export const BOXES = [['answer', 'ANON says'], ['bpm', 'Heart rate'], ['spo2', 'Oxygen'], ['ask', 'Talk to ANON'], ['ready', 'READY2RESPOND'], ['route', 'Route'], ['block', 'City']];

export const CITY = {
  walls: { color: '#833228', texture: 'brick' },
  roofs: { color: '#141315', texture: 'matte' },
  lamps: { color: '#FF984B', level: 1 },
  streets: { color: '#FF9042', level: 1 },
};
export const BOX = { material: 'mesh', color: '#1E1E1E', strength: 32, scale: 12, dot: 30 };
export const MAX_LEVEL = 3, SMALLEST = { w: 150, h: 120 };

const number = (v, lo, hi, or) => (typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : or);
const color = (v, or) => (/^#[0-9a-f]{6}$/i.test(v) ? v.toUpperCase() : or);
const oneOf = (list, v, or) => (list.some(([name]) => name === v) ? v : or);
const round = n => Math.round(n * 1000) / 1000;

/** Any saved look, made whole and safe: unknown names dropped, numbers kept in range, gaps filled with the defaults. */
export function cleanLook(look) {
  const city = look?.city ?? {}, boxes = {}, layout = {};
  for (const name of ['all', ...BOXES.map(([n]) => n)]) {
    const b = look?.boxes?.[name];
    if (!b || name === 'block') continue;
    boxes[name] = {
      material: oneOf(MATERIALS, b.material, BOX.material), color: color(b.color, BOX.color),
      strength: number(b.strength, 0, 100, BOX.strength), scale: number(b.scale, 4, 80, BOX.scale), dot: number(b.dot, 4, 66, BOX.dot),
    };
  }
  for (const [name] of BOXES) {
    const r = look?.layout?.[name];
    if (r && ['x', 'y', 'w', 'h'].every(k => Number.isFinite(r[k]))) {
      const w = number(r.w, 0.05, 1, 1);
      layout[name] = { x: round(number(r.x, 0, 1 - w, 0)), y: Math.round(number(r.y, 0, 6000, 0)), w: round(w), h: Math.round(number(r.h, SMALLEST.h, 3000, SMALLEST.h)) };
    }
  }
  return {
    city: {
      walls: { color: color(city.walls?.color, CITY.walls.color), texture: oneOf(WALLS, city.walls?.texture, CITY.walls.texture) },
      roofs: { color: color(city.roofs?.color, CITY.roofs.color), texture: oneOf(ROOFS, city.roofs?.texture, CITY.roofs.texture) },
      lamps: { color: color(city.lamps?.color, CITY.lamps.color), level: number(city.lamps?.level, 0, MAX_LEVEL, 1) },
      streets: { color: color(city.streets?.color, CITY.streets.color), level: number(city.streets?.level, 0, MAX_LEVEL, 1) },
    },
    boxes,
    // A layout is all the boxes or none: half of one would leave boxes on top of each other.
    layout: BOXES.every(([name]) => layout[name]) ? layout : {},
  };
}

/** The boxes' materials and places as CSS. Places are for wide screens only: tablets and phones keep their own order. */
export function lookCss({ boxes = {}, layout = {} }) {
  const rules = [];
  // "All" first, so a box with a material of its own wins.
  for (const name of ['all', ...BOXES.map(([n]) => n)]) {
    const b = boxes[name];
    if (!b) continue;
    const layers = materialLayers(b);
    // Glass lets the page through: its colour only tints it.
    const tint = b.material === 'glass' ? `rgb(${[1, 3, 5].map(i => parseInt(b.color.slice(i, i + 2), 16)).join(' ')} / 0.28)` : b.color;
    rules.push(`#console .console .panel${name === 'all' ? ':not(.block)' : `.${name}.${name}`} { background-color: ${tint}; background-image: ${layers.map(l => l[0]).join(', ') || 'none'}; background-size: ${layers.map(l => l[1]).join(', ') || 'auto'}; }`);
  }
  const placed = Object.entries(layout);
  if (placed.length) {
    const tall = Math.max(...placed.map(([, r]) => r.y + r.h));
    const pc = n => `${round(n * 100)}%`;
    rules.push(`@media (min-width: 1181px) {
#console .console { display: block; position: relative; height: ${tall}px; }
#console .console .panel { position: absolute; z-index: 1; box-sizing: border-box; min-height: 0; aspect-ratio: auto; overflow: auto; }
#console .console .panel.block { z-index: 0; overflow: hidden; }
#console .console .panel-head { flex-wrap: wrap; }
#console .console .vital-trace { flex: 1 1 64px; min-height: 24px; height: 0; }
${placed.map(([name, r]) => `#console .console .panel.${name} { left: ${pc(r.x)}; top: ${r.y}px; width: ${pc(r.w)}; height: ${r.h}px; }`).join('\n')}
}`);
  }
  return rules.join('\n');
}

/** Pull `value` to the nearest of `lines` if one is within `reach`. */
export function snap(value, lines, reach = 8) {
  const best = lines.reduce((a, b) => (Math.abs(b - value) < Math.abs(a - value) ? b : a), Infinity);
  return Math.abs(best - value) <= reach ? best : value;
}

/**
 * A box { x, y, w, h } in pixels after its `edges` ('move', or any of n, e, s, w) are dragged by dx, dy, kept inside
 * `width` and no smaller than SMALLEST. `others` are the other boxes: edges line up with theirs, or sit one `gap` away.
 */
export function dragBox(box, edges, dx, dy, width, others = [], gap = 16) {
  const xs = [0, width, ...others.flatMap(o => [o.x, o.x + o.w])], ys = [0, ...others.flatMap(o => [o.y, o.y + o.h])];
  const starts = { x: [...xs, ...others.map(o => o.x + o.w + gap)], y: [...ys, ...others.map(o => o.y + o.h + gap)] };
  const ends = { x: [...xs, ...others.map(o => o.x - gap)], y: [...ys, ...others.map(o => o.y - gap)] };
  const clamp = (v, lo, hi) => Math.min(Math.max(lo, hi), Math.max(lo, v));
  if (edges === 'move') {
    const along = (from, size, s, e) => {
      const a = snap(from, s), b = snap(from + size, e) - size;
      return a !== from ? a : b;
    };
    return { ...box, x: clamp(along(box.x + dx, box.w, starts.x, ends.x), 0, width - box.w), y: Math.max(0, along(box.y + dy, box.h, starts.y, ends.y)) };
  }
  let left = box.x, right = box.x + box.w, top = box.y, bottom = box.y + box.h;
  if (edges.includes('w')) left = clamp(snap(left + dx, starts.x), 0, right - SMALLEST.w);
  if (edges.includes('e')) right = clamp(snap(right + dx, ends.x), left + SMALLEST.w, width);
  if (edges.includes('n')) top = clamp(snap(top + dy, starts.y), 0, bottom - SMALLEST.h);
  if (edges.includes('s')) bottom = Math.max(top + SMALLEST.h, snap(bottom + dy, ends.y));
  return { x: left, y: top, w: right - left, h: bottom - top };
}

// ---- the hidden colours behind the windows
const HUES = [['Red', 0], ['Blue', 228], ['Orange', 24], ['Yellow', 51], ['Green', 129], ['Pink', 306]];
const FLOORS = [['', 0, 100, 55], ['Light ', 0, 100, 68], ['Pale ', 0, 100, 82], ['Deep ', 0, 100, 38], ['Warm ', 22, 95, 58], ['Cool ', -28, 95, 58]];
function hslHex(h, s, l) {
  const a = (s / 100) * Math.min(l / 100, 1 - l / 100);
  return `#${[0, 8, 4].map(n => { const k = (n + (((h % 360) + 360) % 360) / 30) % 12; return Math.round(255 * (l / 100 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }).join('').toUpperCase()}`;
}
/** The colour hidden behind window `col` (0..5, left to right) on floor `row` (0 is the top): { name, color }. */
export function windowColor(col, row) {
  const [name, hue] = HUES[col], [kind, turn, s, l] = FLOORS[row];
  return { name: `${kind}${name.toLowerCase()}`.replace(/^\w/, c => c.toUpperCase()), color: hslHex(hue + turn, s, l) };
}
