/**
 * The look: one shared description of how NarcanNET looks, read by every page and written by the studio, the
 * cross/lasso editor and the AIs.
 *
 * AUTO (on by default, per page): a change made on one page is saved to the shared look and sent to the other open
 * pages, which repaint the same parts. AUTO off: the page keeps its own copy and stops listening.
 *
 * Parts are named (data-part / data-ai), not found by CSS path, so "the headline" means the headline on every page.
 */

import { ART, artUrl, schemeOf } from './art.js';
import { MATERIALS, FINISHES, EDGES } from './materials.js';
import { SHAPE_CLIP } from './shape.js';
import { WALLS } from './walls.js';

export const PATTERNS = [
  { id: 'globe', name: 'Globe' }, { id: 'lattice', name: 'Lattice' }, { id: 'hive', name: 'Hive' },
  { id: 'pent', name: 'Pentagon' }, { id: 'helix', name: 'Helix' }, { id: 'spiral', name: 'Spiral' },
  { id: 'torus', name: 'Torus' }, { id: 'wave', name: 'Wave' }, { id: 'tunnel', name: 'Tunnel' },
  { id: 'orbits', name: 'Orbits' },
  { id: 'watchwall', name: 'Watch wall', watch: true }, { id: 'watchgears', name: 'Watch gears', watch: true },
  { id: 'jigsaw', name: 'Jigsaw' }, { id: 'almanac', name: 'Almanac' }, { id: 'core', name: 'Core' }, { id: 'trail', name: 'Night trail' },
  { id: 'chain', name: 'Epicycles' }, { id: 'constellation', name: 'Constellation' }, { id: 'dna', name: 'DNA' },
  { id: 'vortex', name: 'Vortex' }, { id: 'river', name: 'River' }, { id: 'rain', name: 'Rain' },
  { id: 'streets', name: 'Streets' }, { id: 'galaxy', name: 'Galaxy' }, { id: 'aurora', name: 'Aurora' },
];
export const isWatch = id => Boolean(PATTERNS.find(p => p.id === id)?.watch);
export const SHAPES = ['circle', 'square', 'triangle', 'diamond', 'pentagon', 'hexagon', 'octagon', 'star', 'puzzle', 'mixed'];
export const RUN_SHAPES = SHAPES.filter(s => s !== 'mixed');
/** What plays unless someone chooses otherwise: the dense patterns, and the five shapes. */
export const DENSE = ['helix', 'globe', 'watchwall', 'dna', 'lattice', 'torus', 'tunnel', 'jigsaw', 'watchgears', 'core', 'wave', 'chain', 'hive', 'river', 'aurora'];
export const FIVE = ['circle', 'square', 'octagon', 'pentagon', 'puzzle'];
export const LENSES = ['flat', 'convex', 'concave', 'both']; // liquid glass: bulging out, dished in, or some of each
export const SIZES = ['even', 'mixed', 'rounds']; // rounds: every pattern even, then every pattern with small and large
export const SKINS = ['photos', 'textures', 'watches', 'faces', ...ART, 'mixed']; // faces: people saying goodbye, by candlelight
export const FABRICS = ['none', 'glass', ...MATERIALS, 'mixed']; // what the portals are made of
export { FINISHES, EDGES };
export const PUZZLES = ['some', 'on', 'off']; // one large picture across the portals: now and then in auto-run, always, never
export const FONTS = ['Bricolage Grotesque Variable', 'Sedgwick Ave Display', 'Big Shoulders Stencil Display', 'Georgia', 'ui-monospace'];
export const TEXTURES = 44; // public/textures/t01..t44.webp, from the "texture & fabrics" folder
/** The k-th texture of the shuffled mix. Number 20 shows a football club's crest and a sportswear logo, so it is left out here and in the studio. */
export const textureAt = k => { const n = 1 + k % TEXTURES; return n === 20 ? 21 : n; };
export const FACES = [2, 3, 13, 25, 31, 36, 37, 40, 44]; // textures used as placeholder selfies until members upload real ones
export const PAGES = ['network', 'lookout', 'search', 'classic'];
/** The founder's story, page by page, and the goodbye board: each one plays as a large picture across the portals. */
export const STORY = [
  { id: 'story1', name: 'Story 1 · Seventeen', scene: 0 },
  { id: 'story2', name: 'Story 2 · OxyContin', scene: 1 },
  { id: 'story3', name: 'Story 3 · Fentanyl', scene: 2 },
  { id: 'story4', name: 'Story 4 · Outrun it', scene: 3 },
  { id: 'board', name: 'Goodbye board', scene: 4 },
];
/** The picture a story page is laid over: a flat pattern, so the words read straight. */
export const STORY_PATTERN = 'lattice';
/**
 * The running order, one token per step in auto-run: a story page ('story1'), a pattern in its usual two shapes
 * ('globe'), or a pattern once in one shape ('globe@circle'). Chosen patterns missing from it play after it.
 * The story pages and the one-shape patterns play in the first round only; an empty order is the old plain run.
 */
