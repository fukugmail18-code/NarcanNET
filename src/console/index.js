// The responder console demo: press "Simulate an alert", hold the thumb pad, and follow the car to the overdose.
// Nothing leaves the page: no microphone, no location, no fingerprint reader, no AI service. All of it is demo data.
import { addGlassParts } from './glass-parts.js';
import { createSentry } from './sentry.js';
import { beatPoints } from '../heartbeat.js';
import {
  ROUTE, SUNK, along, buildTarget, cityPlan, formatEta, legs, liftKey, milesLeft, nextReady, plethPoints, replyTo, vitalState,
} from './logic.js';
import { cleanLook, lookCss } from './look.js';
import siteLook from './look.json';
import { hasGoogle } from './street.js';

const HOLD_MS = 1000, DRIVE_MS = 24000, SAMPLE_QUESTION = 'How do I give the Narcan?';
const VITALS = { idle: { bpm: 72, spo2: 97 }, alert: { bpm: 42, spo2: 84 }, better: { bpm: 66, spo2: 94 } };

const css = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

/** Size a canvas to its box at the screen's pixel ratio; returns its 2D context scaled to CSS pixels, or null. */
function fit(canvas) {
  const box = canvas.getBoundingClientRect(), ratio = Math.min(2, window.devicePixelRatio || 1);
  const w = Math.max(1, Math.round(box.width)), h = Math.max(1, Math.round(box.height));
  if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
    canvas.width = Math.round(w * ratio); canvas.height = Math.round(h * ratio);
  }
  const ctx = canvas.getContext('2d');
  ctx?.setTransform(ratio, 0, 0, ratio, 0, 0);
  return ctx && { ctx, w, h };
}

function line(ctx, points) {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();
}

// The two buildings with a callout: the volunteer's and the one with the overdose.
const { homes: HOMES } = cityPlan();
const nearest = (x, z) => HOMES.reduce((best, h) => (Math.hypot(h.x - x, h.z - z) < Math.hypot(best.x - x, best.z - z) ? h : best));
const YOU = nearest(-5.5, 3.5), OD = nearest(5.5, -2.5);
// The city takes at least this long to go up, however fast the page is scrolled.
const BUILD_SECONDS = 4;

