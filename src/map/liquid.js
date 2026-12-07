// ANON's first look: the world as black liquid. Particles drift through a slowly turning flow field,
// only over land, leaving smoky trails; thin lines link hub cities and their points twinkle.
// This runs on the clock. With motion off it settles once and holds still.
import { landAt, readMask } from './mask.js';

const FADE = 0.05, SPEED = 2.2; // trail fade per frame; degrees per second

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

// A smooth field of directions that turns over time: sums of sines, cheap and steady.
const flow = (lon, lat, t) =>
  Math.sin(lon * 0.045 + t * 0.07) * 1.7 + Math.cos(lat * 0.06 - t * 0.05) * 1.4 +
  Math.sin((lon + lat) * 0.021 + t * 0.03) * 2.1;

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
 * Draw on `trails` (smoky particles, never cleared) and `lines` (hub network, cleared each frame).
 * Returns resize(), frame(seconds, now), settle() and the current fit for anything drawn on top.
 */
export function createLiquid(trails, lines, world, { count = 9000 } = {}) {
  const mask = readMask(world.mask);
  const land = [];
  for (let row = 0; row < mask.height; row++) for (let col = 0; col < mask.width; col++) if (landAt(mask, col, row)) land.push(col, row);
  const links = hubLinks(world.hubs);
  const particles = new Float32Array(count * 3); // lon, lat, life left
  let seed = 1;
  const random = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const spawn = i => {
    const cell = Math.floor(random() * (land.length / 2)) * 2;
    particles[i * 3] = mask.west + (land[cell] + random()) * mask.cell;
    particles[i * 3 + 1] = mask.north - (land[cell + 1] + random()) * mask.cell;
    particles[i * 3 + 2] = 2 + random() * 6;
  };
  for (let i = 0; i < count; i++) spawn(i);

  let fit = null, size = { width: 1, height: 1 }, ratio = 1, t = 0;
  const contexts = () => [trails, lines].map(c => {
    const ctx = c.getContext('2d');
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    return ctx;
  });

  function resize() {
    const box = trails.getBoundingClientRect();
    ratio = Math.min(2, window.devicePixelRatio || 1);
    size = { width: Math.max(1, Math.round(box.width)), height: Math.max(1, Math.round(box.height)) };
    for (const c of [trails, lines]) { c.width = Math.round(size.width * ratio); c.height = Math.round(size.height * ratio); }
    fit = fitWorld(world.mask.bounds, size);
    const [ctx] = contexts();
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, size.width, size.height);
    return fit;
  }

  // Move every particle one step, and draw its streak.
  function flowStep(ctx, seconds) {
    t += seconds;
    const step = SPEED * seconds;
    for (const [alpha, start] of [[0.22, 0], [0.55, 1]]) {
      // Every third particle is brighter: the wisps in the smoke.
      ctx.strokeStyle = `rgb(185 205 235 / ${alpha})`;
      ctx.beginPath();
      for (let i = start; i < count; i += start ? 3 : 1) {
        if (!start && i % 3 === 1) continue;
        let lon = particles[i * 3], lat = particles[i * 3 + 1];
        const angle = flow(lon, lat, t);
        const nlon = lon + Math.cos(angle) * step / Math.max(0.35, Math.cos(lat * Math.PI / 180));
        const nlat = lat + Math.sin(angle) * step;
        particles[i * 3 + 2] -= seconds;
        const col = Math.floor((nlon - mask.west) / mask.cell), row = Math.floor((mask.north - nlat) / mask.cell);
        if (particles[i * 3 + 2] <= 0 || !landAt(mask, col, row)) { spawn(i); continue; }
        const [ax, ay] = fit.project(lon, lat), [bx, by] = fit.project(nlon, nlat);
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        particles[i * 3] = nlon; particles[i * 3 + 1] = nlat;
      }
      ctx.stroke();
    }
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
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = `rgb(0 0 0 / ${FADE})`;
    ctx.fillRect(0, 0, size.width, size.height);
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineWidth = 0.8;
    flowStep(ctx, Math.min(seconds, 0.05));
    drawLines(top, now);
  }

  /** Run long enough for the trails to fill in, then hold still: the version for motion off. */
  function settle() {
    for (let i = 0; i < 90; i++) frame(1 / 30, 0);
  }

  /** Redraw only the hub lines, clearing whatever was drawn over them. */
  const redrawLines = now => fit && drawLines(contexts()[1], now);

  return { resize, frame, settle, redrawLines, get fit() { return fit; } };
}