export const DEFAULT_ORDER = ['story1', 'story2', 'globe@circle', 'story3', 'story4', ...DENSE];
export const storyOf = token => STORY.find(s => s.id === token) ?? null;
/** A token as { story } or { pattern, shape? }, or null when it means nothing. */
export function readToken(token) {
  if (typeof token !== 'string') return null;
  const story = storyOf(token); if (story) return { story };
  const [pattern, shape, extra] = token.split('@');
  if (extra != null || !PATTERNS.some(p => p.id === pattern)) return null;
  if (shape == null) return { pattern };
  return RUN_SHAPES.includes(shape) ? { pattern, shape } : null;
}
/** The whole run as tokens: the order as kept (patterns no longer chosen left out), then any chosen pattern it does not name. */
export function runOrder(look) {
  const named = new Set(), out = [];
  for (const t of look.order ?? []) {
    const r = readToken(t); if (!r) continue;
    if (r.pattern && !look.patterns.includes(r.pattern)) continue;
    if (r.pattern && !r.shape) named.add(r.pattern); // a one-shape break does not stand in for the pattern's own place
    out.push(t);
  }
  return [...out, ...look.patterns.filter(p => !named.has(p))];
}

export const DEFAULT_LOOK = Object.freeze({
  v: 2,
  patterns: DENSE,
  order: DEFAULT_ORDER, // story pages and patterns in the order auto-run plays them
  autorun: true, // plays the chosen patterns by itself, each one in two shapes
  shapes: FIVE, // the shapes auto-run draws from
  lens: 'convex',
  cycle: false,
  cycleSec: 18,
  sway: true, // each pattern arrives close up, then eases out to show its whole shape
  shape: 'circle',
  skin: 'mixed',
  texture: 0, // 0 = all textures, 1..44 = one
  fabric: 'mixed',
  finish: 'mixed', // cut into the surface: dots, pinstripes, grating...
  edge: 'mixed', // the metal of the rim
  puzzle: 'some',
  sizes: 'rounds',
  sizeScale: 1,
  zoom: 1, // how close the whole pattern is
  amount: 1, // how many circles, as a share of what suits each pattern; fewer means each one is larger
  speed: 1,
  tint: 0,
  palette: { accent: '#ff8a1f', glow: '#b9e6ff', hot: '#ff4d2e' }, // a bright orange and a light baby blue
  wall: { color: 'copper', light: 0.85 }, // the background behind everything: its colour, and the dimmer
  reveal: { on: true, every: 12 },
  now: null, // { pattern, shape, at }: show this one right away, then carry on
  edits: [],
});

const HEX = /^#[0-9a-f]{6}$/i;
const PART = /^[a-z][\w-]{0,40}$/i;
const clamp = (v, lo, hi, d) => (Number.isFinite(+v) ? Math.min(hi, Math.max(lo, +v)) : d);
const oneOf = (v, list, d) => (list.includes(v) ? v : d);