// ---------------------------------------------------------------- vitals
function drawVital(canvas, kind, seconds, value) {
  const got = fit(canvas);
  if (!got) return;
  const { ctx, w, h } = got;
  ctx.clearRect(0, 0, w, h);
  // A digital monitor behind glass: a faint grid, the trace written by a bright head that sweeps left to right and
  // wipes the old trace just ahead of it, the newest part brightest, like phosphor.
  const colour = getComputedStyle(canvas).getPropertyValue('--mint').trim() || '#89CFF0';
  ctx.save();
  ctx.strokeStyle = 'rgb(255 255 255 / 0.06)'; ctx.lineWidth = 1;
  for (let x = 0; x <= w; x += 16) { ctx.beginPath(); ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, h); ctx.stroke(); }
  for (let y = 0; y <= h; y += 16) { ctx.beginPath(); ctx.moveTo(0, y + 0.5); ctx.lineTo(w, y + 0.5); ctx.stroke(); }
  ctx.restore();
  // The same picture every sweep, so the trace holds still while the head writes over it.
  const sweep = 4, head = ((seconds % sweep) / sweep) * w, frozen = Math.floor(seconds / sweep) * sweep;
  const points = kind === 'bpm'
    ? beatPoints({ width: w * 2.4, height: h, seconds: frozen * (value / 72), strength: 0.85, irregular: value < 50 ? 0.4 : 0 }).map(([x, y]) => [x / 2.4, y])
    : plethPoints({ width: w, height: h, seconds: frozen, bpm: 72, pulseWidth: Math.max(80, w / 2.2) }).map(([x, y]) => [x, y * (value < 90 ? 0.6 : 1) + (value < 90 ? h * 0.3 : 0)]);
  const gap = Math.max(18, w * 0.06);
  ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.shadowColor = colour; ctx.shadowBlur = 10;
  // Written part: up to the head, brightest nearest it. Old part: past the gap, faded.
  ctx.strokeStyle = colour;
  ctx.globalAlpha = 0.45;
  line(ctx, points.filter(([x]) => x <= head));
  ctx.globalAlpha = 1;
  line(ctx, points.filter(([x]) => x <= head && x >= head - w * 0.35));
  ctx.globalAlpha = 0.25;
  line(ctx, points.filter(([x]) => x >= head + gap));
  ctx.globalAlpha = 1;
  const at = points.reduce((best, p) => (Math.abs(p[0] - head) < Math.abs(best[0] - head) ? p : best), points[0]);
  if (at) {
    ctx.fillStyle = '#FFF'; ctx.shadowBlur = 16;
    ctx.beginPath(); ctx.arc(at[0], at[1], 3.2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.shadowBlur = 0;
}

// ---------------------------------------------------------------- the demo
export function startConsole(section, { quiet }) {
  const box = section?.querySelector('.console');
  if (!box) return { stop() {} };
  const $ = s => box.querySelector(s);
  const thumb = $('.thumb'), status = $('.ready-status'), alertButton = $('.ready-alert');
  const fallback = $('.ready-fallback'), reset = $('.ready-reset'), thumbLabel = $('.thumb-label');
  const next = $('.route-next'), eta = $('.route-eta-value'), stepsList = $('.route-steps'), car = $('.route-car');
  const log = $('.answer-log'), form = $('.ask'), input = $('#ask-text'), mic = $('.mic'), wave = $('.ask-wave');
  const blockCanvas = $('.philly');
  const vitals = ['bpm', 'spo2'].map(kind => ({ kind, el: $(`.${kind}`), shown: VITALS.idle[kind], target: VITALS.idle[kind] }));

  let street = null, ready = 'idle', holdTimer = 0, driveStart = null, arrived = false, listening = 0, frame = 0, visible = false;
  const timers = new Set();
  const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; };

  // The glass parts (glass-parts.js): the AIs' rows and pills, the nurse and overdose bubbles, the switches.
  // The AIs' rows now carry what ANON says, so the old log is kept only as a record, out of sight.
  const glass = addGlassParts(box, { quiet });
  // AI Sentry Mode (sentry.js): the wall of screens that finds the overdose. When it does, the alert goes out and
  // the houses rise; its fingerprint pad is the console's own.
  const sentry = createSentry(box, {
    quiet,
    onFound() {
      box.dispatchEvent(new CustomEvent('sentry-found'));
      if (ready === 'idle') setReady('alert');
      lift('raise');
    },
    press: () => press(), letGo: () => letGo(),
  });
  log.removeAttribute('aria-live'); log.setAttribute('aria-hidden', 'true');

  stepsList.innerHTML = '';
  for (const s of [...ROUTE.steps.map(s => s.text), ROUTE.arrive]) {
    const li = document.createElement('li'); li.textContent = s; stepsList.append(li);
  }

  // ---- the answer box: words type themselves out unless motion is off.
  function say(text, { headline = '', you = false } = {}) {
    box.dispatchEvent(new CustomEvent('console-say', { detail: { text, you, headline } }));
    const p = document.createElement('p');
    if (you) { p.className = 'you'; p.textContent = text; log.append(p); log.scrollTop = log.scrollHeight; return; }
    if (headline) { const h = document.createElement('p'); h.className = 'said'; h.textContent = headline; log.append(h); }
    log.append(p);
    if (quiet.matches) { p.textContent = text; log.scrollTop = log.scrollHeight; return; }
    let i = 0;
    const type = () => {
      i = Math.min(text.length, i + 2);
      p.textContent = text.slice(0, i);
      log.scrollTop = log.scrollHeight;
      if (i < text.length) later(type, 22);
    };
    type();
  }

  // ---- READY2RESPOND
  function setReady(event) {
    const was = ready;
    ready = nextReady(ready, event);
    if (ready === was && event !== 'release') return;
    box.dataset.ready = ready;
    thumb.disabled = !(ready === 'alerted' || ready === 'scanning');
    alertButton.hidden = ready !== 'idle';
    fallback.hidden = !(ready === 'alerted' || ready === 'scanning');
    reset.hidden = ready === 'idle';
    if (ready === 'idle') {
      status.textContent = 'On call. Not alerted.'; thumbLabel.textContent = 'Hold';
      vitals.forEach(v => { v.target = VITALS.idle[v.kind]; });
      driveStart = null; arrived = false; placeCar(0);
      street?.stop(); street = null; $('.route-street')?.remove();
      next.textContent = 'Waiting for an alert.'; eta.textContent = '--';
      log.innerHTML = '';
    } else if (ready === 'alerted') {
      thumbLabel.textContent = 'Hold';
      if (was === 'idle') {
        status.textContent = 'Overdose reported 0.9 mi away.';
        vitals.forEach(v => { v.target = VITALS.alert[v.kind]; });
        next.textContent = 'Confirm you have Narcan to get the route.';
        say('The bracelet reads a heart rate of 42 and oxygen at 84. The wearer did not answer. 911 has been called. You are one of the two closest volunteers.', { headline: 'Overdose alert' });
        thumb.focus({ preventScroll: true });
      } else {
        status.textContent = 'Hold a little longer: one full second.';
      }
    } else if (ready === 'scanning') {
      status.textContent = 'Reading your thumbprint…'; thumbLabel.textContent = 'Reading';
    } else if (ready === 'verified') {
      status.textContent = 'Narcan confirmed. You are responding.'; thumbLabel.textContent = 'Ready';
      say('Narcan confirmed. Your route is ready. Drive safely; 911 is on the way too.', { headline: 'You are responding' });
      driveStart = performance.now();
      if (quiet.matches) stepThrough();
      // With a Google Maps key, the route is seen from the driver's seat in Street View.
      if (hasGoogle()) {
        const view = document.createElement('div');
        view.className = 'route-street';
        $('.route-map').append(view);
        import('./street.js').then(({ startStreet }) => startStreet(view, { stepMs: quiet.matches ? 2500 : 1100 }))
          .then(drive => { if (ready === 'verified') street = drive; else drive.stop(); })
          .catch(error => { console.warn('Street View is not available, so the drawn map stays.', error); view.remove(); });
      }
      kick();
    }
  }

  const press = () => {
    if (ready !== 'alerted') return;
    setReady('press');
    holdTimer = later(() => setReady('held'), HOLD_MS);
  };
  const letGo = () => {
    if (ready !== 'scanning') return;
    clearTimeout(holdTimer); timers.delete(holdTimer);
    setReady('release');
  };
  thumb.addEventListener('pointerdown', e => { e.preventDefault(); thumb.setPointerCapture?.(e.pointerId); press(); });
  thumb.addEventListener('pointerup', letGo);
  thumb.addEventListener('pointercancel', letGo);
  thumb.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); press(); } });
  thumb.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') letGo(); });
  thumb.addEventListener('click', e => e.preventDefault());
  alertButton.addEventListener('click', () => setReady('alert'));
  fallback.addEventListener('click', () => setReady('fallback'));
  reset.addEventListener('click', () => { setReady('reset'); alertButton.focus(); });

  // ---- route
  const total = legs(ROUTE.points).reduce((a, b) => a + b, 0);
  function placeCar(progress) {
    const { at: [x, y], step, angle } = along(ROUTE.points, progress);
    car.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(0)})`);
    const done = progress >= 1;
    const legStart = legs(ROUTE.points).slice(0, step).reduce((a, b) => a + b, 0);
    const t = Math.min(1, (progress * total - legStart) / legs(ROUTE.points)[step]);
    [...stepsList.children].forEach((li, i) => {
      li.classList.toggle('done', done ? i < ROUTE.steps.length : i < step);
      li.classList.toggle('now', done ? i === ROUTE.steps.length : i === step);
    });
    if (ready !== 'verified') return;
    const left = ROUTE.seconds * (1 - progress);
    eta.textContent = formatEta(left, milesLeft(ROUTE.steps, step, t));
    const text = done ? ROUTE.arrive : ROUTE.steps[step].text;
    if (next.textContent !== text) next.textContent = text;
    if (done && !arrived) {
      arrived = true;
      say('You have arrived. Spray one dose into one nostril. No response in 2 to 3 minutes? Give the second dose. Stay with them until 911 arrives.', { headline: 'On scene' });
      later(() => { vitals.forEach(v => { v.target = VITALS.better[v.kind]; }); say('Breathing is coming back: oxygen is rising. Roll them onto their side and stay with them.', { headline: 'Breathing' }); }, 4000);
    }
  }
  // With motion off the car jumps a step at a time instead of driving.
  function stepThrough() {
    const stops = [...legs(ROUTE.points).map((_, i, all) => all.slice(0, i + 1).reduce((a, b) => a + b, 0) / total)];
    stops.forEach((p, i) => later(() => ready === 'verified' && placeCar(p), (i + 1) * 3000));
    placeCar(0);
  }

  // ---- voice box (demo): the mic shows it is listening and plays a sample question. The real microphone is never used.
  function stopListening() {
    listening = 0; mic.setAttribute('aria-pressed', 'false'); mic.setAttribute('aria-label', 'Speak to ANON');
  }
  mic.addEventListener('click', () => {
    if (listening) { stopListening(); return; }
    listening = performance.now(); mic.setAttribute('aria-pressed', 'true'); mic.setAttribute('aria-label', 'Stop listening');
    kick();
    input.value = '';
    [...SAMPLE_QUESTION].forEach((c, i) => later(() => { if (listening) input.value += c; }, 300 + i * 45));
    later(() => { if (listening) { stopListening(); ask(input.value); } }, 300 + SAMPLE_QUESTION.length * 45 + 500);
  });
  function ask(text) {
    const q = text.trim();
    if (!q) return;
    say(q, { you: true });
    input.value = '';
    // ANON answers when the backend is on (narcannet-backend.js); otherwise, or if it fails, the built-in answers.
    later(() => {
      (window.narcanAsk ? window.narcanAsk(q) : Promise.resolve(null)).then(a => say(a || replyTo(q)), () => say(replyTo(q)));
    }, quiet.matches ? 0 : 400);
  }
  form.addEventListener('submit', e => { e.preventDefault(); ask(input.value); });

  // ---- the city: loaded when the console is a screen away, and built from the ground up as it scrolls into view
  // `lifted` is set by the raise and sink keys: it wins over the scroll until the console leaves the screen.
  let city = null, built = 0, last = 0, drawn = '', stopped = false, lifted = null, look = cleanLook(siteLook);
  const sheet = document.createElement('style');
  document.head.append(sheet);
  function setLook(next) {
    look = next;
    sheet.textContent = lookCss(look);
    city?.set(look.city);
    drawn = '';
    kick();
  }
  function lift(way) {
    lifted = way === 'raise' ? 1 : SUNK;
    if (!visible) blockCanvas.scrollIntoView({ block: 'center', behavior: quiet.matches ? 'auto' : 'smooth' });
    kick();
  }
  const keys = e => {
    const way = liftKey(e);
    if (!way || (e.altKey && e.target.closest?.('input, textarea, select, [contenteditable]'))) return;
    e.preventDefault();
    if (!e.repeat) lift(way);
  };
  window.addEventListener('keydown', keys);
  const tags = [[$('.tag-you'), YOU], [$('.tag-od'), OD]];
  function drawCity(now) {
    if (!city) return;
    const r = blockCanvas.getBoundingClientRect(), still = quiet.matches;
    const target = lifted ?? (still ? SUNK : Math.min(SUNK, buildTarget(r.top, r.height, window.innerHeight))), step = Math.min(0.1, (now - last) / 1000) / BUILD_SECONDS;
    last = now;
    built = still ? target : built + Math.max(-step * 2, Math.min(step, target - built));
    if (r.bottom < 0 || r.top > window.innerHeight) return;
    // With motion off there is only something new to draw when the box, the houses or the colours change.
    const key = `${still}${built}${r.width}x${r.height}`;
    if (!still || key !== drawn) city.render(still ? 0 : now / 1000, built);
    drawn = key;
    blockCanvas.dataset.built = built.toFixed(2);
    sentry.update(city, built);
    for (const [tag, home] of tags) {
      const [x, y] = city.roofOf(home);
      tag.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      tag.classList.toggle('up', built > 0.97 && (home === YOU || ready !== 'idle'));
    }
    $('.tag-you small').textContent = ready === 'verified' ? 'Narcan confirmed' : 'On call';
  }
  const near = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    near.disconnect();
    import('./city.js').then(({ startCity }) => {
      if (stopped) return;
      city = startCity(blockCanvas, { rich: window.innerWidth >= 700 && !window.matchMedia('(pointer: coarse)').matches });
      city.set(look.city);
      kick();
    }).catch(() => blockCanvas.closest('.block').classList.add('no-city'));
  }, { rootMargin: '100% 0px' });
  near.observe(box);

  // ---- one loop for everything that moves, only while the console is on screen
  function draw(now) {
    const seconds = quiet.matches ? 0 : now / 1000;
    for (const v of vitals) {
      v.shown += (v.target - v.shown) * (quiet.matches ? 1 : 0.02);
      if (Math.abs(v.target - v.shown) < 0.05) v.shown = v.target;
      const value = Math.round(v.shown), state = vitalState(v.kind, value);
      v.el.querySelector('.vital-num').textContent = value;
      v.el.querySelector('.vital-state').textContent = state;
      v.el.classList.toggle('out', state !== 'Normal');
      v.el.querySelector('.vital-trace').setAttribute('aria-label', `${v.kind === 'bpm' ? 'Heart rate' : 'Oxygen'} ${value}${v.kind === 'bpm' ? ' BPM' : ' percent'}, ${state.toLowerCase()}`);
      drawVital(v.el.querySelector('.vital-trace'), v.kind, seconds, value);
    }
    drawCity(now);
    if (driveStart != null && !quiet.matches) placeCar(Math.min(1, (now - driveStart) / DRIVE_MS));
    const got = fit(wave);
    if (got) {
      const { ctx, w, h } = got;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = listening ? css('--orange') || '#FF4F00' : 'rgb(218 241 202 / 0.25)';
      for (let x = 2, i = 0; x < w; x += 7, i++) {
        const level = listening && !quiet.matches ? 0.25 + 0.75 * Math.abs(Math.sin(now / 140 + i * 0.7) * Math.sin(now / 410 + i * 0.23)) : 0.08;
        const bar = Math.max(2, level * h);
        ctx.fillRect(x, (h - bar) / 2, 3, bar);
      }
    }
  }
  const loop = now => {
    draw(now);
    frame = visible && !quiet.matches ? requestAnimationFrame(loop) : 0;
  };
  function kick() {
    if (!frame) frame = requestAnimationFrame(loop);
  }
  const seen = new IntersectionObserver(([entry]) => {
    if (visible && !entry.isIntersecting && sentry.mode === 'waiting') lifted = null;
    visible = entry.isIntersecting;
    if (visible) kick();
  });
  seen.observe(box);
  const resized = new ResizeObserver(() => kick());
  resized.observe(box);
  const changed = () => kick();
  quiet.addEventListener('change', changed);
  // Vitals ease toward their targets even with motion off: redraw a few times after each change.
  const settle = setInterval(() => { if (quiet.matches && visible) draw(performance.now()); }, 500);
  document.fonts?.ready.then(kick);
  placeCar(0);
  setLook(look);

  return {
    lift, setLook,
    look: () => look,
    /** What is hidden in the city at a point on the screen. For the founder's editor. */
    hiddenAt(x, y) {
      const r = blockCanvas.getBoundingClientRect();
      return city?.hiddenAt(x - r.left, y - r.top, YOU) ?? null;
    },
    stop() {
      cancelAnimationFrame(frame); clearInterval(settle);
      timers.forEach(clearTimeout); timers.clear();
      stopped = true; city?.dispose(); street?.stop(); glass.stop(); sentry.stop();
      seen.disconnect(); near.disconnect(); resized.disconnect();
      quiet.removeEventListener('change', changed);
      window.removeEventListener('keydown', keys); sheet.remove();
    },
  };
}
