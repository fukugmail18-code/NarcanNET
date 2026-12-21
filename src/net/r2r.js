/**
 * The drive: what every test on the site leads to. First the 3D map (drivemap.js) fills the screen. When the NURSE is
 * ready the jeep film (public/ready2respond.html) slides in on the left half, opening with them getting into the jeep,
 * music on, and the map of that same drive moves over to the right half: the next turn on it, four large charts under it
 * (heartbeat, oxygen, the member, the NURSEs), and a box to talk or type to the AIs. The AIs can write in DRIVE_SPOTS.
 * `ready` (a promise) holds the film back until then.
 * openR2R() resolves with 'done', 'skip', 'back' or 'late' when the film has finished or the person goes back.
 * Simulated throughout.
 */
import './r2r.css';
import './shimmer.css';
import { createMonitor } from './vitals.js';
import { attachVoice } from './ui.js';

const FILM_LIMIT = 240_000; // never keep anyone here if the film cannot say it has ended
const FILM = 'ready2respond.html?from=jeep';
// The film's own 3D library, from the address in its import map.
const THREE_AT = 'https://cdn.jsdelivr.net/npm/three@0.160.0/', FILM_MODULES = ['build/three.module.js', ...['EffectComposer', 'RenderPass', 'UnrealBloomPass', 'OutputPass'].map(n => `examples/jsm/postprocessing/${n}.js`)];
const RETRY = 12_000; // a film that has not started by then is loaded once more
const VIEWS = { follow: 'Follow', whole: 'Whole route', above: 'From above' };
/** Where the AIs can write while the drive is open: open space over the film and the map first, then the cards. */
export const DRIVE_SPOTS = ['film', 'map', 'road', 'turn', 'eta', 'simulation', 'skip', 'back'];
const wait = ms => new Promise(r => setTimeout(r, ms));

/** Fetch the film and its song ahead of time, so the jeep is there as soon as the button is pressed. */
export function warmR2R() {
  if (!document.querySelector('link[data-warm]')) for (const f of FILM_MODULES) { const l = document.createElement('link'); Object.assign(l, { rel: 'modulepreload', href: THREE_AT + f, crossOrigin: 'anonymous' }); l.dataset.warm = ''; document.head.append(l); }
  ['ready2respond.html', 'audio/jeep.mp3'].forEach(u => fetch(u).catch(() => {})); import('./drivemap.js'); import('./figures3d.js');
}