/** One style edit to a part (or to some of its letters). Anything unknown is dropped. */
export function validEdit(e) {
  if (!e || typeof e !== 'object' || !PART.test(e.part ?? '')) return null;
  const s = e.style ?? {};
  const style = {};
  if (HEX.test(s.color ?? '')) style.color = s.color;
  if (FONTS.includes(s.font)) style.font = s.font;
  if (Number.isInteger(s.texture) && s.texture >= 1 && s.texture <= TEXTURES) style.texture = s.texture;
  if (ART.includes(s.skin)) style.skin = s.skin;
  if (s.size != null) style.size = clamp(s.size, 0.4, 3, 1);
  if (s.glow != null) style.glow = clamp(s.glow, 0, 60, 0);
  if (SHAPES.includes(s.shape) && s.shape !== 'mixed') style.shape = s.shape;
  if (!Object.keys(style).length) return null;
  const out = { id: String(e.id ?? '').replace(/[^\w-]/g, '').slice(0, 24) || Math.random().toString(36).slice(2, 10), part: e.part, style };
  if (Number.isInteger(e.from) && Number.isInteger(e.to) && e.from >= 0 && e.to > e.from) Object.assign(out, { from: e.from, to: e.to });
  out.scope = e.scope === 'all' || PAGES.includes(e.scope) ? e.scope : 'all';
  return out;
}

function validNow(n) {
  if (!n || !Number.isFinite(n.at)) return null;
  const out = { at: n.at };
  if (PATTERNS.some(p => p.id === n.pattern)) out.pattern = n.pattern;
  if (RUN_SHAPES.includes(n.shape)) out.shape = n.shape;
  if (n.top === true) out.top = true; // start the run again from its first step
  return out.pattern || out.shape || out.top ? out : null;
}

/** A complete, safe look from anything (old saves, AI output, other tabs). Unknown values fall back to the default. */
export function validate(input) {
  const l = input && typeof input === 'object' ? input : {};
  const d = DEFAULT_LOOK;
  const ids = PATTERNS.map(p => p.id);
  const patterns = [...new Set((Array.isArray(l.patterns) ? l.patterns : []).filter(p => ids.includes(p)))];
  const shapes = [...new Set((Array.isArray(l.shapes) ? l.shapes : []).filter(x => RUN_SHAPES.includes(x)))];
  const order = Array.isArray(l.order) ? [...new Set(l.order.filter(t => readToken(t)))].slice(0, 120) : [...d.order];
  const pal = l.palette ?? {};
  return {
    v: 2,
    patterns: patterns.length ? patterns : [...d.patterns],
    order,
    autorun: l.autorun == null ? d.autorun : Boolean(l.autorun),
    shapes: shapes.length ? shapes : [...d.shapes],
    lens: oneOf(l.lens, LENSES, d.lens),
    cycle: Boolean(l.cycle),
    cycleSec: clamp(l.cycleSec, 3, 120, d.cycleSec),
    sway: l.sway == null ? d.sway : Boolean(l.sway),
    shape: oneOf(l.shape, SHAPES, d.shape),
    skin: oneOf(l.skin, SKINS, d.skin),
    texture: Number.isInteger(l.texture) ? clamp(l.texture, 0, TEXTURES, 0) : 0,
    fabric: oneOf(l.fabric, FABRICS, d.fabric),
    finish: oneOf(l.finish, [...FINISHES, 'mixed'], d.finish),
    edge: oneOf(l.edge, [...EDGES, 'mixed'], d.edge),
    puzzle: oneOf(l.puzzle, PUZZLES, d.puzzle),
    sizes: oneOf(l.sizes, SIZES, d.sizes),
    sizeScale: clamp(l.sizeScale, 0.4, 2.2, 1),
    zoom: clamp(l.zoom, 0.4, 3, 1),
    amount: clamp(l.amount, 0.2, 1.6, 1),
    speed: clamp(l.speed, 0, 4, 1),
    tint: clamp(l.tint, -180, 180, 0),
    palette: {
      accent: HEX.test(pal.accent ?? '') ? pal.accent : d.palette.accent,
      glow: HEX.test(pal.glow ?? '') ? pal.glow : d.palette.glow,
      hot: HEX.test(pal.hot ?? '') ? pal.hot : d.palette.hot,
    },
    wall: { color: oneOf(l.wall?.color, Object.keys(WALLS), d.wall.color), light: clamp(l.wall?.light, 0.15, 1.6, d.wall.light) },
    reveal: { on: l.reveal?.on == null ? d.reveal.on : Boolean(l.reveal.on), every: clamp(l.reveal?.every, 2, 60, d.reveal.every) },
    now: validNow(l.now),
    edits: (Array.isArray(l.edits) ? l.edits : []).map(validEdit).filter(Boolean).slice(-200),
  };
}

