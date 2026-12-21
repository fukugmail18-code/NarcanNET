/**
 * Live vital-sign monitors: a heart trace (BPM) and an oxygen pleth (SpO2), drawn on canvas: a bright line that sweeps
 * across over its own fading light, on a fine measuring grid.
 * Values are simulated; set() lets the alert script push them down.
 */

export function createMonitor(canvas, { kind = 'bpm', color = '#ff8a1f', grid = false } = {}) {
  const g = canvas.getContext('2d');
  const state = { value: kind === 'bpm' ? 72 : 98, target: null, color, t: 0, last: performance.now(), x: 0 };
  let raf, w = 1, h = 1, trace = [], paper = null, glow = null, glowOf = '';

  function fit() {
    const r = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio, 2);
    w = Math.max(1, Math.round(r.width)); h = Math.max(1, Math.round(r.height));
    canvas.width = w * dpr; canvas.height = h * dpr;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    state.x = 0; trace = []; glowOf = '';
    paper = document.createElement('canvas'); paper.width = canvas.width; paper.height = canvas.height;
    const q = paper.getContext('2d'); if (!q) return;
    q.scale(dpr, dpr); q.fillStyle = '#050608'; q.fillRect(0, 0, w, h);
    const cell = Math.max(9, h / 22);
    for (let i = 0, x = 0; x < w; x += cell, i += 1) { q.fillStyle = i % 5 ? 'rgba(160,200,235,.045)' : 'rgba(160,200,235,.12)'; q.fillRect(x, 0, 1, h); }
    for (let i = 0, y = 0; y < h; y += cell, i += 1) { q.fillStyle = i % 5 ? 'rgba(160,200,235,.045)' : 'rgba(160,200,235,.12)'; q.fillRect(0, y, w, 1); }
  }

  // One beat shaped like an ECG (bpm) or a smooth pulse (spo2).
  const wave = phase => {
    if (kind === 'spo2') return Math.max(0, Math.sin(phase * Math.PI * 2)) ** 1.6 * 0.8 + Math.max(0, Math.sin(phase * Math.PI * 4 - 1)) * 0.15;
    if (phase < 0.08) return Math.sin(phase / 0.08 * Math.PI) * 0.12;
    if (phase < 0.14) return 0;
    if (phase < 0.16) return -0.18 * (phase - 0.14) / 0.02;
    if (phase < 0.18) return -0.18 + 1.18 * (phase - 0.16) / 0.02;
    if (phase < 0.205) return 1 - 1.3 * (phase - 0.18) / 0.025;
    if (phase < 0.23) return -0.3 + 0.3 * (phase - 0.205) / 0.025;
    if (phase < 0.4) return 0;
    if (phase < 0.55) return Math.sin((phase - 0.4) / 0.15 * Math.PI) * 0.22;
    return 0;
  };

  function frame(now) {
    raf = requestAnimationFrame(frame);
    const real = (now - state.last) / 1000, dt = Math.min(0.05, real); state.last = now;
    if (state.target != null) state.value += (state.target - state.value) * Math.min(1, real * 0.9);
    const rate = kind === 'bpm' ? state.value / 60 : 1.1, speed = w / 4; // 4 seconds across
    const amp = kind === 'spo2' ? Math.max(0.15, (state.value - 70) / 30) : 1, base = grid ? 0.9 : 0.72, tall = grid ? 0.62 : 0.55;
    // A height for every two pixels passed, so the spike keeps its point whatever the frame rate.
    const steps = Math.max(1, Math.ceil(speed * dt / 2));
    for (let i = 0; i < steps; i += 1) {
      state.t += (dt * rate) / steps; state.x += (speed * dt) / steps;
      if (state.x > w) state.x -= w;
      trace[Math.floor(state.x / 2)] = h * base - wave(state.t % 1) * h * tall * amp;
    }
    if (!paper || !g) return;
    g.drawImage(paper, 0, 0, w, h);
    const head = Math.floor(state.x / 2), gap = Math.max(6, Math.round(w * 0.05)), n = Math.ceil(w / 2), blank = i => trace[i] == null || (i > head && i < head + gap) || (head + gap > n && i < head + gap - n);
    if (glowOf !== state.color) { glowOf = state.color; glow = g.createLinearGradient(0, h * 0.2, 0, h); glow.addColorStop(0, `${state.color}66`); glow.addColorStop(1, `${state.color}00`); }
    // Runs of line between the gap, each with its light under it
    for (let i = 0; i < n; i += 1) {
      if (blank(i)) continue;
      const from = i; while (i + 1 < n && !blank(i + 1)) i += 1;
      const line = () => { g.beginPath(); for (let k = from; k <= i; k += 1) g.lineTo(k * 2, trace[k]); };
      line(); g.lineTo(i * 2, h); g.lineTo(from * 2, h); g.closePath(); g.fillStyle = glow; g.fill();
      g.lineJoin = 'round'; g.strokeStyle = state.color; line(); g.globalAlpha = 0.22; g.lineWidth = grid ? 11 : 7; g.stroke();
      g.globalAlpha = 1; g.lineWidth = grid ? 3.4 : 2.2; g.stroke();
    }
    const y = trace[head]; if (y == null) return;
    const r = grid ? 22 : 13, f = g.createRadialGradient(state.x, y, 0, state.x, y, r); f.addColorStop(0, '#fff'); f.addColorStop(0.2, state.color); f.addColorStop(1, `${state.color}00`);
    g.fillStyle = f; g.fillRect(state.x - r, y - r, r * 2, r * 2);
  }

  fit();
  new ResizeObserver(fit).observe(canvas);
  raf = requestAnimationFrame(frame);
  return {
    get value() { return Math.round(state.value); },
    set(v) { state.target = v; },
    color(c) { state.color = c; },
    stop() { cancelAnimationFrame(raf); },
  };
}
