// ANON's first look: the world as black liquid. Particles drift through a slowly turning flow field,
// only over land, leaving smoky trails; thin lines link hub cities and their points twinkle.
// This runs on the clock. With motion off it settles once and holds still.
import { landAt, readMask } from './mask.js';

const FADE = 0.05, SPEED = 2.2, PHILLY = [-75.16, 39.95]; // trail fade per frame; degrees per second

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
    // Its own size, not its size on screen: the map may be zoomed in with a transform.
    const box = { width: trails.clientWidth, height: trails.clientHeight };
    ratio = Math.min(2, window.devicePixelRatio || 1);
    size = { width: Math.max(1, Math.round(box.width)), height: Math.max(1, Math.round(box.height)) };
    for (const c of [trails, lines]) { c.width = Math.round(size.width * ratio); c.height = Math.round(size.height * ratio); }
    fit = fitWorld(world.mask.bounds, size);
    const [ctx] = contexts();
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, size.width, size.height);
    return fit;
  }

  // What the streaks look like: broken rings of light that spread out from Philadelphia over all the land (their
  // colour, thickness and speed can be changed), and North America taken over in orange once the triangle has
  // become a rectangle (`orange.amount` 0 to 1 spreads it from the tip of Mexico to the far north).
  const paint = { rings: { on: true, color: '#3DEBC4', width: 1, speed: 1 }, orange: { color: '#FF6A1A', amount: 0, south: 0 } };
  const rgb = hex => `${parseInt(hex.slice(1, 3), 16)} ${parseInt(hex.slice(3, 5), 16)} ${parseInt(hex.slice(5, 7), 16)}`;
  // Streak ends per kind: 0 faint, 1 bright, 2 faint orange, 3 bright orange, 4 ring light.
  const kinds = Array.from({ length: 5 }, () => []);
  const kindOf = (i, lon, lat) => {
    const bright = i % 3 === 1 ? 1 : 0, { rings, orange } = paint;
    if (orange.amount > 0 && lon < -50 && lat > 14 && Math.hypot((lon + 92) * 0.7, lat - 15) < orange.amount * 80) return 2 + bright;
    // Then South America, spreading down from Panama.
    if (orange.south > 0 && lon < -30 && lon > -95 && lat <= 14 && Math.hypot((lon + 79) * 0.8, lat - 9) < orange.south * 72) return 2 + bright;
    if (rings.on) {
      const far = Math.hypot((lon - PHILLY[0]) * 0.76, lat - PHILLY[1]);
      if (far < 260) {
        const wave = Math.sin(far * 0.16 - t * 1.5 * rings.speed), gap = Math.sin(Math.atan2(lat - PHILLY[1], lon - PHILLY[0]) * 9 + far * 0.05);
        if (wave > 1 - 0.06 * rings.width && gap > -0.35) return 4;
      }
    }
    return bright;
  };

  // Move every particle one step, and draw its streak.
  function flowStep(ctx, seconds) {
    t += seconds;
    const step = SPEED * seconds;
    for (const k of kinds) k.length = 0;
    for (let i = 0; i < count; i++) {
      // Every third particle is brighter: the wisps in the smoke.
      let lon = particles[i * 3], lat = particles[i * 3 + 1];
      const angle = flow(lon, lat, t);
      const nlon = lon + Math.cos(angle) * step / Math.max(0.35, Math.cos(lat * Math.PI / 180));
      const nlat = lat + Math.sin(angle) * step;
      particles[i * 3 + 2] -= seconds;
      const col = Math.floor((nlon - mask.west) / mask.cell), row = Math.floor((mask.north - nlat) / mask.cell);
      if (particles[i * 3 + 2] <= 0 || !landAt(mask, col, row)) { spawn(i); continue; }
      const [ax, ay] = fit.project(lon, lat), [bx, by] = fit.project(nlon, nlat);
      kinds[kindOf(i, nlon, nlat)].push(ax, ay, bx, by);
      particles[i * 3] = nlon; particles[i * 3 + 1] = nlat;
    }
    const white = '185 205 235', orange = rgb(paint.orange.color), ring = rgb(paint.rings.color);
    [[white, 0.22, 0.8], [white, 0.55, 0.8], [orange, 0.6, 1.1], [orange, 0.95, 1.1], [ring, 0.85, 0.8 + paint.rings.width * 0.5]].forEach(([colour, alpha, width], k) => {
      const ends = kinds[k];
      if (!ends.length) return;
      ctx.strokeStyle = `rgb(${colour} / ${alpha})`; ctx.lineWidth = width;
      ctx.beginPath();
      for (let n = 0; n < ends.length; n += 4) { ctx.moveTo(ends[n], ends[n + 1]); ctx.lineTo(ends[n + 2], ends[n + 3]); }
      ctx.stroke();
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

  return { resize, frame, settle, redrawLines, paint, get fit() { return fit; } };
}