/** Merge a partial change into a look (patterns and edits replace; palette, wall and reveal merge). */
export function patchLook(look, patch) {
  const p = { ...patch };
  // Asking for one shape or one pattern means "stay on this": auto-run stops unless the change says otherwise.
  if (p.autorun == null && (p.shape || p.patterns?.length === 1)) p.autorun = false;
  return validate({ ...look, ...p, palette: { ...look.palette, ...p.palette }, wall: { ...look.wall, ...p.wall }, reveal: { ...look.reveal, ...p.reveal } });
}

/**
 * Auto-run as a list of steps, in the running order: each story page once as a large picture; each one-shape pattern
 * once; every other pattern in two different shapes, all sizes even. Then, in a second round, the patterns again with
 * small and large mixed (the story is told once).
 */
const FULL = ['circle', 'square', 'octagon'];
export function autoSteps(look) {
  const rounds = look.sizes === 'rounds' ? ['even', 'mixed'] : [look.sizes];
  const run = runOrder(look).map(readToken);
  const told = run.some(r => r.story); // with the story in the run, the patterns after it stay patterns
  const plain = run.filter(r => r.pattern && !r.shape).map(r => r.pattern);
  const steps = [];
  let k = 0;
  rounds.forEach((sizes, n) => {
    for (const r of run) {
      if (r.story) { if (n === 0 && look.puzzle !== 'off') steps.push({ pattern: STORY_PATTERN, shape: 'square', sizes: 'even', puzzle: true, scene: r.story.scene, story: r.story.id }); continue; }
      const { pattern } = r;
      if (r.shape) { if (n === 0) steps.push({ pattern, shape: r.shape, sizes }); continue; }
      const list = look.shapes;
      const first = list[k % list.length];
      let second = list[(k + 1) % list.length];
      if (second === first) second = FIVE.find(s => s !== first) ?? RUN_SHAPES.find(s => s !== first);
      k += 2;
      const whole = !isWatch(pattern) && pattern !== 'jigsaw' && (look.puzzle === 'on' || (look.puzzle !== 'off' && !told && plain.indexOf(pattern) % 2 === 1));
      // Puzzles: every other pattern turns into one large picture on its second shape, a full one, so the pieces close up.
      if (whole && !FULL.includes(second)) second = FULL.find(s => s !== first && list.includes(s)) ?? FULL.find(s => s !== first);
      steps.push({ pattern, shape: first, sizes, ...(whole && look.puzzle === 'on' ? { puzzle: true } : {}) }, { pattern, shape: second, sizes, ...(whole ? { puzzle: true } : {}) });
    }
    k += 1; // the second round pairs the shapes differently
  });
  return steps.length ? steps : [{ pattern: look.patterns[0], shape: look.shapes[0], sizes: rounds[0] }];
}

/**
 * The offline AI's ear for looks: words in a sentence to a look change, or null.
 * "hex velvet lattice", "all patterns", "make them mixed sizes", "textures", "stop moving".
 */
