/**
 * The drawn artwork the portals, the puzzles and the search cards share, as vector pictures: a solar system, sacred
 * geometry, yin and yang, the moon, a lotus, and rings, rays, iris, halftone and spiral. Pure strings, no page needed.
 *
 * artSvg(id, scheme, { v, ground, wide }) : v picks a variation; ground: false leaves the background out, so the
 * drawing can be inlaid in wood or metal; wide is width / height, for one large picture across many portals.
 */
export const ART = ['solar', 'sacred', 'yinyang', 'moon', 'lotus', 'rings', 'rays', 'iris', 'halftone', 'spiral'];

const GOLD = ['#fff1c4', '#d9a441', '#7d5214'], SILVER = ['#ffffff', '#b9c3cd', '#5c6670'], ROSE = ['#ffe6da', '#e0a08a', '#8a4b3c'], BRASS = ['#fbeebc', '#c69a45', '#6b4c17'], INK = ['#4a4650', '#25222a', '#141217'];
/** Colour sets chosen to sit together: a ground (centre, edge), a metal for the lines, three colours. */
export const SCHEMES = [
  { ground: ['#16295c', '#060a18'], metal: GOLD, a: '#e8b44c', b: '#f6ecd2', c: '#3d74bd' }, // midnight and gold
  { ground: ['#4d1320', '#14060a'], metal: ROSE, a: '#f0876a', b: '#ffe6d6', c: '#a82f48' }, // oxblood and rose gold
  { ground: ['#0a4450', '#041317'], metal: BRASS, a: '#5cc9bd', b: '#f3ecd4', c: '#d8953a' }, // deep teal and brass
  { ground: ['#f7f1e3', '#dccfb3'], metal: INK, a: '#d5432c', b: '#23202a', c: '#2f7377' }, // ivory, ink and vermilion
  { ground: ['#3a1a58', '#0e0718'], metal: SILVER, a: '#bf96f5', b: '#f9eaff', c: '#e8809f' }, // aubergine and silver
  { ground: ['#143c29', '#06110b'], metal: GOLD, a: '#ff8a1f', b: '#f4f2e2', c: '#3f9464' }, // forest and lime
  { ground: ['#30353c', '#0b0c0e'], metal: SILVER, a: '#ffb02e', b: '#f5f7f9', c: '#7d8894' }, // graphite and amber
];
/** A colour set from three free colours, for places that bring their own. */
export const schemeOf = ([a, b, c]) => ({ ground: ['#171c22', '#050605'], metal: SILVER, a, b: '#f4f1e6', c: c === a ? b : c });

const TAU = Math.PI * 2, f = n => +n.toFixed(2);
const at = (r, a, x = 0, y = 0) => `${f(x + Math.cos(a) * r)} ${f(y + Math.sin(a) * r)}`;
const circle = (r, set, x = 0, y = 0) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" ${set}/>`;
const line = (w = 0.6, o = 1) => `fill="none" stroke="url(#m)" stroke-width="${w}" stroke-opacity="${o}"`;
const path = (d, set) => `<path d="${d}" ${set}/>`;
const turn = (deg, body) => `<g transform="rotate(${f(deg)})">${body}</g>`;
const times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const seeded = seed => { let s = seed * 9301 + 49297; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; };
const ticks = (n, r0, r1, w, o = 1, every = 0, r2 = r1) => path(times(n, i => { const a = (i / n) * TAU; return `M${at(r0, a)}L${at(every && i % every === 0 ? r2 : r1, a)}`; }), line(w, o));

