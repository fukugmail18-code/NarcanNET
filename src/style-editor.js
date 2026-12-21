// The paint studio: the founder's colour, font and background editor, opened from the NarcanNET badge in the
// top-left corner on the dev server. Pick what to paint by dragging a box (any text down to single letters, and
// any shapes inside the box), by clicking, or from the list of parts the page is scanned for. Then paint it:
// a colour, a font, or a background of two colours with a split and a material (mesh, metal, fabric...).
// Changes are kept in this browser (localStorage) and put back on the next visit; "Reset to original" clears them.
// Text drawn on canvas (the big ANON, the map words) is a picture, so only its box can take a background.
import { ANGLES, backgroundCss, DEFAULT_BG, MATERIALS, METALS, PAIRS, SPLITS } from './editor/materials.js';
import { applyStyle, atPath, colourOf, isShape, paintProps, pathOf, scanParts } from './editor/parts.js';

const KEY = 'narcannet-style-edits';
const SWATCHES = ['#FF4F00', '#D54715', '#FFF4E0', '#DAF1CA', '#0A0A0A', '#FFFFFF', '#0F1A55', '#FFC15A'];
/** The "Try" grid and the "Shades" row, as in the logo's paint studio. */
export const TRY = [
  '#9A9A9A', '#4A4A4A', '#12A89A', '#FFFFFF', '#2F8FE8', '#E8662E', '#FF4F00', '#C8401B', '#1A1A7A', '#1E1E28', '#B4B4BE', '#0E2A4A',
  '#5AA6EE', '#33FFF0', '#55F5F0', '#4AA8FF', '#2ED67A', '#33FFE0', '#2A2AE8', '#8A1AE8', '#E01AE8', '#E0148A', '#7A1018', '#7A4A1A',
  '#7A801E', '#4A8A1E', '#1E9A2A', '#1E8A55', '#1E8A80', '#1E4A80', '#4A1A80', '#801A80', '#A0FFF5', '#A0C8F5', '#A09AF0', '#C890F0',
  '#F08AE8', '#F08AC8', '#D2D2D2', '#888888', '#2C2C2C',
];
export const SHADES = ['#7A2A08', '#A33208', '#C84A10', '#F07038', '#F08A60', '#F5A888', '#D06030', '#F05A10', '#E80A0A', '#F59A10', '#E80A30', '#F5E010'];
const KEEPERS = 'narcannet-style-keepers';
/** Fonts the founder may try here but not publish: their licence is personal use only. */
const PERSONAL = new Set(['Black Gatte']);