export function lookFromWords(text) {
  const t = String(text).toLowerCase(), patch = {}, wall = wallFromWords(t);
  if (wall) return { wall };
  const shapes = { circle: /circle|round/, square: /square|box/, triangle: /triang/, diamond: /diamond/, pentagon: /pent(agon)?s?\b/, hexagon: /hex(agon)?s?\b/, octagon: /oct(agon)?s?\b/, star: /star/, puzzle: /puzzle piece|piece shape/ };
  const wantShape = /shape|make them|turn them|into/.test(t) || Object.values(shapes).some(r => r.test(t));
  if (/auto.?run/.test(t)) patch.autorun = !/stop|off/.test(t);
  if (/concave|dished|hollow/.test(t)) patch.lens = 'concave';
  if (/convex|bulg|dome|liquid glass/.test(t)) patch.lens = 'convex';
  if (/\bwatch(es| faces?)\b/.test(t)) patch.skin = 'watches';
  if (/all (\w+ )?patterns|every pattern|cycle/.test(t)) patch.patterns = PATTERNS.map(p => p.id);
  else {
    const found = PATTERNS.filter(p => new RegExp(`\\b${p.id}\\b|\\b${p.name.toLowerCase()}\\b`).test(t) && !(p.id === 'pent' && /shape/.test(t))).map(p => p.id);
    if (found.length) patch.patterns = found;
  }
  if (wantShape) for (const [s, r] of Object.entries(shapes)) if (r.test(t) && !(s === 'pentagon' && patch.patterns?.includes('pent'))) { patch.shape = s; break; }
  if (/mixed shapes|all shapes/.test(t)) patch.shape = 'mixed';
  const rim = t.match(/\b(gold(?:en)?|silver|copper|black)(?: and (?:gold|silver))? (?:edges?|rims?|borders?)\b/), rest = rim ? t.replace(rim[0], '') : t;
  if (rim) patch.edge = / and /.test(rim[0]) ? 'goldsilver' : rim[1].replace('golden', 'gold');
  for (const f of FABRICS.slice(1, -1)) if (new RegExp(`\\b${f}\\b`).test(rest)) patch.fabric = f;
  if (/\bwood(en)?\b/.test(rest) && !patch.fabric) patch.fabric = 'walnut';
  if (/\bmetal(lic)?\b/.test(rest) && !patch.fabric) patch.fabric = 'steel';
  if (/\bplastic\b/.test(rest) && !patch.fabric) patch.fabric = 'acrylic';
  if (/no (fabric|material)|\bplain\b/.test(t)) Object.assign(patch, { fabric: 'none', finish: 'none', edge: 'none' });
  for (const [f, r] of Object.entries({ dots: /\bdots\b|\bdotted\b/, pinstripe: /pin.?stripe/, grated: /\bgrat(ed|ing|e)\b/, twotone: /two.?tone/, knurled: /knurl/, guilloche: /guilloch/, hammered: /hammer/, perforated: /perforat/ })) if (r.test(t)) patch.finish = f;
  if (/materials/.test(t) && !patch.fabric) Object.assign(patch, { fabric: 'mixed', finish: 'mixed', edge: patch.edge ?? 'mixed' });
  for (const [s, r] of Object.entries({ solar: /solar|planets?\b/, sacred: /sacred|geometry|flower of life/, yinyang: /yin|yang/, moon: /\bmoon|eclipse/, lotus: /lotus/, rings: /\brings/, rays: /\brays/, iris: /\biris/, halftone: /\bhalftone/, spiral: /\bspiral/ })) if (r.test(t) && !(s === 'spiral' && patch.patterns?.includes('spiral'))) patch.skin = s;
  if (/puzzle/.test(t) && patch.shape !== 'puzzle') patch.puzzle = /no puzzle|stop|off/.test(t) ? 'off' : 'on';
  if (/\bfaces\b|goodbye|memorial/.test(t)) patch.skin = 'faces';
  if (/texture/.test(t)) patch.skin = 'textures';
  if (/photo|picture/.test(t)) patch.skin = 'photos';
  if (/mixed size|different size|big and small|some (smaller|larger)/.test(t)) patch.sizes = 'mixed';
  if (/same size|even size/.test(t)) patch.sizes = 'even';
  if (/bigger|larger circles/.test(t)) patch.sizeScale = 1.4;
  if (/smaller circles|tiny/.test(t)) patch.sizeScale = 0.7;
  if (/zoom in|closer/.test(t)) patch.zoom = 1.6;
  if (/zoom out|further|farther/.test(t)) patch.zoom = 0.7;
  if (/fewer/.test(t)) patch.amount = 0.5;
  if (/more circles/.test(t)) patch.amount = 1.5;
  if (/\bsway|ebb and flow/.test(t)) patch.sway = !/stop|no sway|off/.test(t);
  if (/stop moving|freeze|still/.test(t)) patch.speed = 0;
  if (/faster|speed up/.test(t)) patch.speed = 2.2;
  if (/slower|slow down|calm/.test(t)) patch.speed = 0.4;
  if (/no reveal|stop (the )?reveal|stop showing the map/.test(t)) patch.reveal = { on: false };
  return Object.keys(patch).length ? patch : null;
}

