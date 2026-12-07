// Drawing the maps on 2D canvases. Positions are precomputed for the map at k = 1 ("base"),
// and a view t = { k, x, y } puts a base point p at p * k + (x, y).

const ORANGE = '255 79 0';

/** Match the canvas to its CSS size, at up to twice the pixels. Returns the context and the size in CSS pixels. */
export function sizeCanvas(canvas) {
  const box = canvas.getBoundingClientRect(), ratio = Math.min(2, window.devicePixelRatio || 1);
  const width = Math.max(1, Math.round(box.width)), height = Math.max(1, Math.round(box.height));
  if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { ctx, width, height };
}

/** Base positions of flat lon,lat pairs. */
export function basePoints(flat, project) {
  const out = new Float32Array(flat.length);
  for (let i = 0; i < flat.length; i += 2) {
    const [x, y] = project(flat[i], flat[i + 1]);
    out[i] = x; out[i + 1] = y;
  }
  return out;
}

/** Base positions of each line of [lon, lat] points. */
export const baseLines = (lines, project) => lines.map(line => basePoints(line.flat(), project));

/** 1 for each land dot on the coast: one of its four neighbours on the grid is sea. */
export function coastalDots(dots, step = 0.6) {
  const key = (x, y) => `${Math.round(x * 10)},${Math.round(y * 10)}`;
  const land = new Set();
  for (let i = 0; i < dots.length; i += 2) land.add(key(dots[i], dots[i + 1]));
  const flags = new Uint8Array(dots.length / 2);
  for (let i = 0; i < dots.length; i += 2) {
    const x = dots[i], y = dots[i + 1];
    flags[i / 2] = [[step, 0], [-step, 0], [0, step], [0, -step]].some(([dx, dy]) => !land.has(key(x + dx, y + dy))) ? 1 : 0;
  }
  return flags;
}

/** Land as dots: inland ones in `inland`, coastal ones in `coast`. */
export function drawDots(ctx, base, coastal, t, frame, { radius, inland, coast }) {
  for (const [wanted, colour] of [[0, inland], [1, coast]]) {
    ctx.fillStyle = colour;
    ctx.beginPath();
    for (let i = 0, d = 0; i < base.length; i += 2, d++) {
      if (coastal[d] !== wanted) continue;
      const x = base[i] * t.k + t.x, y = base[i + 1] * t.k + t.y;
      if (x < -radius || y < -radius || x > frame.width + radius || y > frame.height + radius) continue;
      ctx.moveTo(x + radius, y);
      ctx.arc(x, y, radius, 0, Math.PI * 2);
    }
    ctx.fill();
  }
}

/** Polylines such as coasts and state lines. */
export function drawLines(ctx, lines, t, { colour, width }) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  for (const line of lines) {
    for (let i = 0; i < line.length; i += 2) {
      const x = line[i] * t.k + t.x, y = line[i + 1] * t.k + t.y;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
  }
  ctx.stroke();
}

// A gentle arc from a to b, drawn the first `part` of the way.
function arc(ctx, [ax, ay], [bx, by], part) {
  const mx = (ax + bx) / 2 - (by - ay) * 0.12, my = (ay + by) / 2 + (bx - ax) * 0.12;
  ctx.moveTo(ax, ay);
  if (part >= 1) { ctx.quadraticCurveTo(mx, my, bx, by); return; }
  const steps = Math.max(2, Math.ceil(24 * part));
  for (let s = 1; s <= steps; s++) {
    const u = (s / steps) * part, v = 1 - u;
    ctx.lineTo(v * v * ax + 2 * v * u * mx + u * u * bx, v * v * ay + 2 * v * u * my + u * u * by);
  }
}

/** The left map's network: thin white links that shimmer with the clock. */
export function drawShimmer(ctx, links, t, seconds) {
  ctx.lineWidth = 0.8;
  links.forEach(([a, b], i) => {
    const glow = 0.12 + 0.3 * (0.5 + 0.5 * Math.sin(seconds * 0.9 + i * 1.7));
    ctx.strokeStyle = `rgb(235 242 255 / ${glow.toFixed(3)})`;
    ctx.beginPath();
    arc(ctx, [a[0] * t.k + t.x, a[1] * t.k + t.y], [b[0] * t.k + t.x, b[1] * t.k + t.y], 1);
    ctx.stroke();
  });
}

/** City points for the left map. */
export function drawPoints(ctx, points, t, radius, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  for (const [x, y] of points) {
    ctx.moveTo(x * t.k + t.x + radius, y * t.k + t.y);
    ctx.arc(x * t.k + t.x, y * t.k + t.y, radius, 0, Math.PI * 2);
  }
  ctx.fill();
}

/** The planned network: orange links and nodes that glow, and a white-hot Philadelphia. */
export function drawSpread(ctx, { nodes, links }, at, t) {
  const screen = name => { const [x, y] = at[name]; return [x * t.k + t.x, y * t.k + t.y]; };
  const grow = Math.min(2.2, 1 + Math.log2(t.k) * 0.25);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineCap = 'round';
  for (const [width, alpha] of [[6 * grow, 0.12], [1.6 * grow, 0.9]]) {
    ctx.lineWidth = width;
    ctx.strokeStyle = `rgb(${ORANGE} / ${alpha})`;
    ctx.beginPath();
    for (const link of links) if (link.drawn > 0) arc(ctx, screen(link.from), screen(link.to), link.drawn);
    ctx.stroke();
  }
  for (const node of nodes) {
    if (node.on <= 0) continue;
    const [x, y] = screen(node.name), philly = node.name === 'Philadelphia';
    const r = (philly ? 7 : 4) * grow * node.on;
    const halo = ctx.createRadialGradient(x, y, 0, x, y, r * 4);
    halo.addColorStop(0, `rgb(${ORANGE} / ${0.55 * node.on})`);
    halo.addColorStop(1, `rgb(${ORANGE} / 0)`);
    ctx.fillStyle = halo;
    ctx.fillRect(x - r * 4, y - r * 4, r * 8, r * 8);
    ctx.fillStyle = `rgb(${ORANGE} / ${node.on})`;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    if (philly) {
      ctx.fillStyle = `rgb(255 244 224 / ${node.on})`;
      ctx.beginPath(); ctx.arc(x, y, r * 0.5, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
}

/** Place names, with a dark edge so they read over the dots. */
export function drawLabels(ctx, labels) {
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  for (const label of labels) {
    const philly = label.name === 'Philadelphia';
    ctx.font = `${philly || label.rank <= 2 ? 700 : 400} ${label.size}px 'Atkinson Hyperlegible', sans-serif`;
    ctx.textAlign = label.align;
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgb(10 10 10 / 0.85)';
    ctx.strokeText(label.name, label.tx, label.ty);
    ctx.fillStyle = philly ? '#FFF4E0' : label.rank >= 20 ? 'rgb(200 220 255 / 0.75)' : 'rgb(225 235 255 / 0.92)';
    ctx.fillText(label.name, label.tx, label.ty);
  }
}
