/**
 * A drawn city map for the alert view, and the street route from a NURSE to the member.
 * Drawn once to a canvas; the portal tiles each show one slice of it, so when they lock together the map is whole.
 * Places, people and routes are simulated.
 */

export const MAP_W = 1200, MAP_H = 900;
const BLOCK = 75; // street spacing in map pixels

/** Map pixels to a pretend lat/lng near Philadelphia, so incident.js can measure miles. */
export const toLatLng = ([x, y]) => ({ lat: 39.99 - y * 0.00006, lng: -75.2 + x * 0.00008 });

function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

export function drawCity(canvas, { seed = 7 } = {}) {
  canvas.width = MAP_W; canvas.height = MAP_H;
  const g = canvas.getContext('2d');
  const r = rng(seed);
  g.fillStyle = '#0d0f0c'; g.fillRect(0, 0, MAP_W, MAP_H);

  // Blocks
  for (let x = 0; x < MAP_W; x += BLOCK) {
    for (let y = 0; y < MAP_H; y += BLOCK) {
      const park = r() < 0.07, lot = r() < 0.12;
      g.fillStyle = park ? '#1d3a1a' : lot ? '#22221c' : `hsl(${20 + r() * 20} 12% ${12 + r() * 6}%)`;
      g.fillRect(x + 7, y + 7, BLOCK - 14, BLOCK - 14);
      if (!park && !lot) {
        g.fillStyle = 'rgba(0,0,0,.35)';
        for (let i = 0; i < 4; i += 1) g.fillRect(x + 10 + i * 15, y + 10, 12, BLOCK - 20);
      }
    }
  }
  // Streets
  g.strokeStyle = '#33352c'; g.lineWidth = 6;
  for (let x = 0; x <= MAP_W; x += BLOCK) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, MAP_H); g.stroke(); }
  for (let y = 0; y <= MAP_H; y += BLOCK) { g.beginPath(); g.moveTo(0, y); g.lineTo(MAP_W, y); g.stroke(); }
  // Avenues
  g.strokeStyle = '#4a4636'; g.lineWidth = 12;
  [BLOCK * 4, BLOCK * 11].forEach(x => { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, MAP_H); g.stroke(); });
  [BLOCK * 6].forEach(y => { g.beginPath(); g.moveTo(0, y); g.lineTo(MAP_W, y); g.stroke(); });
  // River
  g.strokeStyle = '#123247'; g.lineWidth = 46; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-20, 80); g.bezierCurveTo(300, 160, 160, 520, 420, 640); g.bezierCurveTo(640, 760, 900, 700, 1240, 880); g.stroke();
  g.strokeStyle = 'rgba(120,200,255,.12)'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(-20, 80); g.bezierCurveTo(300, 160, 160, 520, 420, 640); g.bezierCurveTo(640, 760, 900, 700, 1240, 880); g.stroke();
  // Labels
  g.font = '600 15px "Bricolage Grotesque Variable", system-ui'; g.fillStyle = 'rgba(255,255,255,.45)';
  [['KENSINGTON AVE', BLOCK * 4 + 10, 40, true], ['ALLEGHENY AVE', 20, BLOCK * 6 - 10], ['FRONT ST', BLOCK * 11 + 10, 60, true], ['DELAWARE RIVER', 470, 700]]
    .forEach(([t, x, y, v]) => { g.save(); g.translate(x, y); if (v) g.rotate(Math.PI / 2); g.fillText(t, 0, 0); g.restore(); });
  return canvas;
}

/** Snap a point to the nearest street corner. */
export const corner = ([x, y]) => [Math.round(x / BLOCK) * BLOCK, Math.round(y / BLOCK) * BLOCK];

/** An L-shaped-then-stepped street route between two points, as a list of corners. */
export function route(from, to) {
  const a = corner(from), b = corner(to);
  const pts = [from, a];
  let [x, y] = a;
  // Walk in blocks, alternating, so it reads like real turn-by-turn.
  while (x !== b[0] || y !== b[1]) {
    const dx = Math.sign(b[0] - x), dy = Math.sign(b[1] - y);
    const goX = dx && (!dy || Math.abs(b[0] - x) >= Math.abs(b[1] - y));
    const run = goX ? Math.min(Math.abs(b[0] - x), BLOCK * 3) : Math.min(Math.abs(b[1] - y), BLOCK * 3);
    if (goX) x += dx * run; else y += dy * run;
    pts.push([x, y]);
  }
  pts.push(to);
  return pts;
}

const dist = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
export const length = pts => pts.slice(1).reduce((s, p, i) => s + dist(pts[i], p), 0);

/** Point a fraction t (0..1) of the way along a route. */
export function along(pts, t) {
  let left = length(pts) * Math.max(0, Math.min(1, t));
  for (let i = 1; i < pts.length; i += 1) {
    const d = dist(pts[i - 1], pts[i]);
    if (left <= d) { const k = d ? left / d : 0; return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k]; }
    left -= d;
  }
  return pts.at(-1);
}

/** Turn-by-turn steps from a route. */
export function directions(pts) {
  const steps = [];
  const names = ['E Clearfield St', 'Kensington Ave', 'E Allegheny Ave', 'Front St', 'Jasper St', 'E Somerset St', 'Emerald St'];
  let heading = null;
  for (let i = 1; i < pts.length; i += 1) {
    const [dx, dy] = [pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]];
    if (Math.hypot(dx, dy) < BLOCK * 0.6) continue; // the walk to the first corner is not a step
    const h = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'east' : 'west') : (dy > 0 ? 'south' : 'north');
    const blocks = Math.max(1, Math.round(Math.hypot(dx, dy) / BLOCK));
    if (h === heading) { steps.at(-1).blocks += blocks; continue; }
    const turn = heading == null ? `Head ${h}` : turnWord(heading, h);
    steps.push({ text: `${turn} on ${names[steps.length % names.length]}`, blocks });
    heading = h;
  }
  steps.push({ text: 'Arrive: member is inside, ground floor', blocks: 0 });
  return steps.map(s => ({ ...s, text: s.blocks ? `${s.text} · ${s.blocks} block${s.blocks > 1 ? 's' : ''}` : s.text }));
}

function turnWord(from, to) {
  const order = ['north', 'east', 'south', 'west'];
  const d = (order.indexOf(to) - order.indexOf(from) + 4) % 4;
  return d === 1 ? 'Turn right' : d === 3 ? 'Turn left' : 'Continue';
}