/** "make the background purple", "dim the wall", "brighter background" */
function wallFromWords(t) {
  if (!/background|\bwall/.test(t) && !/\bdim(mer)?\b|turn (down|up) the light/.test(t)) return null;
  const wall = {}, names = { navy: /navy/, lightblue: /(light|baby|sky) blue/, copper: /copper|brown/, amber: /orange|amber|gold/, purple: /purple|violet/, red: /\bred\b/, blue: /\bblue\b/, green: /green/, black: /black/, white: /white|silver|pearl/ };
  for (const [id, r] of Object.entries(names)) if (r.test(t)) { wall.color = id; break; }
  if (/dim|darker|turn down/.test(t)) wall.light = 0.5;
  if (/bright|lighter|turn up/.test(t)) wall.light = 1.25;
  return Object.keys(wall).length ? wall : null;
}

/**
 * Bring a look saved by an older version up to date. Version 2 brought the wall, the sway, the five shapes, the dense
 * patterns and orange with baby blue. The person's own words and fonts stay; textures cut into small text go, because
 * they could not be read, and so do edits to the logo and to the old chat box, which are drawn differently now.
 */
export function upgrade(saved) {
  if (!saved || saved.v >= 2) return saved;
  const keep = e => !['wordmark', 'chat', 'side'].includes(e?.part) && (['hero', 'tagline'].includes(e?.part) || !(e?.style?.texture || e?.style?.skin));
  return { ...saved, v: 2, patterns: undefined, shapes: undefined, shape: FIVE.includes(saved.shape) ? saved.shape : 'circle', skin: saved.skin === 'sacred' ? 'mixed' : saved.skin, palette: undefined, zoom: 1, sway: true, wall: undefined, reveal: { on: saved.reveal?.on }, edits: (saved.edits ?? []).filter(keep) };
}

// ── Storage and sync ──
const KEY = 'narcannet.look';
const autoKey = page => `narcannet.auto@${page}`;
const ownKey = page => `narcannet.look@${page}`;
const read = (k, store) => { try { return JSON.parse(store.getItem(k)); } catch { return null; } };
const write = (k, v, store) => { try { store.setItem(k, JSON.stringify(v)); } catch { /* private mode: this visit only */ } };

/**
 * The look for one page. `onChange(look)` runs on every change, local or from another page.
 * Returns { get, set(patch), auto, setAuto(on), reset() }.
 */