export function openR2R({ stage = document.body, city, nurse, backup, ask, voice, ready = null }) {
  const root = document.createElement('section');
  root.className = 'dv is-map';
  root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', `Ready 2 Respond: ${city}`);
  root.innerHTML = `
    <section class="dv-film" aria-label="The response film"><iframe title="Ready 2 Respond: the drive" allow="autoplay" src="${FILM}"></iframe><p class="dv-cover">Getting in the jeep</p><div class="dv-slate is-film" data-ai="film"></div><div class="dv-slate is-road" data-ai="road"></div></section>
    <section class="dv-side" aria-label="The map and the four charts">
      <div class="dv-map">
        <canvas class="dv-3d" role="img" aria-label="3D map: the route to the member"></canvas><canvas class="dv-ink" aria-hidden="true"></canvas>
        <div class="dv-slate is-map" data-ai="map"></div>
        <header class="dv-turn" data-ai="turn"><b data-r="arrow">↑</b><div><strong data-r="next">Get to the jeep</strong><span data-r="dist"></span></div></header>
        <div class="dv-eta" data-ai="eta"><b data-r="eta">3 min</b><span data-r="miles">2.0 mi</span></div>
        <div class="dv-foot">
          <div class="dv-views" role="group" aria-label="Map view">${Object.entries(VIEWS).map(([id, name]) => `<button type="button" data-view="${id}" aria-pressed="${id === 'follow'}">${name}</button>`).join('')}</div>
        </div>
      </div>
      <div class="dv-strip">
        <div class="dv-vital" data-v="bpm"><canvas></canvas><p><small>Heartbeat</small><b></b><span>beats a minute</span></p></div>
        <div class="dv-vital" data-v="spo2"><canvas></canvas><p><small>Oxygen</small><b></b><span>SpO₂ in the blood</span></p></div>
        <div class="dv-who"><canvas class="dv-torso" role="img" aria-label="X-ray view of the member: heart and lungs"></canvas><p><small>ANON</small><b>M-207</b><span data-r="state">Not answering</span></p></div>
        <div class="dv-who"><canvas class="dv-nurses" role="img" aria-label="Two NURSEs in scrubs, a woman and a man"></canvas><p><small>NURSE</small><b data-r="nurse"></b><span data-r="backup"></span></p></div>
      </div>
      <p class="dv-ai" data-r="ai" aria-live="polite"></p>
      <form><button type="button" class="mic" aria-pressed="false" aria-label="Talk to the AI"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button><input autocomplete="off" placeholder="Ask the AI, or say “show the whole route”" aria-label="Message the AI" /><button type="submit">Send</button></form>
    </section>
    <nav class="dv-top"><i class="sim" data-ai="simulation">Simulation</i><button type="button" data-act="skip" data-ai="skip">Skip ▸</button><button type="button" data-act="back" data-ai="back">◀ Back to the website</button></nav>`;
  const $ = s => root.querySelector(s), out = Object.fromEntries([...root.querySelectorAll('[data-r]')].map(n => [n.dataset.r, n]));
  const put = (key, text) => { if (text && out[key].textContent !== text) out[key].textContent = text; };
  put('nurse', nurse); put('backup', `with ${backup} · Narcan ✓`);
  const from = document.activeElement, scroll = document.body.style.overflow;
  stage.append(root); document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => root.classList.add('is-on'));

  const bpm = createMonitor($('[data-v="bpm"] canvas'), { kind: 'bpm', color: '#ff6a55', grid: true }), spo2 = createMonitor($('[data-v="spo2"] canvas'), { kind: 'spo2', color: '#b9e6ff', grid: true });
  bpm.set(41); spo2.set(82);

  // ── The film: start it, follow it, and know when it is over ──
  const frame = $('iframe');
  const film = () => { try { return frame.contentDocument; } catch { return null; } };
  const jeep = () => { try { return frame.contentWindow?.r2r; } catch { return null; } };
  const read = id => film()?.getElementById(id)?.textContent?.trim() ?? '';
  let finish; const ended = new Promise(r => { finish = r; });
  let born = performance.now(), held = Boolean(ready); ready?.then(() => { held = false; born = performance.now(); });
  let started = 0, again = false, turn = '', open = true, figures = null, map = null;
  import('./drivemap.js').then(m => { if (open) map = m.createDriveMap($('.dv-3d'), $('.dv-ink'), () => { const j = jeep(); return { s: j?.s ?? 0, driving: j?.driving ?? false, arrived: j?.arrived ?? false, miles: out.miles.textContent, bpm: bpm.value, spo2: spo2.value, nurse, backup }; }); });
  import('./figures3d.js').then(m => { if (open) figures = m.startFigures({ user: $('.dv-torso'), nurses: $('.dv-nurses'), live: () => ({ bpm: bpm.value }) }); });

  // ── The AI: its words under the map, the map's view by voice or text ──
  const clean = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
  const caption = (agent, text) => { out.ai.innerHTML = `<b>${agent}</b> ${clean(text)}`; };
  const setView = id => { map?.setView(id); root.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === id))); };
  const input = $('form input');
  const send = text => {
    if (!text.trim()) return; input.value = '';
    const id = /whole|zoom out|entire|overview|full (route|map)/i.test(text) ? 'whole' : /above|top|bird/i.test(text) ? 'above' : /follow|zoom in|jeep view|closer/i.test(text) ? 'follow' : '';
    if (id) { setView(id); caption('DISPATCH', `${VIEWS[id]}.`); return; }
    put('ai', `You: ${text}`); voice.listen(); ask(text);
  };
  $('form').addEventListener('submit', e => { e.preventDefault(); send(input.value); });
  attachVoice($('.mic'), input, send);

  const timer = setInterval(() => {
    $('[data-v="bpm"] b').textContent = bpm.value; $('[data-v="spo2"] b').textContent = `${spo2.value}%`;
    const doc = film(), go = doc?.getElementById('go');
    if (!started) {
      if (doc?.getElementById('start')?.classList.contains('gone')) { started = performance.now(); $('.dv-cover').classList.add('gone'); root.classList.remove('is-map'); }
      else if (held) return;
      else if (go) { doc.getElementById('voice').checked = voice.on; go.click(); } // clicks land once the scene has loaded
      if (!again && !started && performance.now() - born > RETRY) { again = true; frame.src = `${FILM}&again`; }
      if (performance.now() - born > 40_000) finish('late');
      return;
    }
    if (jeep()?.ended || doc.getElementById('again')?.classList.contains('on') || performance.now() - started > FILM_LIMIT) { finish('done'); return; }
    if (doc.getElementById('prep')?.classList.contains('on')) {
      put('eta', 'Here'); put('miles', 'At the door'); put('arrow', '✚'); put('state', 'NURSE at the door');
      put('next', doc.querySelector('#prepList li.on b')?.textContent?.trim() || 'Breathe. We are with you.'); out.dist.textContent = '';
      return;
    }
    put('miles', read('fMi')); put('eta', read('fEta'));
    if (jeep()?.driving) {
      put('arrow', read('huArrow')); put('next', read('huTxt')); put('dist', read('huDist') === 'now' ? 'Now' : `in ${read('huDist')}`);
      if (read('huTxt') !== turn) { turn = read('huTxt'); caption('DISPATCH', `${turn}.`); }
    }
  }, 200);

  const onKey = e => { if (e.key === 'Escape') { e.stopPropagation(); finish('back'); } };
  addEventListener('keydown', onKey, true);
  root.addEventListener('click', e => { const b = e.target.closest('[data-act], [data-view]'); if (b?.dataset.act) finish(b.dataset.act); else if (b) setView(b.dataset.view); });
  $('[data-act="back"]').focus({ preventScroll: true });
  if (import.meta.env.DEV) window.__drive = { jeep, get map() { return map; }, finish };

  return {
    caption,
    closed: ended.then(async why => {
      if (why === 'done') { put('next', 'NURSE on scene. EMS is right behind.'); put('state', 'Breathing again'); bpm.set(64); spo2.set(94); await wait(2500); }
      open = false;
      clearInterval(timer); removeEventListener('keydown', onKey, true);
      root.classList.remove('is-on');
      frame.src = 'about:blank'; // stops its music and voice at once
      await wait(500);
      map?.stop(); figures?.stop(); bpm.stop(); spo2.stop(); root.remove();
      document.body.style.overflow = scroll; from?.focus?.({ preventScroll: true });
      return why;
    }),
  };
}
