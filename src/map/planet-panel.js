// The glass panel that sets the planets up, so it all works by touch too. Opened from its own button on the map.
import { CAGE_LINES, CAGES, CARPET_TEXTURES, FONTS, LIGHT_SHAPES, NAMES, NODE_SHAPES, PAIRS, RING_STYLES, SKINS, SPEEDS, TEXTURES } from './planets.js';

/** Hue (0 to 360), saturation and lightness (0 to 100) as #rrggbb. */
export function hslHex(h, s, l) {
  s /= 100; l /= 100;
  const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = n => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1))));
  return `#${[f(0), f(8), f(4)].map(v => v.toString(16).padStart(2, '0')).join('')}`;
}
/** The colour at a spot on the pie: round it is the hue (red at the top), out from the middle it goes from white to full. */
export function pieColour(x, y) {
  const far = Math.min(1, Math.hypot(x, y)), hue = ((Math.atan2(y, x) * 180) / Math.PI + 90 + 360) % 360;
  return hslHex(hue, 100, 100 - 50 * far);
}

const el = (tag, attrs = {}, ...children) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v);
  e.append(...children);
  return e;
};

/** `planets` is startPlanets(); `host` is the part of the map the button and panel go in. */
export function createPanel(host, planets) {
  let at = 0, shown = false;
  const button = el('button', { type: 'button', class: 'planet-button glass', 'aria-expanded': 'false', 'aria-controls': 'planet-panel', onclick: () => toggle() }, 'Planets');
  const panel = el('div', { id: 'planet-panel', class: 'planet-panel glass', role: 'dialog', 'aria-label': 'Planets', hidden: '' });
  host.append(button, panel);

  const choice = (label, on, run, extra = {}) => el('button', { type: 'button', class: 'planet-choice', 'aria-pressed': String(on), ...extra, onclick: run }, label);
  // Several rows share words (Dots, Beads, Glow), so each choice is named with its row too: "Running lights: Dots".
  const row = (title, ...items) => {
    for (const item of items) if (item.classList?.contains('planet-choice') && !item.hasAttribute('aria-label')) item.setAttribute('aria-label', `${title}: ${item.textContent}`);
    return el('div', { class: 'planet-row', role: 'group', 'aria-label': title }, el('strong', {}, title), el('div', { class: 'planet-items' }, ...items));
  };
  // A pie of every colour: tap anywhere on it. By keyboard, Enter or Space steps round it.
  let stepHue = 0;
  const pie = (label, value, pick) => {
    const b = el('button', { type: 'button', class: 'color-pie', title: label, 'aria-label': `${label}${value ? `: ${value}` : ''}`, 'aria-pressed': String(Boolean(value)), style: `--now:${value || 'transparent'}` });
    b.addEventListener('click', e => {
      if (e.detail === 0) { stepHue = (stepHue + 30) % 360; pick(hslHex(stepHue, 100, 55)); return; }
      const r = b.getBoundingClientRect();
      pick(pieColour((e.clientX - r.left - r.width / 2) / (r.width / 2), (e.clientY - r.top - r.height / 2) / (r.height / 2)));
    });
    return b;
  };
  const slider = (label, min, max, step, value, run) => el('input', { type: 'range', min: String(min), max: String(max), step: String(step), value: String(value), 'aria-label': label, oninput: e => run(Number(e.target.value)) });
  const heading = text => el('h3', { class: 'planet-heading' }, text);
  const swatch = (pair, on, run) => el('button', { type: 'button', class: 'planet-swatch', title: pair.name, 'aria-label': pair.name, 'aria-pressed': String(on), style: `--a:${pair.a};--b:${pair.b}`, onclick: run });

  function refresh() {
    if (!shown) return;
    // Mid-drag, the slider must not be replaced under the finger.
    if (document.activeElement?.type === 'range' && panel.contains(document.activeElement)) return;
    const look = planets.look, planet = look.planets[at], set = edit => planets.change(edit);
    const focused = [...panel.querySelectorAll('button, input')].indexOf(document.activeElement), top = panel.scrollTop;
    const say = el('p', { class: 'planet-say', role: 'status' });
    const file = el('input', { type: 'file', accept: 'image/*', class: 'hidden-text', tabindex: '-1', 'aria-label': `Picture for ${NAMES[at]}`, onchange: async e => {
      const picked = e.target.files[0], planetAt = at;
      if (!picked) return;
      try { await planets.setPicture(planetAt, picked); refresh(); } catch { say.textContent = 'That picture would not open. Try a JPG or PNG.'; }
    } });
    const ringSize = el('input', { type: 'range', min: '0.5', max: '2.5', step: '0.05', value: String(planet.ringSize), 'aria-label': 'Star pointer size', oninput: e => set(l => { l.planets[at].ringSize = Number(e.target.value); }) });
    const face = el('input', { type: 'range', min: '0', max: String(Math.PI * 2), step: '0.01', value: String(((planet.face % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)), 'aria-label': 'Turn the picture', oninput: e => set(l => { l.planets[at].face = Number(e.target.value); }) });
    const size = el('input', { type: 'range', min: '0.3', max: '10', step: '0.1', value: String(look.size), 'aria-label': 'Planet size', oninput: e => set(l => { l.size = Number(e.target.value); }) });
    panel.replaceChildren(
      el('div', { class: 'planet-top' }, ...NAMES.map((name, i) => choice(name, i === at, () => { at = i; refresh(); })),
        el('button', { type: 'button', class: 'planet-close', 'aria-label': 'Close', onclick: () => toggle(false) }, '×')),
      row('Rings', choice('Off', !look.rings, () => set(l => { l.rings = false; })), choice('On', look.rings, () => set(l => { l.rings = true; }))),
      row('Planet colors', ...PAIRS.map(p => swatch(p, p.id === planet.pair, () => set(l => { l.planets[at].pair = p.id; })))),
      row('Planet fabric', ...SKINS.map(s => choice(s.name, s.id === planet.skin, () => set(l => { l.planets[at].skin = s.id; })))),
      row('Light inside', choice('Off', !planet.inside, () => set(l => { l.planets[at].inside = null; })),
        pie('Light inside colour', planet.inside, hex => set(l => { l.planets[at].inside = hex; }))),
      row('Light outside, shining on it', choice('Off', !planet.outside, () => set(l => { l.planets[at].outside = null; })),
        pie('Light outside colour', planet.outside, hex => set(l => { l.planets[at].outside = hex; }))),
      row('Star pointer colors', choice('Match', planet.ring === 'match', () => set(l => { l.planets[at].ring = 'match'; })),
        ...PAIRS.map(p => swatch(p, p.id === planet.ring, () => set(l => { l.planets[at].ring = p.id; }))),
        pie('Any ring colour', planet.ring === 'custom' ? planet.ringHex : null, hex => set(l => { l.planets[at].ring = 'custom'; l.planets[at].ringHex = hex; }))),
      row('Ring thickness', slider('Ring thickness', 0.3, 5, 0.1, planet.ringWidth, v => set(l => { l.planets[at].ringWidth = v; }))),
      row('Star pointer style', ...RING_STYLES.map(s => choice(s.name, s.id === planet.style, () => set(l => { l.planets[at].style = s.id; })))),
      row('Star pointer texture', ...TEXTURES.map(t => choice(t.name, t.id === planet.texture, () => set(l => { l.planets[at].texture = t.id; })))),
      row('Star pointer size', ringSize),
      row('Writing on the rings', choice('Showing', planet.words, () => set(l => { l.planets[at].words = true; })), choice('Hidden', !planet.words, () => set(l => { l.planets[at].words = false; }))),
      row('Picture inside', choice(planets.hasPicture(at) ? 'Change picture' : 'Add picture', false, () => file.click()),
        ...(planets.hasPicture(at) ? [choice('Remove', false, async () => { await planets.setPicture(at, null); refresh(); })] : []), file, say),
      ...(planets.hasPicture(at) ? [
        row('Picture', choice('Turns with the planet', !planet.hold, () => set(l => { l.planets[at].hold = false; })), choice('Locked facing you', planet.hold, () => set(l => { l.planets[at].hold = true; }))),
        row('What faces forward', face),
      ] : []),
      row('Lettering', ...FONTS.map((f, i) => choice(f.name, i === look.font, () => set(l => { l.font = i; }), { style: `font-family:'${f.css}',sans-serif` }))),
      row('Size', size),
      row('Spin', ...SPEEDS.map((s, i) => choice(s.name, i === look.speed, () => set(l => { l.speed = i; })))),
      heading('Cage'),
      row('Cage material', ...CAGES.map(c => el('button', { type: 'button', class: 'planet-swatch cage-swatch', title: c.name, 'aria-label': `Cage: ${c.name}`, 'aria-pressed': String(c.id === look.cage), style: `--a:rgb(${c.line});--b:rgb(${c.edge})`, 'data-glass': String(Boolean(c.glass)), onclick: () => set(l => { l.cage = c.id; }) }))),
      row('Cage lines', ...CAGE_LINES.map(c => choice(c.name, c.id === look.cageLine, () => set(l => { l.cageLine = c.id; })))),
      row('More cage lines', choice('Fewer', !look.cageExtra, () => set(l => { l.cageExtra = false; })), choice('More', look.cageExtra, () => set(l => { l.cageExtra = true; }))),
      row('Cage thickness', slider('Cage thickness', 0.3, 4, 0.1, look.cageWidth, v => set(l => { l.cageWidth = v; }))),
      row('Cage brightness', slider('Cage brightness', 0.2, 2.5, 0.05, look.cageBright, v => set(l => { l.cageBright = v; }))),
      row('Joints', ...NODE_SHAPES.map(s => choice(s.name, s.id === look.nodeShape, () => set(l => { l.nodeShape = s.id; })))),
      row('Running lights', ...LIGHT_SHAPES.map(s => choice(s.name, s.id === look.lightShape, () => set(l => { l.lightShape = s.id; }))),
        pie('Running light colour', look.lightColor, hex => set(l => { l.lightColor = hex; })), choice('White', look.lightColor === '#FFFFFF', () => set(l => { l.lightColor = '#FFFFFF'; }))),
      row('Running light brightness', slider('Running light brightness', 0.2, 2.5, 0.05, look.lightBright, v => set(l => { l.lightBright = v; }))),
      heading('The triangle'),
      row('Light inside the triangle', choice('Rainbow', look.triFill.mode === 'rainbow', () => set(l => { l.triFill.mode = 'rainbow'; })),
        choice('My colours', look.triFill.mode === 'pair', () => set(l => { l.triFill.mode = 'pair'; }))),
      row('Top colour', pie('Triangle top colour', look.triFill.mode === 'pair' ? look.triFill.top : null, hex => set(l => { l.triFill.mode = 'pair'; l.triFill.top = hex; }))),
      row('Bottom colour', pie('Triangle bottom colour', look.triFill.mode === 'pair' ? look.triFill.bottom : null, hex => set(l => { l.triFill.mode = 'pair'; l.triFill.bottom = hex; }))),
      heading('The map'),
      row('Rings of light on the land', choice('Showing', look.landRings.on, () => set(l => { l.landRings.on = true; })), choice('Hidden', !look.landRings.on, () => set(l => { l.landRings.on = false; })),
        pie('Ring light colour', look.landRings.color, hex => set(l => { l.landRings.color = hex; })), choice('Teal', look.landRings.color === '#3DEBC4', () => set(l => { l.landRings.color = '#3DEBC4'; }))),
      row('Ring light thickness', slider('Ring light thickness', 0.3, 5, 0.1, look.landRings.width, v => set(l => { l.landRings.width = v; }))),
      row('Ring light speed', slider('Ring light speed', 0.1, 5, 0.05, look.landRings.speed, v => set(l => { l.landRings.speed = v; }))),
      row('North America turns', pie('North America colour', look.takeover, hex => set(l => { l.takeover = hex; })), choice('Orange', look.takeover === '#FF6A1A', () => set(l => { l.takeover = '#FF6A1A'; }))),
      heading('Moving carpet'),
      row('Carpet', choice('Showing', look.carpet.on, () => set(l => { l.carpet.on = true; })), choice('Hidden', !look.carpet.on, () => set(l => { l.carpet.on = false; }))),
      row('Carpet speed', slider('Carpet speed', 0.1, 4, 0.05, look.carpet.speed, v => set(l => { l.carpet.speed = v; }))),
      row('Bump size, very small to large', slider('Bump size', 0.25, 4, 0.05, look.carpet.bumps, v => set(l => { l.carpet.bumps = v; }))),
      row('Carpet colour', choice('Natural', !look.carpet.color, () => set(l => { l.carpet.color = null; })),
        pie('Carpet colour', look.carpet.color, hex => set(l => { l.carpet.color = hex; }))),
      row('Carpet texture', ...CARPET_TEXTURES.map(t => choice(t.name, t.id === look.carpet.texture, () => set(l => { l.carpet.texture = t.id; })))),
      row('Padlocks', choice('Hidden', !look.locks, () => set(l => { l.locks = false; })), choice('Showing', look.locks, () => set(l => { l.locks = true; }))),
    );
    panel.scrollTop = top;
    if (focused >= 0) panel.querySelectorAll('button, input')[focused]?.focus({ preventScroll: true });
  }
  function toggle(on = !shown) {
    const inside = panel.contains(document.activeElement);
    shown = on;
    panel.hidden = !on;
    button.setAttribute('aria-expanded', String(on));
    if (on) refresh(); else if (inside) button.focus();
  }
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); toggle(false); } });
  // The map must not take these for its own drags and zooms.
  for (const part of [button, panel]) for (const type of ['pointerdown', 'wheel']) part.addEventListener(type, e => e.stopPropagation(), { passive: true });
  return { refresh, close: () => toggle(false), stop() { button.remove(); panel.remove(); } };
}