export function createLookStore(page, { store = globalThis.localStorage, channel = globalThis.BroadcastChannel, onChange } = {}) {
  let auto = read(autoKey(page), store) ?? true;
  // Looks saved before auto-run existed start with it on, showing everything.
  const saved = upgrade(read(KEY, store));
  if (saved && saved.puzzle == null) { // looks saved before materials and puzzles: showing everything still does, and a bare portal gets a material
    if (saved.patterns?.length >= PATTERNS.length - 1) saved.patterns = undefined;
    if (saved.fabric !== 'glass') saved.fabric = undefined;
  }
  let shared = validate(saved && saved.autorun == null ? { ...saved, patterns: undefined, sizes: 'rounds' } : saved);
  let own = validate(upgrade(read(ownKey(page), store)) ?? shared);
  const listeners = new Set(onChange ? [onChange] : []);
  const current = () => (auto ? shared : own);
  const emit = () => listeners.forEach(fn => fn(current()));
  const bc = channel ? new channel('narcannet-look') : null;

  const fromElsewhere = next => {
    if (!auto || !(next?.v >= 2)) return; // AUTO off: this page keeps its own look; and a tab still running the old version is not listened to
    shared = validate(next);
    emit();
  };
  bc?.addEventListener('message', e => fromElsewhere(e.data));
  globalThis.addEventListener?.('storage', e => { if (e.key === KEY && e.newValue) { try { fromElsewhere(JSON.parse(e.newValue)); } catch { /* ignore */ } } });

  return {
    get: current,
    get auto() { return auto; },
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    set(patch) {
      if (auto) {
        shared = patchLook(shared, patch);
        write(KEY, shared, store);
        bc?.postMessage(shared);
      } else {
        own = patchLook(own, patch);
        write(ownKey(page), own, store);
      }
      emit();
      return current();
    },
    setAuto(on) {
      auto = Boolean(on);
      write(autoKey(page), auto, store);
      if (!auto) { own = validate(shared); write(ownKey(page), own, store); } // start from what was on screen
      else { shared = validate(upgrade(read(KEY, store)) ?? shared); }
      emit();
      return auto;
    },
    reset() { return this.set({ ...DEFAULT_LOOK, palette: { ...DEFAULT_LOOK.palette }, wall: { ...DEFAULT_LOOK.wall }, reveal: { ...DEFAULT_LOOK.reveal }, edits: [] }); },
    close() { bc?.close(); },
  };
}

// ── Painting a page ──
/** Each drawing as a CSS background, from three colours. */
export const SKIN_CSS = Object.fromEntries(ART.map(id => [id, (c, v = 0) => `url('${artUrl(id, schemeOf(c), { v })}') center/cover`]));

const FONT_STACK = { 'Bricolage Grotesque Variable': 'var(--ui)', 'Sedgwick Ave Display': 'var(--tag)', 'Big Shoulders Stencil Display': 'var(--num)', Georgia: 'Georgia, serif', 'ui-monospace': 'ui-monospace, monospace' };
export { SHAPE_CLIP };
export const clipFor = shape => SHAPE_CLIP[shape] ?? 'none';

/** CSS for the edits that apply on `page` (pure, for testing). */
export function editsCss(edits, page) {
  return edits.filter(e => e.scope === 'all' || e.scope === page).map(e => {
    const sel = e.from != null ? `.lk-x[data-lk="${e.id}"]` : `[data-part="${e.part}"], [data-ai="${e.part}"]`;
    const s = e.style, rules = [];
    if (s.color) rules.push(`color:${s.color}`, `-webkit-text-fill-color:${s.color}`);
    if (s.font) rules.push(`font-family:${FONT_STACK[s.font]}`);
    if (s.size) rules.push(`font-size:${s.size}em`);
    if (s.glow) rules.push(`text-shadow:0 0 ${s.glow}px currentColor`);
    if (s.texture || s.skin) {
      const img = s.texture ? `url(/textures/t${String(s.texture).padStart(2, '0')}.webp) center/cover` : SKIN_CSS[s.skin](['#ff8a1f', '#ffc06b', '#b9e6ff']);
      rules.push(`background:${img}`, '-webkit-background-clip:text', 'background-clip:text', '-webkit-text-fill-color:transparent');
    }
    if (s.shape) rules.push(`clip-path:${clipFor(s.shape)}`);
    return `${sel}{${rules.map(r => `${r} !important`).join(';')}}`;
  }).join('\n');
}