const DRAW = {
  solar(s, v, reach) {
    const rnd = seeded(v + 3), wide = reach > 145, [x, y] = wide ? [-reach * 0.3, 8] : v % 2 ? [0, 0] : [-34, 30], defs = [];
    let out = times(wide ? 130 : 46, () => circle(0.25 + rnd() * 0.5, `fill="${s.b}" opacity="${f(0.25 + rnd() * 0.6)}"`, (rnd() * 2 - 1) * reach, (rnd() * 2 - 1) * (wide ? 100 : reach)));
    const sizes = [2.4, 3.6, 4.2, 3.2, 10, 8, 5.6, 5, 7, 4], tones = [s.c, s.a, s.b, s.c, s.a, s.b, s.c, s.a, s.c, s.b];
    const placed = [];
    let r = 25;
    for (let k = 0; k < 10 && r < reach * 1.4; k += 1) {
      out += circle(r, line(k % 3 === 2 ? 0.9 : 0.5, 0.8), x, y);
      if (k === 3) out += path(times(140, i => `M${at(r + 5 + rnd() * 4, (i / 140) * TAU, x, y)}h.01`), `${line(0.9, 0.7)} stroke-linecap="round"`); // a belt of small stones
      let a = 0, px = 0, py = 0; const room = wide ? 34 : 14;
      for (let t = 0; t < 40; t += 1) { a = rnd() * TAU; px = x + Math.cos(a) * r; py = y + Math.sin(a) * r; if ((wide ? Math.abs(px) < reach * 0.78 && Math.abs(py) < 78 : Math.hypot(px, py) < 74) && (t > 30 || placed.every(q => Math.hypot(q[0] - px, q[1] - py) > room))) break; }
      placed.push([px, py]);
      const size = sizes[k] * (wide ? 2 : 1), id = `p${k}`, back = `A${f(size * 2.1)} ${f(size * 0.62)} 0 0`;
      defs.push(`<radialGradient id="${id}" cx="${f(50 - Math.cos(a) * 32)}%" cy="${f(50 - Math.sin(a) * 32)}%" r="85%"><stop offset="0" stop-color="${s.b}"/><stop offset=".3" stop-color="${tones[k]}"/><stop offset="1" stop-color="#05060a"/></radialGradient>`);
      const ring = k === 5 ? [1, 0].map(front => path(`M${f(-size * 2.1)} 0${back} ${front ? 1 : 0} ${f(size * 2.1)} 0`, line(size * 0.24, 0.95))) : ['', ''];
      out += `<g transform="translate(${f(px)} ${f(py)}) rotate(-24)">${ring[0]}${circle(size, `fill="url(#${id})"`)}${k === 4 ? [-0.5, -0.1, 0.35].map(q => path(`M${f(-size * Math.sqrt(1 - q * q))} ${f(size * q)}Q0 ${f(size * (q + 0.22))} ${f(size * Math.sqrt(1 - q * q))} ${f(size * q)}`, `fill="none" stroke="${s.b}" stroke-opacity=".4" stroke-width="${f(size * 0.13)}"`)).join('') : ''}${ring[1]}</g>`;
      if (k === 2 || k === 4) out += circle(size + 4, line(0.35, 0.9), px, py) + circle(1.1, `fill="${s.b}"`, px + (size + 4) * 0.7, py - (size + 4) * 0.7);
      r += 11 + k * 3.6;
    }
    defs.push(`<radialGradient id="glow"><stop offset="0" stop-color="${s.a}" stop-opacity=".75"/><stop offset="1" stop-color="${s.a}" stop-opacity="0"/></radialGradient><radialGradient id="sun"><stop offset="0" stop-color="#fffbe8"/><stop offset=".55" stop-color="${s.a}"/><stop offset="1" stop-color="${s.c}"/></radialGradient>`);
    out += `<g transform="translate(${f(x)} ${f(y)})">${circle(46, 'fill="url(#glow)"')}${ticks(64, 14.5, 17, 0.6, 1, 2, 21)}${circle(12.5, 'fill="url(#sun)"')}</g>`;
    if (!wide) out += circle(95, line(0.7)) + ticks(120, 91.5, 95, 0.4, 0.9, 10, 95) + circle(91.5, line(0.35));
    return `<defs>${defs.join('')}</defs>${out}`;
  },

  sacred(s, v) {
    if (v % 3 === 1) { // Metatron's cube: thirteen circles, every centre joined to every other
      const pts = [[0, 0], ...[31, 62].flatMap(r => Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * TAU - Math.PI / 2; return [Math.cos(a) * r, Math.sin(a) * r]; }))];
      const tri = (r, o) => `M${at(r, o - Math.PI / 2)}L${at(r, o + Math.PI / 6)}L${at(r, o + (Math.PI * 5) / 6)}Z`;
      let web = ''; pts.forEach((p, i) => pts.slice(i + 1).forEach(q => { web += `M${f(p[0])} ${f(p[1])}L${f(q[0])} ${f(q[1])}`; }));
      return `${circle(94, line(1.1))}${circle(90, line(0.35))}${path(tri(62, 0), `fill="${s.a}" fill-opacity=".42"`)}${path(tri(62, Math.PI), `fill="${s.c}" fill-opacity=".5"`)}${path(tri(31, 0) + tri(31, Math.PI), `fill="${s.b}" fill-opacity=".22" fill-rule="evenodd"`)}
        ${path(web, line(0.45, 0.85))}${path(tri(62, 0) + tri(62, Math.PI), line(1.1))}${pts.map(([x, y], i) => circle(15.5, line(0.9), x, y) + circle(i ? 4.2 : 6, `fill="${i ? (i % 2 ? s.a : s.b) : s.a}"`, x, y) + circle(i ? 6.4 : 9, line(0.4), x, y)).join('')}`;
    }
    if (v % 3 === 2) { // a yantra: nine triangles woven together in two rings of petals
      const R = 52, up = [[-R, 17], [-37, 34], [-22, 9], [-13, 24]], down = [[R, -17], [40, -33], [28, -7], [18, -24], [8, -13]];
      const t = ([tip, base]) => { const w = Math.sqrt(R * R - base * base) * (Math.abs(tip) === R ? 1 : 0.4 + Math.abs(tip) / 90); return `M0 ${tip}L${f(w)} ${base}L${f(-w)} ${base}Z`; };
      const petals = (n, r0, r1, w, fill) => times(n, i => turn((i / n) * 360, path(`M0 ${-r0}C${w} ${-r0 - 2} ${w} ${-(r0 + r1) / 2} 0 ${-r1}C${-w} ${-(r0 + r1) / 2} ${-w} ${-r0 - 2} 0 ${-r0}Z`, `fill="${fill}" stroke="url(#m)" stroke-width=".6"`)));
      return `${circle(95, line(1.1))}${circle(92, line(0.4))}${petals(16, 71, 91, 9.5, s.c)}${circle(71, line(0.9))}${petals(8, 55, 71, 14, s.a)}${circle(55, `fill="${s.ground[1]}" stroke="url(#m)" stroke-width="1"`)}
        ${path([...up, ...down].map(t).join(''), `fill="${s.a}" fill-rule="evenodd"`)}${path(down.slice(2).map(t).join(''), `fill="${s.b}" fill-rule="evenodd" fill-opacity=".85"`)}${path([...up, ...down].map(t).join(''), line(0.7))}${circle(2.2, `fill="${s.b}"`)}`;
    }
    const r = 30, pts = []; // the flower of life, its petals coloured by the way they point
    for (let q = -3; q <= 3; q += 1) for (let k = -3; k <= 3; k += 1) if (Math.abs(q + k) <= 3) pts.push([(q + k / 2) * r, k * r * 0.8660254]);
    const inside = ([x, y]) => Math.hypot(x, y) < 91, tones = [s.a, s.b, s.c];
    let petals = '';
    pts.forEach(p => [0, 1, 2].forEach(k => {
      const a = (k * Math.PI) / 3, q = [p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r];
      if (inside(p) && inside(q)) petals += path(`M${f(p[0])} ${f(p[1])}A${r} ${r} 0 0 1 ${f(q[0])} ${f(q[1])}A${r} ${r} 0 0 1 ${f(p[0])} ${f(p[1])}`, `fill="${tones[k]}" fill-opacity=".9"`);
    }));
    return `${petals}${pts.filter(p => Math.hypot(...p) < 61).map(([x, y]) => circle(r, line(0.75), x, y)).join('')}${pts.filter(inside).map(([x, y]) => circle(1.9, 'fill="url(#m)"', x, y)).join('')}${circle(92, line(1.6))}${circle(95.5, line(0.5))}`;
  },

  yinyang(s, v) {
    const R = 60, h = R / 2, light = `M0 ${-R}A${R} ${R} 0 0 1 0 ${R}A${h} ${h} 0 0 1 0 0A${h} ${h} 0 0 0 0 ${-R}Z`, dark = `M0 ${-R}A${R} ${R} 0 0 0 0 ${R}A${h} ${h} 0 0 1 0 0A${h} ${h} 0 0 0 0 ${-R}Z`;
    const bright = s.metal === INK ? s.a : s.b, deep = s.metal === INK ? s.b : s.ground[1];
    const bars = [7, 3, 5, 1, 0, 4, 2, 6].map((bits, i) => turn(i * 45, [0, 1, 2].map(k => { const y = -(70 + k * 6.6), w = 12.5 + k * 1.4; return bits >> k & 1 ? `<rect x="${-w}" y="${f(y - 3.6)}" width="${w * 2}" height="3.6" rx=".6" fill="url(#m)"/>` : `<rect x="${-w}" y="${f(y - 3.6)}" width="${w - 1.7}" height="3.6" rx=".6" fill="${s.a}"/><rect x="1.7" y="${f(y - 3.6)}" width="${w - 1.7}" height="3.6" rx=".6" fill="${s.a}"/>`; }).join(''))).join('');
    const sun = `<g transform="translate(0 ${-h})">${circle(8.6, `fill="${deep}"`)}${ticks(24, 9.8, 12.5, 0.7, 1, 2, 14.5)}${circle(5, 'fill="url(#m)"')}</g>`;
    const moon = `<g transform="translate(0 ${h})">${circle(9.5, `fill="${bright}"`)}${circle(7.8, `fill="${s.c}"`, 2.6, -1.4)}${circle(13, line(0.5))}</g>`;
    return `${circle(95, line(0.9))}${bars}<defs><clipPath id="y1"><path d="${light}"/></clipPath><clipPath id="y2"><path d="${dark}"/></clipPath><linearGradient id="yl" x2=".6" y2="1"><stop offset="0" stop-color="${bright}"/><stop offset="1" stop-color="${s.a}"/></linearGradient><linearGradient id="yd" x2=".6" y2="1"><stop offset="0" stop-color="${s.c}"/><stop offset=".7" stop-color="${deep}"/></linearGradient></defs>
      ${turn(v * 45, `${path(light, 'fill="url(#yl)"')}${path(dark, 'fill="url(#yd)"')}<g clip-path="url(#y1)">${times(13, k => circle(5 + k * 5, `fill="none" stroke="${deep}" stroke-opacity=".26" stroke-width=".7"`, 0, h))}</g><g clip-path="url(#y2)">${times(13, k => circle(5 + k * 5, line(0.55, 0.62), 0, -h))}</g>${path(`M0 ${-R}A${h} ${h} 0 0 1 0 0A${h} ${h} 0 0 0 0 ${R}`, line(1.2))}${sun}${moon}`)}${circle(R, line(2))}${circle(R + 4, line(0.5))}`;
  },

  moon(s, v) {
    const phase = (r, p, x, y) => { const k = Math.cos(p * TAU), lit = p < 0.5; return `<g transform="translate(${x} ${y})">${circle(r, `fill="${s.ground[1]}" stroke="url(#m)" stroke-width=".45"`)}${path(`M0 ${-r}A${r} ${r} 0 0 ${lit ? 1 : 0} 0 ${r}A${f(Math.abs(k) * r)} ${r} 0 0 ${(k > 0) === lit ? 0 : 1} 0 ${-r}Z`, `fill="${s.metal === INK ? s.a : s.b}"`)}</g>`; };
    const ring = `${circle(74, line(0.4, 0.8))}${times(12, i => { const [x, y] = at(74, (i / 12) * TAU - Math.PI / 2).split(' '); return phase(i % 6 ? 8 : 10, ((i + 0.02) / 12) % 1, x, y); })}${circle(95, line(1))}${ticks(96, 89, 92, 0.45, 0.9, 8, 95)}`;
    if (v % 2) { // an eclipse
      const rnd = seeded(v), rays = times(90, i => { const a = (i / 90) * TAU, l = 40 + rnd() ** 2 * 20; return `M${at(33, a - 0.025)}L${at(l, a)}L${at(33, a + 0.025)}Z`; });
      return `<defs><radialGradient id="co"><stop offset=".55" stop-color="${s.a}" stop-opacity=".95"/><stop offset="1" stop-color="${s.a}" stop-opacity="0"/></radialGradient></defs>${circle(60, 'fill="url(#co)"')}${path(rays, 'fill="url(#m)"')}${circle(34, 'fill="#04050a"')}${circle(34, line(1.1))}${circle(3.4, 'fill="#fff"', 24, -24)}${path('M24 -36L25 -25L36 -24L25 -23L24 -12L23 -23L12 -24L23 -25Z', 'fill="#fff"')}${ring}`;
    }
    const rnd = seeded(v + 7), pits = times(26, () => { const a = rnd() * TAU, q = Math.sqrt(rnd()) * 37, r = 1.2 + rnd() ** 2 * 7, x = Math.cos(a) * q, y = Math.sin(a) * q; return circle(r, 'fill="#1a1420" fill-opacity=".2"', x, y) + path(`M${at(r, 0.3, x, y)}A${f(r)} ${f(r)} 0 0 1 ${at(r, 2.4, x, y)}`, 'fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".6"'); });
    return `<defs><radialGradient id="mo" cx="32%" cy="28%" r="80%"><stop offset="0" stop-color="#fffdf4"/><stop offset=".5" stop-color="${s.metal === INK ? '#e7d9b8' : s.b}"/><stop offset="1" stop-color="${s.c}"/></radialGradient><clipPath id="mc">${circle(43, '')}</clipPath></defs>${circle(43, 'fill="url(#mo)"')}<g clip-path="url(#mc)">${pits}</g>${circle(43, line(1))}${circle(49, line(0.4))}${ticks(72, 50, 53, 0.5, 0.9, 6, 57)}${ring}`;
  },

  lotus(s, v) {
    const layer = (n, r0, r1, w, fill, off) => times(n, i => turn(((i + off) / n) * 360, path(`M0 ${-r0}C${w} ${f(-r0 - (r1 - r0) * 0.3)} ${f(w * 0.9)} ${f(-r0 - (r1 - r0) * 0.72)} 0 ${-r1}C${f(-w * 0.9)} ${f(-r0 - (r1 - r0) * 0.72)} ${-w} ${f(-r0 - (r1 - r0) * 0.3)} 0 ${-r0}Z`, `fill="url(#${fill})" stroke="url(#m)" stroke-width=".7"`) + path(`M0 ${f(-r0 - 3)}V${f(-r1 + 5)}M${f(-w * 0.3)} ${f(-r0 - (r1 - r0) * 0.35)}L0 ${f(-r1 + 7)}L${f(w * 0.3)} ${f(-r0 - (r1 - r0) * 0.35)}`, line(0.35, 0.8))));
    const g = (id, c, d) => `<linearGradient id="${id}" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${d}"/></linearGradient>`, n = [16, 12, 20, 14][v % 4];
    return `<defs>${g('l1', s.c, s.ground[1])}${g('l2', s.a, s.c)}${g('l3', s.b, s.a)}</defs>${circle(96, line(0.8))}${times(n * 2, i => circle(1.3, 'fill="url(#m)"', Math.cos(((i + 0.5) / n / 2) * TAU) * 92.5, Math.sin(((i + 0.5) / n / 2) * TAU) * 92.5))}${layer(n, 30, 89, 250 / n, 'l1', 0.5)}${layer(n, 26, 74, 220 / n, 'l2', 0)}${layer(n, 18, 54, 150 / n, 'l3', 0.5)}${layer(8, 9, 33, 8, 'l2', 0)}${circle(12, `fill="${s.ground[1]}" stroke="url(#m)" stroke-width="1.2"`)}${times(19, i => circle(1.15, 'fill="url(#m)"', Math.cos(i * 2.39996) * 2.2 * Math.sqrt(i), Math.sin(i * 2.39996) * 2.2 * Math.sqrt(i)))}`;
  },

  rings(s, v) {
    const widths = [5, 1.6, 8, 3, 1.2, 6, 2.4, 9, 1.4, 4], tones = [s.a, s.b, s.c, s.a, s.b, 'url(#m)', s.c, s.a, s.b, s.c];
    let r = 13, out = circle(9, 'fill="url(#m)"') + circle(5, `fill="${s.a}"`);
    widths.forEach((w, k) => {
      r += w / 2 + 2.1; const from = (k * 2.4 + v * 1.7) % TAU, long = 3.2 + ((k * 7 + v * 3) % 5) * 0.55;
      out += circle(r, line(0.3, 0.7)) + path(`M${at(r, from)}A${f(r)} ${f(r)} 0 1 1 ${at(r, from + long)}`, `fill="none" stroke="${tones[k]}" stroke-width="${w}" stroke-linecap="round"`) + circle(Math.max(1.4, w * 0.36), `fill="${k % 2 ? s.a : s.b}"`, Math.cos(from + long + 0.34) * r, Math.sin(from + long + 0.34) * r);
      r += w / 2 + 2.1;
    });
    return `${out}${circle(96, line(0.7))}`;
  },

  rays(s, v) {
    const n = [24, 32, 20, 28][v % 4], kite = (r0, r1, w, i, m = n) => { const a = (i / m) * TAU; return `M${at(r0, a)}L${at(r0 + (r1 - r0) * 0.3, a + w)}L${at(r1, a)}L${at(r0 + (r1 - r0) * 0.3, a - w)}Z`; };
    return `${path(times(n, i => `M0 0L${at(88, ((i - 0.25) / n) * TAU)}A88 88 0 0 1 ${at(88, ((i + 0.25) / n) * TAU)}Z`), `fill="${s.c}"`)}${path(times(n, i => `M0 0L${at(70, ((i + 0.25) / n) * TAU)}A70 70 0 0 1 ${at(70, ((i + 0.75) / n) * TAU)}Z`), `fill="${s.a}"`)}
      ${path(times(n, i => kite(20, 86, 1.1 / n, i)), 'fill="url(#m)"')}${path(times(n, i => kite(20, 67, 0.9 / n, i + 0.5)), `fill="${s.b}"`)}${times(n, i => circle(2.2, 'fill="url(#m)"', Math.cos(((i + 0.5) / n) * TAU) * 78, Math.sin(((i + 0.5) / n) * TAU) * 78))}
      ${circle(88, line(1.3))}${times(n * 2, i => { const a = ((i + 0.5) / n / 2) * TAU, r = (Math.PI * 88) / n / 2; return path(`M${at(88, a - Math.PI / n / 2)}A${f(r)} ${f(r)} 0 0 1 ${at(88, a + Math.PI / n / 2)}`, line(0.6)); })}
      ${circle(21, `fill="${s.ground[1]}" stroke="url(#m)" stroke-width="1.4"`)}${circle(16, `fill="${s.a}"`)}${circle(11, `fill="${s.ground[1]}"`)}${circle(6, 'fill="url(#m)"')}`;
  },

  iris(s, v) {
    const n = 30 + (v % 3) * 6, rose = (count, rx, ry, stroke, w) => times(count, i => `<ellipse rx="${rx}" ry="${ry}" transform="rotate(${f((i / count) * 180)})" fill="none" stroke="${stroke}" stroke-width="${w}"/>`);
    return `<defs><radialGradient id="ir"><stop offset=".15" stop-color="${s.a}"/><stop offset=".6" stop-color="${s.c}"/><stop offset="1" stop-color="${s.ground[1]}" stop-opacity="0"/></radialGradient><radialGradient id="ig" gradientUnits="userSpaceOnUse" r="92"><stop offset=".2" stop-color="${s.b}"/><stop offset=".6" stop-color="${s.a}"/><stop offset="1" stop-color="${s.c}"/></radialGradient></defs>
      ${circle(84, 'fill="url(#ir)" opacity=".75"')}${rose(n, 90, 34 + (v % 2) * 14, 'url(#ig)', 0.75)}${rose(n, 58, 24, 'url(#m)', 0.6)}${circle(95, line(1.2))}${circle(92, line(0.35))}${circle(21, 'fill="#030408"')}${circle(23, line(1.8))}${circle(27, line(0.5))}${path('M-13 -9A16 16 0 0 1 -3 -15.6', 'fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-opacity=".85"')}`;
  },

  halftone(s, v) {
    const lx = [-0.45, 0.45, -0.3, 0.5][v % 4], ly = [-0.5, -0.45, 0.5, 0.4][v % 4]; // a ball, lit from one side, in sunflower order
    return `${times(420, i => {
      const r = 4.55 * Math.sqrt(i + 0.5), a = i * 2.399963, x = Math.cos(a) * r, y = Math.sin(a) * r, u = r / 94;
      const lit = Math.max(0, (x / 94) * lx * 1.2 + (y / 94) * ly * 1.2 + Math.sqrt(Math.max(0, 1 - u * u)) * 0.66), size = 0.7 + 3 * lit ** 0.9;
      return circle(size, `fill="${lit > 0.82 ? s.b : lit > 0.5 ? s.a : lit > 0.24 ? 'url(#m)' : s.c}"`, x, y);
    })}${circle(96.5, line(0.8))}`;
  },

  spiral(s, v) {
    const n = [14, 18, 12, 21][v % 4], dir = v % 2 ? -1 : 1, twist = 1.05, edge = (i, lead) => Array.from({ length: 16 }, (_, k) => { const r = 9 * (92 / 9) ** (k / 15); return at(r, dir * ((i + lead) / n * TAU + Math.log(r / 9) * twist)); });
    const tones = [s.a, s.c, s.b, s.c], blade = (i, l0, l1, set) => path(`M${edge(i, l0).join('L')}L${edge(i, l1).reverse().join('L')}Z`, set);
    return `<defs><radialGradient id="sh" gradientUnits="userSpaceOnUse" r="92"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset=".5" stop-color="#000" stop-opacity="0"/></radialGradient></defs>${times(n, i => blade(i, 0, 1, `fill="${tones[i % (n % 4 === 0 ? 4 : 2)]}"`) + blade(i, 0.62, 1, 'fill="#000" fill-opacity=".28"') + path(`M${edge(i, 0).join('L')}`, line(1.1)) + path(edge(i, 0.31).filter((_, k) => k > 4 && k % 2).map(p => `M${p}h.01`).join(''), `fill="none" stroke="url(#m)" stroke-width="1.7" stroke-linecap="round"`))}${circle(92, 'fill="url(#sh)"')}${circle(9.5, 'fill="url(#m)"')}${circle(5.5, `fill="${s.ground[1]}"`)}${circle(92, line(1.8))}${circle(96, line(0.5))}`;
  },
};

