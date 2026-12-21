/**
 * The music: a ♪ (in the bar on the landing page, in the topbar elsewhere). It starts with the page; browsers only allow
 * sound after a first touch, so where they refuse, it starts with that. It goes on from the same place on the next page, drops under the AIs' voices, and stops while the response film plays.
 *
 * To take the songs out: delete their lines here and their files in public/audio. With none left, the ♪ is not shown.
 */
import './songs.css';

export const SONGS = [
  { title: 'The Night We Met', by: 'Lord Huron', src: 'audio/the-night-we-met.m4a' },
];
const KEY = 'narcannet.song2', FULL = 0.7;

export function createSongs(list = SONGS) {
  const none = { hold() {}, button: null };
  if (!list.length || typeof Audio === 'undefined') return none;
  let at = 0, held = false, wanted = true, level = FULL, resume = 0;
  try { const s = JSON.parse(sessionStorage.getItem(KEY)); if (list[s?.at]) { at = s.at; resume = Number(s.time) || 0; wanted = Boolean(s.on); } } catch { /* a fresh start */ }
  const audio = new Audio();
  audio.preload = 'auto';
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify({ at, time: audio.currentTime || resume, on: wanted })); } catch { /* private mode */ } };

  const button = Object.assign(document.createElement('button'), { type: 'button', className: 'song-btn' });
  button.setAttribute('aria-expanded', 'false');
  button.innerHTML = '<span aria-hidden="true">♪</span>';
  const panel = document.createElement('div');
  panel.className = 'song-panel'; panel.hidden = true;
  panel.setAttribute('role', 'group'); panel.setAttribute('aria-label', 'Music');
  panel.innerHTML = `${list.map((s, i) => `<button type="button" class="song" data-song="${i}"><i aria-hidden="true"></i><span><b>${s.title}</b><small>${s.by}</small></span></button>`).join('')}
    <div class="song-line" aria-hidden="true"><i></i></div>
    <div class="song-foot">${list.length > 1 ? '<button type="button" data-do="back" aria-label="Previous song">⏮</button>' : ''}<button type="button" data-do="play"></button>${list.length > 1 ? '<button type="button" data-do="next" aria-label="Next song">⏭</button>' : ''}</div>`;
  document.body.append(panel);

  const draw = () => {
    const on = !audio.paused;
    button.classList.toggle('is-playing', on);
    button.setAttribute('aria-label', on ? `Music: ${list[at].title} is playing` : 'Music');
    panel.querySelectorAll('.song').forEach((b, i) => { b.classList.toggle('is-on', i === at); b.classList.toggle('is-playing', on && i === at); b.setAttribute('aria-pressed', String(on && i === at)); });
    const play = panel.querySelector('[data-do="play"]'); play.textContent = on ? '❚❚' : '▶'; play.setAttribute('aria-label', on ? 'Pause' : 'Play');
  };
  function start(i = at, from = null) {
    if (i !== at || !audio.src) { const t = from ?? (i === at ? resume : 0); at = i; audio.src = list[at].src; if (t) audio.addEventListener('loadedmetadata', () => { audio.currentTime = t; }, { once: true }); }
    wanted = true; resume = 0;
    if (!held) audio.play().catch(() => { draw(); });
    save();
  }
  function stop() { wanted = false; audio.pause(); save(); }
  const step = n => start((at + n + list.length) % list.length, 0);

  panel.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.song) { const i = Number(b.dataset.song); if (i === at && !audio.paused) stop(); else start(i); }
    else if (b.dataset.do === 'play') { if (audio.paused) start(); else stop(); }
    else step(b.dataset.do === 'next' ? 1 : -1);
  });
  const open = v => { panel.hidden = !v; button.setAttribute('aria-expanded', String(v)); if (v) { const r = button.getBoundingClientRect(); const low = r.top > innerHeight / 2; panel.style.top = low ? 'auto' : `${r.bottom + 10}px`; panel.style.bottom = low ? `${innerHeight - r.top + 14}px` : 'auto'; panel.style.right = `${Math.max(12, innerWidth - r.right)}px`; } };
  button.addEventListener('click', () => open(panel.hidden));
  addEventListener('pointerdown', e => { if (!panel.hidden && !panel.contains(e.target) && !button.contains(e.target)) open(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { open(false); button.focus(); } });
  ['play', 'pause'].forEach(n => audio.addEventListener(n, draw));
  audio.addEventListener('ended', () => step(1));
  addEventListener('pagehide', save);

  // Under the AIs' voices the music drops, then comes back up.
  setInterval(() => {
    if (audio.paused) return;
    const goal = globalThis.speechSynthesis?.speaking ? FULL * 0.22 : FULL;
    level += (goal - level) * 0.35; audio.volume = Math.max(0, Math.min(1, level));
    panel.querySelector('.song-line i').style.scale = `${audio.duration ? audio.currentTime / audio.duration : 0} 1`;
  }, 120);

  draw();
  if (wanted) { // play now; where the browser wants a touch first, on the first one
    start(at);
    const firsts = ['pointerdown', 'pointerup', 'keydown', 'touchend'], done = () => firsts.forEach(n => removeEventListener(n, first, true));
    const first = e => { if (button.contains(e.target) || panel.contains(e.target)) return; if (!wanted || !audio.paused || held) { done(); return; } audio.play().then(done, () => {}); };
    firsts.forEach(n => addEventListener(n, first, true));
  }
  return {
    button, audio,
    /** While held (the response film has its own music), nothing plays; afterwards it goes on where it was. */
    hold(v) { held = v; if (v) audio.pause(); else if (wanted) audio.play().catch(() => {}); },
  };
}