/** Visible text nodes under `root`, in order. */
function textNodes(root) {
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => (n.parentElement.closest('script,style,svg,canvas,.studio,.ai-say') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
  const out = []; while (walk.nextNode()) out.push(walk.currentNode); return out;
}

/** Wrap visible-text offsets [from, to) inside `el` in spans tagged with the edit id. */
export function wrapLetters(el, from, to, id) {
  let at = 0;
  const pieces = [];
  for (const node of textNodes(el)) {
    const len = node.data.length, s = Math.max(from, at), e = Math.min(to, at + len);
    if (s < e) pieces.push({ node, s: s - at, e: e - at });
    at += len;
  }
  pieces.reverse().forEach(({ node, s, e }) => {
    const r = document.createRange(); r.setStart(node, s); r.setEnd(node, e);
    const span = document.createElement('span'); span.className = 'lk-x'; span.dataset.lk = id;
    r.surroundContents(span);
  });
}

/** Visible-text offset of (node, index) inside `el`, or -1. */
export function offsetIn(el, node, index) {
  let at = 0;
  for (const n of textNodes(el)) { if (n === node) return at + index; at += n.data.length; }
  return -1;
}

/** Put a look on this page: colours, fonts, and the part edits. */
export function paint(look, page, doc = document) {
  const root = doc.documentElement.style;
  root.setProperty('--accent', look.palette.accent);
  root.setProperty('--glow', look.palette.glow);
  root.setProperty('--hot', look.palette.hot);
  // Letter edits: unwrap old spans, then wrap afresh.
  doc.querySelectorAll('.lk-x').forEach(s => { s.replaceWith(...s.childNodes); });
  doc.querySelectorAll('[data-part],[data-ai]').forEach(el => el.normalize());
  for (const e of look.edits) {
    if (e.from == null || !(e.scope === 'all' || e.scope === page)) continue;
    const el = doc.querySelector(`[data-part="${e.part}"], [data-ai="${e.part}"]`);
    if (el) wrapLetters(el, e.from, e.to, e.id);
  }
  let tag = doc.getElementById('look-edits');
  if (!tag) { tag = doc.createElement('style'); tag.id = 'look-edits'; doc.head.append(tag); }
  tag.textContent = editsCss(look.edits, page);
}

/** The AUTO button for a topbar: highlighted when this page follows (and changes) the shared look. */
export function autoButton(store) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'auto-btn';
  const draw = () => {
    b.classList.toggle('is-on', store.auto);
    b.setAttribute('aria-pressed', String(store.auto));
    b.innerHTML = `<i></i>AUTO`;
    b.title = store.auto ? 'AUTO on: changes here repaint the same parts on every page' : 'AUTO off: this page keeps its own look';
  };
  b.addEventListener('click', () => { store.setAuto(!store.auto); draw(); });
  draw();
  return b;
}

/** A part name for a page-only element, from its place in the page: the same element gets the same name each visit. */
export function partName(page, path) {
  let h = 2166136261;
  for (const c of `${page}|${path}`) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
  return `x${h.toString(36)}`;
}
const isPageOnly = part => /^x[0-9a-z]{4,}$/.test(part);
/** Edits to named parts reach every page (when AUTO is on); edits to page-only parts stay on their page. */
export const scopeFor = (part, page, auto) => (auto && !isPageOnly(part) ? 'all' : page);

/** Name every editable element that has no name yet, so the cross and the lasso can find it again after a reload. */
export function tagParts(page, root = document.body) {
  const pathOf = el => { const out = []; for (let e = el; e && e !== root; e = e.parentElement) out.unshift(`${e.tagName}${[...e.parentElement.children].indexOf(e)}`); return out.join('/'); };
  root.querySelectorAll('h1,h2,h3,h4,p,li,a,button,small,strong,em,b,dt,dd,label,.card,.monitor,.tag,.sim,.big-btn,.ticker,.wordmark,section,aside,header')
    .forEach(el => { if (!el.closest('.portal-field,.studio,.pick-card,.log') && !el.dataset.part && !el.dataset.ai) el.dataset.part = partName(page, pathOf(el)); });
}

/** Start the look on a page: store, paint now and on every change, AUTO button in the topbar. */
export function bootLook(page) {
  tagParts(page);
  const store = createLookStore(page);
  const draw = look => paint(look, page);
  store.subscribe(draw);
  draw(store.get());
  const bar = document.querySelector('.topbar .nav');
  if (bar) bar.after(autoButton(store));
  else { const float = document.createElement('div'); float.className = 'look-float'; float.append(autoButton(store)); document.body.append(float); }
  return store;
}