/** A colour in #RRGGBB form, or null. Takes #RGB, #RRGGBB and rgb()/rgba() strings. */
export function toHex(value) {
  const v = String(value).trim();
  let m = v.match(/^#?([0-9a-f]{6})$/i);
  if (m) return `#${m[1].toUpperCase()}`;
  m = v.match(/^#?([0-9a-f])([0-9a-f])([0-9a-f])$/i);
  if (m) return `#${m[1]}${m[1]}${m[2]}${m[2]}${m[3]}${m[3]}`.toUpperCase();
  m = v.match(/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i);
  if (m) return `#${[m[1], m[2], m[3]].map(n => Math.min(255, +n).toString(16).padStart(2, '0')).join('').toUpperCase()}`;
  return null;
}

/** True when the boxes { left, top, right, bottom } overlap. */
export const overlaps = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;

/** Normalised box from two corners. */
export const boxFrom = (x1, y1, x2, y2) => ({
  left: Math.min(x1, x2), top: Math.min(y1, y2), right: Math.max(x1, x2), bottom: Math.max(y1, y2),
});

/** Runs of consecutive true values in `flags` as [start, end) pairs. */
export function runs(flags) {
  const out = [];
  let start = -1;
  flags.forEach((on, i) => {
    if (on && start < 0) start = i;
    if (!on && start >= 0) { out.push([start, i]); start = -1; }
  });
  if (start >= 0) out.push([start, flags.length]);
  return out;
}

/** The font families the page has loaded, by name, without duplicates. */
export function pageFonts(doc = document) {
  const names = new Set();
  doc.fonts?.forEach(face => names.add(face.family.replace(/^["']|["']$/g, '')));
  return [...names].sort((a, b) => a.localeCompare(b));
}

// ---- Where an edit lives, so it can be put back after a reload.
// Letters: the anchor is the nearest element that comes from the page itself (not one of our spans, and not the
// letter spans the headline animations add), found by its path from <body>. Offsets count only the visible text
// inside it, so they stay the same whether the letters are split up or not. Parts: their elements' paths.

const isOurs = el => el.classList?.contains('se-x') || el.classList?.contains('ch') || el.classList?.contains('tw') || el.classList?.contains('tm');
const anchorOf = node => {
  let el = node.parentElement;
  while (el && el !== document.body && isOurs(el)) el = el.parentElement;
  return el;
};

/** The visible text nodes under `root`, in order (screen-reader-only copies left out). */
function visibleText(root) {
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: n => (n.parentElement.closest('.hidden-text, .se-panel, script, style, noscript, svg, canvas, title')
      ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  const out = [];
  while (walk.nextNode()) out.push(walk.currentNode);
  return out;
}

/** Wrap [start, end) of a text node in a styled span; returns the span. */
function wrap(node, start, end, id) {
  const range = document.createRange();
  range.setStart(node, start);
  range.setEnd(node, end);
  const span = document.createElement('span');
  span.className = 'se-x';
  span.dataset.se = id;
  range.surroundContents(span);
  return span;
}

/** Wrap the visible-text offsets [from, to) inside `anchor`; returns the spans. */
function wrapOffsets(anchor, from, to, id) {
  const spans = [];
  let at = 0;
  for (const node of visibleText(anchor)) {
    const len = node.data.length, s = Math.max(from, at), e = Math.min(to, at + len);
    if (s < e) spans.push({ node, s: s - at, e: e - at });
    at += len;
  }
  return spans.reverse().map(({ node, s, e }) => wrap(node, s, e, id)).reverse();
}

/** Visible-text offset of character `index` of `node` inside `anchor`. */
function offsetIn(anchor, node, index) {
  let at = 0;
  for (const n of visibleText(anchor)) {
    if (n === node) return at + index;
    at += n.data.length;
  }
  return -1;
}

/** Every letter inside `box` (viewport coordinates), wrapped, as one edit group per anchor. */
function pick(box, id) {
  const found = [];
  for (const node of visibleText(document.body)) {
    const range = document.createRange();
    range.selectNodeContents(node);
    if (![...range.getClientRects()].some(r => overlaps(r, box))) continue;
    // Letter by letter: a letter is in when the middle of it is inside the box.
    const inside = Array.from({ length: node.data.length }, (_, i) => {
      range.setStart(node, i); range.setEnd(node, i + 1);
      const r = range.getBoundingClientRect(), x = (r.left + r.right) / 2, y = (r.top + r.bottom) / 2;
      return r.width > 0 && x >= box.left && x <= box.right && y >= box.top && y <= box.bottom;
    });
    for (const [s, e] of runs(inside)) if (node.data.slice(s, e).trim()) found.push({ node, s, e });
  }
  // Record where each piece is before wrapping changes the text nodes.
  const edits = found.map(({ node, s, e }) => {
    const anchor = anchorOf(node);
    return { node, s, e, path: pathOf(anchor), from: offsetIn(anchor, node, s), to: offsetIn(anchor, node, s) + (e - s) };
  });
  const spans = edits.slice().reverse().map(({ node, s, e }) => wrap(node, s, e, id)).reverse();
  return { spans, pieces: edits.map(({ path, from, to }) => ({ path, from, to })) };
}


const PROPS = ['color', '-webkit-text-fill-color', 'fill', 'stroke', 'font-family', 'background-image', 'background-size', 'background-color'];

/** The inline style one element gets from an edit: its paint, font and background. */
export function styleFor(el, { paint, font, bg }) {
  const style = Object.fromEntries(PROPS.map(p => [p, '']));
  if (paint) for (const p of paintProps(el)) style[p] = paint;
  if (font && (!isShape(el) || el.tagName.toLowerCase() === 'text')) style['font-family'] = `'${font}'`;
  if (bg && !isShape(el)) {
    const { image, size } = backgroundCss(bg);
    Object.assign(style, { 'background-image': image, 'background-size': size, 'background-color': bg.c1 });
  }
  return style;
}

const elsOf = edit => (edit.kind === 'text'
  ? [...document.querySelectorAll(`.se-x[data-se="${edit.id}"]`)]
  : edit.paths.map(p => atPath(p)).filter(Boolean));
const show = edit => elsOf(edit).forEach(el => applyStyle([el], styleFor(el, edit)));
const used = edit => Boolean(edit.paint || edit.font || edit.bg);

/**
 * The story's pages were put in a new order (2026-12-08): the dentist moved from the third page to the first.
 * Edits are found by child-index path, so paths into the story's pages are moved to follow their page.
 * Letter edits in words that were rewritten are dropped: their letters are gone. Pure, for testing.
 * `stage` is the path of the story's .stage; `moves` maps old page index to new; `rewritten(old, rest)` says
 * whether the text at that place was rewritten.
 */
export const STORY_ORDER = 2;
const MOVES = { 3: 4, 4: 5, 5: 3 };
// Old pages 3 (2 a.m.), 4 (one bottle) and 6 (the runner) were rewritten; on the dentist's page (old 5) only its kicker.
const REWRITTEN = (old, rest) => old === 3 || old === 4 || old === 6 || (old === 5 && rest[0] === 1 && rest[1] === 0);
export function moveStoryEdits(edits, stage, moves = MOVES, rewritten = REWRITTEN) {
  const inStage = path => path.length > stage.length && stage.every((n, i) => path[i] === n);
  const move = path => {
    if (!inStage(path)) return path;
    const old = path[stage.length], to = moves[old] ?? old;
    return [...stage, to, ...path.slice(stage.length + 1)];
  };
  const lost = path => inStage(path) && rewritten(path[stage.length], path.slice(stage.length + 1));
  return edits.flatMap(edit => {
    if (edit.kind === 'text') {
      if (edit.pieces.some(piece => lost(piece.path))) return [];
      return [{ ...edit, pieces: edit.pieces.map(piece => ({ ...piece, path: move(piece.path) })) }];
    }
    return [{ ...edit, paths: edit.paths.map(move) }];
  });
}

const load = () => {
  try {
    // Edits saved before parts existed were letters only, with `color` for their paint.
    let edits = (JSON.parse(localStorage.getItem(KEY)) ?? []).map(e => ({ kind: 'text', ...e, paint: e.paint ?? e.color ?? '' }));
    const stage = document.querySelector('#story .stage');
    if (stage && Number(localStorage.getItem(`${KEY}-story-order`) ?? 1) < STORY_ORDER) {
      if (edits.length) { edits = moveStoryEdits(edits, pathOf(stage)); localStorage.setItem(KEY, JSON.stringify(edits)); }
      localStorage.setItem(`${KEY}-story-order`, String(STORY_ORDER));
    }
    return edits;
  } catch { return []; }
};
const save = edits => { try { localStorage.setItem(KEY, JSON.stringify(edits.filter(used))); } catch { /* private mode: not kept */ } };

/** Put back the edits saved in this browser, or the given ones (the built site passes the saved look). */
export function restoreEdits(edits = load()) {
  for (const edit of edits) {
    if (edit.kind === 'text') {
      for (const { path, from, to } of edit.pieces) {
        const anchor = atPath(path);
        if (anchor) wrapOffsets(anchor, from, to, edit.id);
      }
    }
    show(edit);
  }
}

/** One CSS rule per painted part, and a note per painted run of letters, for copying into the site's styles. */
function cssOf(edits) {
  const selector = el => {
    const steps = [];
    for (; el && el !== document.body; el = el.parentElement) steps.unshift(`> :nth-child(${[...el.parentElement.children].indexOf(el) + 1})`);
    return `body ${steps.join(' ')}`;
  };
  return edits.filter(used).map(edit => {
    const els = elsOf(edit);
    if (!els.length) return '';
    const rules = Object.entries(styleFor(els[0], edit)).filter(([, v]) => v).map(([p, v]) => `  ${p}: ${v};`).join('\n');
    if (edit.kind === 'text') return `/* letters “${els.map(e => e.textContent).join('')}” */\n/*\n${rules}\n*/`;
    return `/* ${edit.label} */\n${els.map(selector).join(',\n')} {\n${rules}\n}`;
  }).filter(Boolean).join('\n\n');
}

let uid = 0;
const newId = () => `e${Date.now().toString(36)}${(uid++).toString(36)}`;
const hexRandom = () => `#${Math.floor(Math.random() * 0x1000000).toString(16).padStart(6, '0').toUpperCase()}`;

/** Turn the badge into the button that opens the paint studio (on the dev server only). */
export function startStyleEditor(button) {
  if (!button) return;
  Object.assign(button, { tabIndex: 0, title: 'Paint studio: colours, fonts and backgrounds' });
  button.setAttribute('role', 'button');
  button.setAttribute('aria-expanded', 'false');
  button.setAttribute('aria-controls', 'style-editor');
  button.setAttribute('aria-label', 'NarcanNET: change colours and fonts');
  button.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); button.click(); }
  });

  let edits = load(), chosen = [], history = [], parts = [], open = false, drag = null;
  let tool = 'square', applyTo = 'parts', paintColor = '#FF4F00', bgState = { ...DEFAULT_BG };
  let keepers = (() => { try { return JSON.parse(localStorage.getItem(KEEPERS)) ?? ['#FF4F00', '#D54715']; } catch { return []; } })();
  const quiet = matchMedia('(prefers-reduced-motion: reduce)');

  // Black Gatte is a personal-use demo: it is loaded here, on the dev server only, and never shipped.
  import('../dev-fonts/black-gatte/BlackgatteDemo-KV14W.otf?url').then(({ default: url }) => {
    const face = new FontFace('Black Gatte', `url(${url})`);
    document.fonts.add(face);
    return face.load();
  }).catch(() => { /* the demo font is optional */ });

  const swatch = (c, cls = 'se-swatch') => `<button type="button" class="${cls}" data-color="${c}" style="background:${c}" aria-label="Colour ${c}"></button>`;
  const option = ([value, label]) => `<option value="${value}">${label}</option>`;
  const slider = (name, label, min, max) => `<label class="se-slide">${label} <input type="range" class="se-bg" data-k="${name}" min="${min}" max="${max}"></label>`;
  const panel = document.createElement('div');
  panel.id = 'style-editor';
  panel.className = 'se-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Paint studio: colours, fonts and backgrounds');
  panel.hidden = true;
  panel.innerHTML = `
    <p class="se-title">Paint studio</p>
    <div class="se-line"><span class="se-label">Tool</span><div class="se-row se-tools" role="group" aria-label="Tool">
      <button type="button" class="se-tool" data-tool="off">Off</button>
      <button type="button" class="se-tool" data-tool="square">&#9723; Square select</button>
      <button type="button" class="se-tool" data-tool="pick">Pick color</button>
      <button type="button" class="se-all">Select all</button>
      <button type="button" class="se-clear">Clear</button>
      <button type="button" class="se-undo">Undo</button>
    </div></div>
    <p class="se-picked" aria-live="polite">Drag a box over anything, click a shape, or pick a part below.</p>
    <details class="se-sec" open><summary class="se-label">Parts <span class="se-count"></span></summary>
      <div class="se-row"><input type="search" class="se-find" placeholder="Find a part: logo, button, John…" aria-label="Find a part">
        <button type="button" class="se-rescan" title="Look for parts again">Rescan</button></div>
      <p class="se-small">Click a part to pick it and jump to it; click again to drop it. Pick as many as you like.</p>
      <div class="se-parts" role="group" aria-label="Parts of the page"></div>
    </details>
    <div class="se-line"><span class="se-label">Paint</span><div class="se-row">
      <input type="color" class="se-color" value="#ff4f00" aria-label="Paint colour">
      <input type="text" class="se-hex" value="#FF4F00" maxlength="7" spellcheck="false" aria-label="Paint colour as a hex code">
      <button type="button" class="se-dropper">Screen dropper</button>
      <button type="button" class="se-random">Random</button>
      <button type="button" class="se-shuffle">Shuffle each part</button>
    </div></div>
    <div class="se-line"><span class="se-label">Apply to</span><div class="se-row" role="group" aria-label="What a colour goes on">
      <button type="button" class="se-to" data-to="parts">Selected parts</button>
      <button type="button" class="se-to" data-to="bg1">Background 1</button>
      <button type="button" class="se-to" data-to="bg2">Background 2</button>
    </div></div>
    <p class="se-label">Site colours</p><div class="se-row se-grid">${SWATCHES.map(c => swatch(c)).join('')}</div>
    <p class="se-label">Try</p><div class="se-row se-grid">${TRY.map(c => swatch(c)).join('')}</div>
    <p class="se-label">Shades</p><div class="se-row se-grid">${SHADES.map(c => swatch(c)).join('')}</div>
    <p class="se-label">Keepers <small>(shift-click one to remove it)</small></p><div class="se-row se-grid se-keepers"></div>
    <label class="se-line"><span class="se-label">Font</span><select class="se-font"><option value="">Keep the font</option></select></label>
    <details class="se-sec"><summary class="se-label">Background &amp; texture</summary>
      <p class="se-small">For the parts you picked: a box, a button, a section, letters. Shapes inside drawings take a colour only.</p>
      <div class="se-line"><span class="se-label">Material</span><div class="se-row">
        <select class="se-bg" data-k="material">${MATERIALS.map(option).join('')}</select>
        ${slider('strength', 'Strength', 0, 100)}${slider('scale', 'Scale', 2, 80)}${slider('dot', 'Mesh dots', 4, 66)}</div></div>
      <div class="se-line"><span class="se-label">Metals</span><div class="se-row">${METALS.map(([n, a, b]) => `<button type="button" class="se-metal" data-a="${a}" data-b="${b}" title="${n}" aria-label="${n}" style="background:linear-gradient(135deg, ${a}, ${b})"></button>`).join('')}</div></div>
      <div class="se-line"><span class="se-label">Colors</span><div class="se-row">
        <input type="color" class="se-bg" data-k="c1" aria-label="Background colour 1"><input type="color" class="se-bg" data-k="c2" aria-label="Background colour 2">
        <button type="button" class="se-swap">Swap</button>
        ${PAIRS.map(([a, b]) => `<button type="button" class="se-pair" data-a="${a}" data-b="${b}" aria-label="Colours ${a} and ${b}" style="background:linear-gradient(90deg, ${a} 50%, ${b} 50%)"></button>`).join('')}</div></div>
      <div class="se-line"><span class="se-label">Split</span><div class="se-row">
        <select class="se-bg" data-k="split">${SPLITS.map(option).join('')}</select>
        ${ANGLES.map(a => `<button type="button" class="se-angle" data-angle="${a}">${a}°</button>`).join('')}</div></div>
      <div class="se-row">${slider('angle', 'Angle', 0, 360)}${slider('position', 'Position', 0, 100)}${slider('size', 'Size', 0, 100)}${slider('soft', 'Soft edge', 0, 100)}</div>
      <button type="button" class="se-bg-off">No background</button>
    </details>
    <div class="se-row se-actions">
      <button type="button" class="se-copy">Copy changes as CSS</button>
      <button type="button" class="se-side">&#8644; Move panel</button>
      <button type="button" class="se-reset">Reset to original</button>
      <button type="button" class="se-done">Hide (Esc)</button>
    </div>`;
  const veil = document.createElement('div');
  veil.className = 'se-veil';
  veil.hidden = true;
  const marquee = document.createElement('div');
  marquee.className = 'se-marquee';
  veil.append(marquee);
  document.body.append(veil, panel);

  const $ = s => panel.querySelector(s);
  const fontSelect = $('.se-font'), colorInput = $('.se-color'), hexInput = $('.se-hex'), picked = $('.se-picked');
  const say = text => { picked.textContent = text; };

  // ---- The parts list.
  const drawParts = () => {
    const find = $('.se-find').value.trim().toLowerCase();
    const list = parts.filter(p => !find || `${p.label} ${p.group}`.toLowerCase().includes(find));
    $('.se-count').textContent = `(${parts.length} found)`;
    const box = $('.se-parts');
    box.replaceChildren();
    let group = null;
    for (const part of list) {
      if (part.group !== group) {
        group = part.group;
        const h = document.createElement('p');
        h.className = 'se-group';
        h.textContent = group;
        box.append(h);
      }
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = `se-chip se-${part.kind}`;
      chip.dataset.key = part.key;
      chip.setAttribute('aria-pressed', String(chosen.some(e => e.key === part.key)));
      const dot = document.createElement('span');
      dot.className = 'se-dot';
      dot.style.background = colourOf(part.els[0]);
      chip.append(dot, part.label);
      box.append(chip);
    }
  };
  const rescan = () => { parts = scanParts(); drawParts(); };
  // After painting, only the colour dots change, so the list keeps its place.
  const updateDots = () => panel.querySelectorAll('.se-chip').forEach(chip => {
    const part = parts.find(p => p.key === chip.dataset.key);
    if (part) chip.querySelector('.se-dot').style.background = colourOf(part.els[0]);
  });

  const fillFonts = () => {
    const keep = fontSelect.value;
    fontSelect.replaceChildren(new Option('Keep the font', ''), ...pageFonts().map(f => {
      const o = new Option(PERSONAL.has(f) ? `${f} (personal use only)` : f, f);
      o.style.fontFamily = `'${f}'`;
      return o;
    }));
    fontSelect.value = keep;
  };
  const drawKeepers = () => {
    $('.se-keepers').innerHTML = `${keepers.map(c => swatch(c, 'se-swatch se-keeper')).join('')}<button type="button" class="se-keep" aria-label="Keep the paint colour">+</button>`;
  };
  const drawBg = () => panel.querySelectorAll('.se-bg').forEach(input => { input.value = bgState[input.dataset.k]; });

  const setTool = name => {
    tool = name;
    panel.querySelectorAll('.se-tool').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tool === name)));
    veil.hidden = !open || name === 'off';
    veil.dataset.tool = name;
  };
  const setApplyTo = to => {
    applyTo = to;
    panel.querySelectorAll('.se-to').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.to === to)));
  };
  const setPaint = c => {
    const hex = toHex(c);
    if (!hex) return null;
    paintColor = hex;
    colorInput.value = hex.toLowerCase();
    hexInput.value = hex;
    return hex;
  };

  // ---- Picking.
  const mark = () => {
    document.querySelectorAll('.se-sel').forEach(el => el.classList.remove('se-sel'));
    chosen.forEach(edit => elsOf(edit).forEach(el => el.classList.add('se-sel')));
    panel.querySelectorAll('.se-chip').forEach(c => c.setAttribute('aria-pressed', String(chosen.some(e => e.key === c.dataset.key))));
    if (!chosen.length) { say('Drag a box over anything, click a shape, or pick a part below.'); return; }
    const names = chosen.map(e => (e.kind === 'text' ? `“${elsOf(e).map(s => s.textContent).join('').trim()}”` : e.label));
    const all = names.join(', ');
    say(`Picked ${chosen.length}: ${all.length > 90 ? `${all.slice(0, 89)}…` : all}`);
    const first = chosen[0];
    if (first.paint) setPaint(first.paint);
    fontSelect.value = first.font ?? '';
    if (first.bg) { bgState = { ...DEFAULT_BG, ...first.bg }; drawBg(); }
  };
  const editForPart = part => {
    let edit = edits.find(e => e.key === part.key);
    if (!edit) {
      edit = { id: newId(), kind: 'part', key: part.key, label: `${part.label} (${part.group})`, paths: part.els.map(el => pathOf(el)), paint: '', font: '', bg: null };
      edits.push(edit);
    }
    return edit;
  };
  const frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  const seen = el => {
    let shown = 1;
    for (let e = el; e && e !== document.body; e = e.parentElement) shown *= +getComputedStyle(e).opacity;
    return shown > 0.5;
  };
  const jumpTo = async el => {
    // Parts on a scroll-driven stage only show part of the way through it: step through the stage until it does.
    const scrub = el.closest('.scrub');
    if (scrub && document.documentElement.classList.contains('live')) {
      const top = scrub.getBoundingClientRect().top + scrollY, room = Math.max(0, scrub.offsetHeight - innerHeight);
      for (let t = 0; t <= 1.0001; t += 0.05) {
        scrollTo({ top: top + t * room, behavior: 'instant' });
        await frame();
        if (seen(el)) break;
      }
    } else {
      el.scrollIntoView({ behavior: quiet.matches ? 'auto' : 'smooth', block: 'center', inline: 'nearest' });
    }
    el.classList.remove('se-flash');
    void el.getBoundingClientRect();
    el.classList.add('se-flash');
    setTimeout(() => el.classList.remove('se-flash'), 1400);
  };

  /** Pick every letter and every shape or picture inside `box`, adding to what is picked with Shift. */
  const grab = (box, { add = false, click = false } = {}) => {
    const shown = veil.hidden;
    veil.hidden = true; // so things are measured and hit without the veil in the way
    const id = newId();
    const { spans, pieces } = pick(box, id);
    const found = [];
    if (spans.length) {
      const edit = { id, kind: 'text', pieces, paint: '', font: '', bg: null };
      edits.push(edit);
      found.push(edit);
    }
    const inside = r => r.left >= box.left - 1 && r.right <= box.right + 1 && r.top >= box.top - 1 && r.bottom <= box.bottom + 1;
    if (click && !spans.length) {
      // A click with no letter under it picks the smallest part there.
      const x = box.left + 1, y = box.top + 1;
      const hit = parts.filter(p => p.els.some(el => { const r = el.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; }))
        .sort((a, b) => area(a) - area(b))[0];
      if (hit) found.push(editForPart(hit));
    } else if (!click) {
      for (const part of parts) {
        if (part.kind === 'section' || part.kind === 'object' && part.els[0].textContent.trim()) continue;
        if (part.els.every(el => inside(el.getBoundingClientRect()))) found.push(editForPart(part));
      }
    }
    veil.hidden = shown;
    if (!found.length) { say('Nothing there to pick. Try the parts list.'); return; }
    chosen = add ? [...new Set([...chosen, ...found])] : found;
    mark();
  };
  const area = part => part.els.reduce((sum, el) => { const r = el.getBoundingClientRect(); return sum + r.width * r.height; }, 0);

  // ---- Painting.
  const change = (values, note = true) => {
    if (!chosen.length) { say('That is your paint now. Pick something to use it on.'); return; }
    if (note) history.push(chosen.map(edit => ({ edit, was: { paint: edit.paint, font: edit.font, bg: edit.bg } })));
    for (const edit of chosen) {
      Object.assign(edit, typeof values === 'function' ? values(edit) : values);
      show(edit);
    }
    save(edits);
    updateDots();
  };
  const changeBg = (patch, note = true) => {
    bgState = { ...bgState, ...patch };
    drawBg();
    change({ bg: { ...bgState } }, note);
  };
  const usePaint = c => {
    const hex = setPaint(c);
    if (!hex) return;
    if (applyTo === 'bg1') changeBg({ c1: hex });
    else if (applyTo === 'bg2') changeBg({ c2: hex });
    else change({ paint: hex });
  };

  const showPanel = on => {
    open = on;
    panel.hidden = !on;
    button.setAttribute('aria-expanded', String(on));
    document.documentElement.classList.toggle('se-open', on);
    setTool(tool);
    if (on) {
      fillFonts(); drawKeepers(); drawBg(); setApplyTo(applyTo); rescan();
      panel.querySelector('.se-tool[aria-pressed="true"]')?.focus();
    } else { chosen = []; mark(); }
  };

  button.addEventListener('click', () => showPanel(!open));
  $('.se-done').addEventListener('click', () => { showPanel(false); button.focus(); });
  $('.se-side').addEventListener('click', () => panel.classList.toggle('se-right'));
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') { showPanel(false); button.focus(); } });
  document.addEventListener('keydown', e => { if (open && e.key === 'Escape') showPanel(false); });
  panel.querySelectorAll('.se-tool').forEach(b => b.addEventListener('click', () => setTool(b.dataset.tool)));
  panel.querySelectorAll('.se-to').forEach(b => b.addEventListener('click', () => setApplyTo(b.dataset.to)));
  $('.se-find').addEventListener('input', drawParts);
  $('.se-rescan').addEventListener('click', rescan);
  $('.se-parts').addEventListener('click', e => {
    const chip = e.target.closest('.se-chip');
    const part = chip && parts.find(p => p.key === chip.dataset.key);
    if (!part) return;
    const edit = editForPart(part);
    if (chosen.includes(edit)) chosen = chosen.filter(c => c !== edit);
    else { chosen = [...chosen, edit]; jumpTo(part.els[0]); }
    mark();
  });
  $('.se-all').addEventListener('click', () => grab({ left: 0, top: 0, right: innerWidth, bottom: innerHeight }));
  $('.se-clear').addEventListener('click', () => change({ paint: '', font: '', bg: null }));
  $('.se-undo').addEventListener('click', () => {
    const step = history.pop();
    if (!step) { say('Nothing to undo.'); return; }
    for (const { edit, was } of step) { Object.assign(edit, was); show(edit); }
    save(edits);
    updateDots();
  });
  $('.se-reset').addEventListener('click', () => {
    if (!edits.some(used) || !window.confirm('Put every colour, font and background back the way the site had them?')) return;
    for (const edit of edits) { Object.assign(edit, { paint: '', font: '', bg: null }); show(edit); }
    document.querySelectorAll('.se-x').forEach(s => s.replaceWith(...s.childNodes));
    edits = []; chosen = []; history = [];
    save(edits);
    mark(); rescan();
  });
  $('.se-copy').addEventListener('click', async () => {
    const css = cssOf(edits);
    if (!css) { say('Nothing painted yet.'); return; }
    try { await navigator.clipboard.writeText(css); say('Copied your changes as CSS.'); } catch { say('The browser would not let me copy.'); }
  });
  panel.addEventListener('click', e => {
    const b = e.target.closest('.se-swatch');
    if (!b) return;
    if (e.shiftKey && b.classList.contains('se-keeper')) {
      keepers = keepers.filter(c => c !== b.dataset.color);
      try { localStorage.setItem(KEEPERS, JSON.stringify(keepers)); } catch { /* not kept */ }
      drawKeepers();
      return;
    }
    usePaint(b.dataset.color);
  });
  $('.se-keepers').addEventListener('click', e => {
    if (!e.target.closest('.se-keep') || keepers.includes(paintColor)) return;
    keepers.push(paintColor);
    try { localStorage.setItem(KEEPERS, JSON.stringify(keepers)); } catch { /* not kept */ }
    drawKeepers();
  });
  colorInput.addEventListener('input', () => usePaint(colorInput.value));
  hexInput.addEventListener('change', () => { if (!toHex(hexInput.value)) hexInput.value = paintColor; else usePaint(hexInput.value); });
  $('.se-random').addEventListener('click', () => usePaint(hexRandom()));
  $('.se-shuffle').addEventListener('click', () => change(() => ({ paint: hexRandom() })));
  const dropper = $('.se-dropper');
  if (!('EyeDropper' in window)) { dropper.disabled = true; dropper.title = 'This browser has no screen dropper; use Pick color instead.'; }
  dropper.addEventListener('click', async () => {
    try { usePaint((await new window.EyeDropper().open()).sRGBHex); } catch { /* cancelled */ }
  });
  fontSelect.addEventListener('change', () => change({ font: fontSelect.value }));

  // Background controls: every change goes on the picked parts at once.
  panel.querySelectorAll('.se-bg').forEach(input => {
    const numeric = input.type === 'range';
    input.addEventListener('input', () => changeBg({ [input.dataset.k]: numeric ? +input.value : input.value }, false));
    input.addEventListener('change', () => changeBg({ [input.dataset.k]: numeric ? +input.value : input.value }));
  });
  panel.querySelectorAll('.se-metal').forEach(b => b.addEventListener('click', () => changeBg({
    c1: b.dataset.a, c2: b.dataset.b, split: 'two-tone', angle: 135, position: 50, soft: 100, material: 'brushed', strength: 60,
  })));
  panel.querySelectorAll('.se-pair').forEach(b => b.addEventListener('click', () => changeBg({ c1: b.dataset.a, c2: b.dataset.b })));
  panel.querySelectorAll('.se-angle').forEach(b => b.addEventListener('click', () => changeBg({ angle: +b.dataset.angle })));
  $('.se-swap').addEventListener('click', () => changeBg({ c1: bgState.c2, c2: bgState.c1 }));
  $('.se-bg-off').addEventListener('click', () => change({ bg: null }));

  // Square select: press, drag a box, let go (Shift adds to what is picked). A click picks the letter or the
  // smallest shape under the pointer. Pick color: click anything to take its colour as your paint.
  veil.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    if (tool === 'pick') {
      veil.hidden = true;
      const under = document.elementFromPoint(e.clientX, e.clientY);
      veil.hidden = false;
      const hex = under && setPaint(colourOf(under));
      say(hex ? `Paint is now ${hex}, taken from the page.` : 'No colour there.');
      return;
    }
    veil.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY, add: e.shiftKey };
    Object.assign(marquee.style, { left: `${e.clientX}px`, top: `${e.clientY}px`, width: '0px', height: '0px', display: 'block' });
  });
  veil.addEventListener('pointermove', e => {
    if (!drag) return;
    const b = boxFrom(drag.x, drag.y, e.clientX, e.clientY);
    Object.assign(marquee.style, { left: `${b.left}px`, top: `${b.top}px`, width: `${b.right - b.left}px`, height: `${b.bottom - b.top}px` });
  });
  veil.addEventListener('pointerup', e => {
    if (!drag) return;
    const b = boxFrom(drag.x, drag.y, e.clientX, e.clientY), add = drag.add;
    drag = null;
    marquee.style.display = 'none';
    const click = b.right - b.left < 4 && b.bottom - b.top < 4;
    if (click) Object.assign(b, { left: b.left - 1, right: b.right + 1, top: b.top - 1, bottom: b.bottom + 1 });
    grab(b, { add, click });
  });
}
