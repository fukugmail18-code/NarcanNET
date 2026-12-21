// Kept aside: the dotted world with the turning light and teal ripples. The map now uses the black liquid (liquid.js) again, as on the live site.
// ANON's first look: the world in dots, lit like the planets. A light goes round the land as if it were a turning
// ball, and rings of teal ripple out from Philadelphia; thin lines link hub cities and their points twinkle.
// This runs on the clock. With motion off it is drawn once and holds still.
import { landAt, readMask } from './mask.js';

const PHILLY = [-75.16, 39.95], GRID = 2; // the ripples' middle; land cells between dots

const FOCUS = -40; // on a tall frame, the crop centres on the Atlantic: the Americas, Europe and Africa

/**
 * The world in equirectangular projection for a frame of { width, height }: whole on a wide frame;
 * on a tall one (a phone) it fills most of the height and is cropped either side, centred on the Atlantic.
 */
export function fitWorld(bounds, { width, height }) {
  const [[west, south], [east, north]] = bounds;
  const tall = height > width * 0.6;
  const s = tall ? (height * 0.78) / (north - south) : Math.min(width / (east - west), height / (north - south));
  const x0 = tall ? Math.min(0, Math.max(width - (east - west) * s, width / 2 - (FOCUS - west) * s)) : (width - (east - west) * s) / 2;
  const y0 = (height - (north - south) * s) / 2;
  return {
    project: (lon, lat) => [x0 + (lon - west) * s, y0 + (north - lat) * s],
    rect: [x0, y0, x0 + (east - west) * s, y0 + (north - south) * s],
    scale: s,
  };
}

/** Links between hubs: each to its two nearest within 28 degrees. */
function hubLinks(hubs) {
  const links = [], seen = new Set();
  hubs.forEach((a, i) => {
    hubs.map((b, j) => [j, Math.hypot((a[0] - b[0]) * Math.cos(a[1] * Math.PI / 180), a[1] - b[1])])
      .filter(([j, d]) => j !== i && d < 28).sort((p, q) => p[1] - q[1]).slice(0, 2)
      .forEach(([j]) => { const key = i < j ? `${i}-${j}` : `${j}-${i}`; if (!seen.has(key)) { seen.add(key); links.push([i, j]); } });
  });
  return links;
}

/**
 * Draw on `ground` (the land's dots) and `lines` (the hub network), both cleared each frame.
 * Returns resize(), frame(seconds, now), settle() and the current fit for anything drawn on top.
 */
export function createLiquid(ground, lines, world) {
  const mask = readMask(world.mask), land = [];
  for (let row = 0; row < mask.height; row += GRID) for (let col = 0; col < mask.width; col += GRID) if (landAt(mask, col, row)) {
    const lon = mask.west + (col + 0.5) * mask.cell, lat = mask.north - (row + 0.5) * mask.cell;
    const coast = [[GRID, 0], [-GRID, 0], [0, GRID], [0, -GRID]].some(([x, y]) => !landAt(mask, col + x, row + y));
    land.push({ lon, lat, coast, l: lon * Math.PI / 180, c: Math.cos(lat * Math.PI / 180), far: Math.hypot((lon - PHILLY[0]) * 0.76, lat - PHILLY[1]) });
  }
  const links = hubLinks(world.hubs);
  let fit = null, size = { width: 1, height: 1 }, ratio = 1;
  const contexts = () => [ground, lines].map(c => {
    const ctx = c.getContext('2d');
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    return ctx;
  });

  function resize() {
    const box = ground.getBoundingClientRect();
    ratio = Math.min(2, window.devicePixelRatio || 1);
    size = { width: Math.max(1, Math.round(box.width)), height: Math.max(1, Math.round(box.height)) };
    for (const c of [ground, lines]) { c.width = Math.round(size.width * ratio); c.height = Math.round(size.height * ratio); }
    fit = fitWorld(world.mask.bounds, size);
    for (const d of land) [d.x, d.y] = fit.project(d.lon, d.lat);
    return fit;
  }

  // Dots of one shade are drawn together, so a frame is a few fills rather than thousands.
  const SHADES = 8, still = Array.from({ length: SHADES }, () => []), rippled = Array.from({ length: SHADES }, () => []);
  function drawLand(ctx, now) {
    ctx.clearRect(0, 0, size.width, size.height);
    const cell = fit.scale * mask.cell * GRID, sun = now * 0.22 - 1.3;
    for (const set of [...still, ...rippled]) set.length = 0;
    for (const d of land) {
      if (d.x < -4 || d.x > size.width + 4) continue;
      const lit = Math.max(0, d.c * Math.cos(d.l - sun)) ** 1.6, ring = Math.max(0, Math.sin(d.far * 0.16 - now * 1.5)) ** 10 * Math.max(0, 1 - d.far / 150);
      const shade = Math.min(1, 0.36 + 0.5 * lit + (d.coast ? 0.16 : 0)), set = ring > 0.12 ? rippled : still;
      set[Math.min(SHADES - 1, Math.floor((ring > 0.12 ? Math.max(shade, 0.35 + ring * 0.65) : shade) * SHADES))].push(d);
    }
    for (const [sets, colour, grow] of [[still, '176 190 214', 0], [rippled, '61 235 196', 0.14]]) sets.forEach((set, i) => {
      const part = (i + 1) / SHADES, w = Math.max(1, cell * (0.3 + 0.28 * part + grow));
      ctx.fillStyle = `rgb(${colour} / ${(0.12 + 0.8 * part).toFixed(2)})`;
      ctx.beginPath();
      for (const d of set) { ctx.moveTo(d.x + w / 2, d.y); ctx.arc(d.x, d.y, w / 2, 0, 7); }
      ctx.fill();
    });
  }

  function drawLines(ctx, now) {
    ctx.clearRect(0, 0, size.width, size.height);
    const points = world.hubs.map(([lon, lat]) => fit.project(lon, lat));
    ctx.lineWidth = 0.7;
    links.forEach(([a, b], i) => {
      const glow = 0.1 + 0.32 * (0.5 + 0.5 * Math.sin(now * 0.7 + i * 2.3));
      ctx.strokeStyle = `rgb(235 242 255 / ${glow.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(...points[a]);
      ctx.lineTo(...points[b]);
      ctx.stroke();
    });
    points.forEach(([x, y], i) => {
      const twinkle = 0.25 + 0.75 * Math.max(0, Math.sin(now * 1.3 + i * 4.1));
      ctx.fillStyle = `rgb(245 248 255 / ${twinkle.toFixed(3)})`;
      ctx.fillRect(x - 0.9, y - 0.9, 1.8, 1.8);
    });
  }

  function frame(seconds, now) {
    if (!fit) return;
    const [ctx, top] = contexts();
    drawLand(ctx, now);
    drawLines(top, now);
  }

  /** Draw it once and hold still: the version for motion off. */
  const settle = () => frame(0, 4);

  /** Redraw only the hub lines, clearing whatever was drawn over them. */
  const redrawLines = now => fit && drawLines(contexts()[1], now);

  return { resize, frame, settle, redrawLines, get fit() { return fit; } };
}
