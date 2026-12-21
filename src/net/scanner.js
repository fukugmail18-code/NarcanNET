/**
 * The fingerprint scanner. One press (or Enter) reads the print: a line of light sweeps over the ridges, marks the
 * points a real reader compares, and the crystal light runs round the pad (beam.js).
 *
 * It is a drawing, for drills: it reads nothing from the person or the device and stores nothing.
 */
import { beam } from './beam.js';

const W = 336, H = 416, SCAN_MS = 1500, BLUE = [137, 207, 240];
const smooth = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const hash = (x, y) => { const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return v - Math.floor(v); };
function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), u = smooth(0, 1, x - i), v = smooth(0, 1, y - j);
  return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v;
}

/** A loop print: ridges climb one side, turn over the core, and come down the other, over flat ridges at the base. */
function drawPrint(color) {
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'); if (!g) return c;
  const img = g.createImageData(W, H), d = img.data;
  for (let y = 0; y < H; y += 1) for (let x = 0; x < W; x += 1) {
    const px = (x / W) * 2 - 1, py = ((y / H) * 2 - 1) * (H / W);
    const body = Math.hypot(px / 0.94, (py + 0.02) / (py < 0 ? 1.16 : 1.2)); if (body > 1) continue;
    const wx = px + (noise(px * 2.6 + 4, py * 2.6) - 0.5) * 0.16, wy = py + (noise(px * 2.6, py * 2.6 + 9) - 0.5) * 0.16;
    const cx = wx - 0.06 - Math.max(0, wy + 0.08) * 0.24, cy = wy + 0.12;
    const loop = cy < 0 ? Math.hypot(cx, cy * 0.86) : Math.hypot(cx, cy * 0.16);
    const base = 1.42 - wy * 1.02 - cx * cx * 0.42, low = smooth(0.34, 0.74, wy + Math.abs(cx) * 0.36); // the flat ridges below
    const phase = (loop * (1 - low) + base * low) * 15.5, ridge = Math.abs(((phase % 1) + 1) % 1 - 0.5) * 2;
    const press = 0.52 + 0.34 * noise(px * 5, py * 5) - Math.max(0, body - 0.82) * 1.3; // skin presses unevenly
    const pore = noise(px * 46, py * 46) > 0.8 ? 0.35 : 1;
    const a = smooth(1 - press - 0.12, 1 - press + 0.12, ridge) * pore * smooth(1, 0.9, body);
    const i = (y * W + x) * 4; d[i] = color[0]; d[i + 1] = color[1]; d[i + 2] = color[2]; d[i + 3] = a * 255;
  }
  g.putImageData(img, 0, 0); return c;
}
const POINTS = [[0.5, 0.37], [0.34, 0.27], [0.67, 0.25], [0.26, 0.5], [0.74, 0.47], [0.45, 0.57], [0.61, 0.63], [0.36, 0.73], [0.66, 0.79]];

/** Build a scanner inside `button`. Returns { scan(), done } ; scan() resolves true when the print has been read. */
export function createScanner(button, { label = 'Touch to scan', hint = 'or press Enter' } = {}) {
  button.className = 'scan';
  button.innerHTML = `<canvas width="${W}" height="${H}" aria-hidden="true"></canvas><span>${label}</span><small>${hint}</small>`;
  const canvas = button.querySelector('canvas'), g = canvas.getContext('2d'), [, title, note] = button.children;
  const dim = drawPrint([86, 124, 148]), lit = drawPrint([196, 236, 255]);
  let busy = false, done = false;

  function draw(k, glow = 0) {
    if (!g) return;
    const y = k * H; g.clearRect(0, 0, W, H);
    g.globalAlpha = 0.75; g.drawImage(dim, 0, 0); g.globalAlpha = 1;
    if (k > 0) {
      g.save(); g.beginPath(); g.rect(0, 0, W, y); g.clip();
      g.shadowColor = `rgba(${BLUE},.9)`; g.shadowBlur = 6 + glow * 14; g.drawImage(lit, 0, 0); g.restore();
      g.lineWidth = 2; g.font = '600 15px system-ui';
      POINTS.forEach(([px, py], i) => {
        const age = (y - py * H) / 60; if (age <= 0) return;
        const r = 9 + 16 * Math.max(0, 1 - age), x0 = px * W, y0 = py * H;
        g.strokeStyle = `rgba(255,255,255,${Math.min(1, age) * 0.9})`; g.beginPath(); g.arc(x0, y0, r, 0, 7); g.stroke();
        g.beginPath(); g.moveTo(x0 + Math.cos(i * 2) * r, y0 + Math.sin(i * 2) * r); g.lineTo(x0 + Math.cos(i * 2) * (r + 12), y0 + Math.sin(i * 2) * (r + 12)); g.stroke();
      });
    }
    if (k > 0 && k < 1) {
      const f = g.createLinearGradient(0, y - 90, 0, y); f.addColorStop(0, `rgba(${BLUE},0)`); f.addColorStop(1, `rgba(${BLUE},.34)`);
      g.fillStyle = f; g.fillRect(0, y - 90, W, 90); g.fillStyle = '#fff'; g.shadowColor = `rgb(${BLUE})`; g.shadowBlur = 22; g.fillRect(0, y - 1.5, W, 3); g.shadowBlur = 0;
    }
  }
  draw(0);

  return {
    get done() { return done; },
    scan() {
      if (busy) return Promise.resolve(false);
      busy = true; done = false; button.classList.remove('is-done');
      title.textContent = 'Reading…'; navigator.vibrate?.(30);
      beam(button, button, { ms: SCAN_MS });
      return new Promise(resolve => {
        const t0 = performance.now(), run = now => {
          const k = Math.min(1, Math.max(0, (now - t0) / SCAN_MS)), found = POINTS.filter(p => p[1] < k).length;
          draw(k); note.textContent = `${found} of ${POINTS.length} points`;
          if (k < 1) { requestAnimationFrame(run); return; }
          draw(1, 1); busy = false; done = true; button.classList.add('is-done');
          title.textContent = 'Fingerprint read'; note.textContent = 'Practice scan · nothing is stored'; navigator.vibrate?.([20, 40, 60]);
          resolve(true);
        };
        requestAnimationFrame(run);
      });
    },
  };
}