export function artSvg(id, s, { v = 0, ground = true, wide = 1, px = 512 } = {}) {
  const wx = Math.max(1, wide), wy = Math.max(1, 1 / wide), reach = Math.hypot(wx, wy) * 100, large = Math.max(wx, wy) > 1.15;
  let body;
  if (large && id === 'solar') body = wy > wx ? turn(90, DRAW.solar(s, v, reach)) : DRAW.solar(s, v, reach);
  else {
    body = DRAW[id](s, v, reach);
    if (large) { // one large plate: the drawing in the middle, its rings running on to the edges, small ones in the corners
      const x = wx * 100 - 33, y = wy * 100 - 33, small = Math.max(wx, wy) > 1.5;
      const rings = times(Math.floor((reach - 100) / 7), k => circle(103 + k * 7, line(k % 4 === 3 ? 1.3 : 0.45, 0.75)));
      const corner = (cx, cy) => `<g transform="translate(${f(cx)} ${f(cy)}) scale(.3)">${circle(100, `fill="${s.ground[1]}" stroke="url(#m)" stroke-width="3"`)}<use href="#plate"/></g>`;
      body = `${rings}<g id="plate">${body}</g>${small ? corner(-x, -y) + corner(x, -y) + corner(-x, y) + corner(x, y) : ''}`;
    }
  }
  const box = `${f(-100 * wx)} ${f(-100 * wy)} ${f(200 * wx)} ${f(200 * wy)}`, [hi, mid, lo] = s.metal;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" width="${Math.round(px * wx)}" height="${Math.round(px * wy)}"><defs><linearGradient id="m" gradientUnits="userSpaceOnUse" x1="-80" y1="-90" x2="80" y2="90"><stop offset="0" stop-color="${hi}"/><stop offset=".3" stop-color="${mid}"/><stop offset=".48" stop-color="${hi}"/><stop offset=".66" stop-color="${lo}"/><stop offset=".84" stop-color="${mid}"/><stop offset="1" stop-color="${hi}"/></linearGradient><radialGradient id="g" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="${f(reach)}"><stop offset="0" stop-color="${s.ground[0]}"/><stop offset="1" stop-color="${s.ground[1]}"/></radialGradient></defs>${ground ? `<rect x="${f(-100 * wx)}" y="${f(-100 * wy)}" width="${f(200 * wx)}" height="${f(200 * wy)}" fill="url(#g)"/>` : ''}${body}</svg>`;
}

/** The same picture as an address an <img> or a stylesheet can load. */
export const artUrl = (id, scheme, opts) => `data:image/svg+xml,${encodeURIComponent(artSvg(id, scheme, opts)).replace(/'/g, '%27').replace(/\(/g, '%28').replace(/\)/g, '%29')}`;
