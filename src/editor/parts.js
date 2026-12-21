// The paint studio's "parts": every shape and object on the page it can paint, found automatically and named,
// so a part can be picked from a list and jumped to. A part is one element, or a set of like shapes (all the
// chart's bars) painted together. Parts are found again by their child-index path, so edits survive a reload.

const SHAPES = 'circle, ellipse, path, polyline, polygon, line, rect, text';
const OBJECTS = [
  'h1', 'h2', 'h3', 'h4', '.kicker', 'p', 'blockquote', 'li', 'figcaption', 'summary', 'th', 'td', 'label',
  'a', 'button', 'input', 'select', 'textarea', 'img', 'canvas', 'svg', 'figure', 'form', 'details', 'table', 'ol', 'ul',
  '.button', '.ink-note', '.anon-map', '.chart', '.copy', '.chapter', '.stack', '.tally', '.letter', '.family',
].join(', ');
const SKIP = '.se-panel, .se-veil, .ce, .hidden-text, script, style, noscript, defs, template, title, clipPath, mask, linearGradient, radialGradient';

/** Element children not counting the editor's own letter wrappers, so paths stay put once text is painted. */
const kids = el => [...el.children].filter(c => !c.classList.contains('se-x'));
export function pathOf(el, root = document.body) {
  const path = [];
  for (; el && el !== root; el = el.parentElement) path.unshift(kids(el.parentElement).indexOf(el));
  return path;
}
export const atPath = (path, root = document.body) => path.reduce((el, i) => (el ? kids(el)[i] ?? null : null), root);

const words = text => text.replace(/\s+/g, ' ').trim();
/** The words a reader hears: animated copies marked aria-hidden are left out, so nothing is read twice. */
export function textOf(el) {
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let out = '';
  while (walk.nextNode()) if (!walk.currentNode.parentElement.closest('[aria-hidden="true"]')) out += walk.currentNode.data;
  return words(out || el.textContent || '');
}
const clip = (text, n = 28) => (text.length > n ? `${text.slice(0, n - 1)}…` : text);
const pretty = name => name.replace(/[-_]+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^\w/, c => c.toUpperCase());

const SHAPE_NAMES = { circle: 'Circle', ellipse: 'Oval', path: 'Shape', polyline: 'Line', polygon: 'Polygon', line: 'Line', rect: 'Box', text: 'Words', svg: 'Drawing', img: 'Picture', canvas: 'Animation' };

/** A short human name for an element: its label, its words, its id or class, or what kind of thing it is. */
export function describe(el) {
  const tag = el.tagName.toLowerCase();
  const own = el.getAttribute('aria-label') || el.getAttribute('alt') || el.getAttribute('title') || el.getAttribute('placeholder');
  if (own) return clip(words(own));
  if (tag === 'text') return `Words “${clip(textOf(el), 20)}”`;
  if (SHAPE_NAMES[tag] && tag !== 'svg' && tag !== 'img' && tag !== 'canvas') {
    const name = el.id || [...el.classList][0];
    return name ? `${SHAPE_NAMES[tag]}: ${pretty(name)}` : SHAPE_NAMES[tag];
  }
  if (tag === 'img') return `Picture: ${pretty((el.getAttribute('src') ?? '').split('/').pop().replace(/\.\w+$/, ''))}`;
  if (tag === 'svg' || tag === 'canvas') {
    const name = el.id || [...el.classList][0];
    return `${SHAPE_NAMES[tag]}${name ? `: ${pretty(name)}` : ''}`;
  }
  const text = textOf(el);
  if (text) return `“${clip(text)}”`;
  const name = el.id || [...el.classList][0];
  return name ? pretty(name) : tag;
}

/** Which part of the page an element sits in, for grouping the list. */
export function groupOf(el) {
  const block = el.closest('section, header, footer, nav, main > *') ?? el.closest('body > *');
  if (!block) return 'Page';
  const heading = block.querySelector('h1, h2');
  const label = block.getAttribute('aria-label') || (heading && textOf(heading)) || pretty(block.id || block.tagName.toLowerCase());
  return clip(words(label), 32);
}

const isShown = el => {
  const r = el.getBoundingClientRect();
  if (r.width < 2 || r.height < 2) return false;
  const cs = getComputedStyle(el);
  return cs.display !== 'none' && cs.visibility !== 'hidden';
};

/**
 * Every part on the page under `root`: { key, label, group, kind ('shape' | 'object' | 'section'), els }.
 * Shapes of one kind and class that repeat five or more times in one drawing become one part.
 */
export function scanParts(root = document.body) {
  const parts = [], seen = new Set();
  const add = (els, kind, label) => {
    const key = pathOf(els[0], root).join('.') + (els.length > 1 ? `+${els.length}` : '');
    if (seen.has(key)) return;
    seen.add(key);
    parts.push({ key, label: label ?? describe(els[0]), group: groupOf(els[0]), kind, els });
  };
  for (const section of root.querySelectorAll('main > section, body > footer, body > header')) {
    add([section], 'section', `Whole section: ${groupOf(section)}`);
  }
  for (const svg of root.querySelectorAll('svg')) {
    if (svg.closest(SKIP) || !isShown(svg)) continue;
    const shapes = [...svg.querySelectorAll(SHAPES)].filter(s => !s.closest(SKIP) && isShown(s));
    const bunches = new Map();
    for (const s of shapes) {
      const k = `${s.tagName}.${s.getAttribute('class') ?? ''}`;
      bunches.set(k, [...(bunches.get(k) ?? []), s]);
    }
    for (const [, list] of bunches) {
      if (list.length >= 5 && list[0].getAttribute('class')) add(list, 'shape', `All ${list.length} ${pretty(list[0].getAttribute('class').split(' ')[0])}s`);
      else list.slice(0, 40).forEach(s => add([s], 'shape'));
    }
  }
  for (const el of root.querySelectorAll(OBJECTS)) {
    if (el.closest(SKIP) || el.closest('svg') && el.tagName.toLowerCase() !== 'svg' || !isShown(el)) continue;
    add([el], el.tagName.toLowerCase() === 'svg' ? 'shape' : 'object');
  }
  // In page order, so the list reads top to bottom.
  return parts.sort((a, b) => (a.els[0].compareDocumentPosition(b.els[0]) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
}

/** True for SVG shapes, which take fill and stroke rather than color and background. */
export const isShape = el => el instanceof SVGElement && el.tagName.toLowerCase() !== 'svg';

/** The CSS properties that paint `el` its main colour. Lines with no fill are painted by their stroke. */
export function paintProps(el) {
  if (!isShape(el)) return ['color', '-webkit-text-fill-color'];
  const fill = getComputedStyle(el).fill;
  return !fill || fill === 'none' ? ['stroke'] : ['fill'];
}

/** The colour `el` shows now, as the browser reports it. */
export function colourOf(el) {
  const cs = getComputedStyle(el);
  if (!isShape(el)) return cs.color;
  return cs.fill && cs.fill !== 'none' && !cs.fill.startsWith('url') ? cs.fill : cs.stroke;
}

/** Set (or, with an empty value, remove) inline style properties on elements. */
export function applyStyle(els, style) {
  for (const el of els) for (const [prop, value] of Object.entries(style)) {
    if (value) el.style.setProperty(prop, value, 'important');
    else el.style.removeProperty(prop);
  }
}
