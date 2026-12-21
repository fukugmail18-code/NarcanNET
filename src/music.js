// The song: a tiny play and pause button. It only shows when the song file is on this site.
// With autoplay on, the song starts as the page opens: the <audio autoplay> tag starts it as early as the
// browser allows, and this asks again at once, before checking the file. Browsers often block sound until the visitor
// has touched the page, so if that happens it starts on their first tap, click or key press instead.
// The <audio> element loops on its own, and the button always pauses it.

// Only some of these count as permission to play (on a phone, touchend and click do; touchstart does not),
// so the page keeps listening until a play actually works.
const GESTURES = ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'click', 'keydown'];

/** Wire `button` to `audio`. Resolves once it knows whether the song is there. */
export async function startMusic(button, audio, fetcher = fetch, { autoplay = false } = {}) {
  const show = playing => {
    button.setAttribute('aria-pressed', String(playing));
    button.setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
  };
  const play = () => {
    show(true);
    return Promise.resolve(audio.play()).then(() => true, () => { show(false); return false; });
  };

  // Waiting for the first touch. A press on the music button itself is left to the button.
  const waiting = new AbortController();
  const stopWaiting = () => waiting.abort();
  const onGesture = event => {
    if (button.contains(event.target)) return;
    if (!audio.paused) { stopWaiting(); return; }
    play().then(started => { if (started) stopWaiting(); });
  };

  button.addEventListener('click', () => {
    stopWaiting();
    if (audio.paused) play();
    else { audio.pause(); show(false); }
  });
  audio.addEventListener('error', () => { button.hidden = true; stopWaiting(); });
  // The button follows the song, however it started.
  audio.addEventListener('play', () => show(true));
  audio.addEventListener('pause', () => show(false));
  const started = autoplay ? play() : Promise.resolve(false);
  try {
    // A missing file can come back as the site's own page, so check that it really is audio.
    const answer = await fetcher(audio.src, { method: 'HEAD' });
    button.hidden = !(answer.ok && (answer.headers.get('content-type') || '').startsWith('audio/'));
  } catch {
    button.hidden = true;
  }
  if (button.hidden) {
    stopWaiting();
    if (!audio.paused) audio.pause();
    return;
  }
  if (autoplay && !(await started) && audio.paused) {
    for (const type of GESTURES) document.addEventListener(type, onGesture, { capture: true, signal: waiting.signal });
  }
}

// Turning the song down, never off: used while the Ready2Respond demo runs, so its voice can be heard.
// Most browsers take audio.volume. iPhones ignore it, so there the song is sent through a Web Audio gain
// instead, set up only once the audio context is really running (a paused context would silence the song).
// What is heard is that level times the visitor's own volume, which the big ANON-NET globe changes.
let gainNode = null, building = false, ownVolume = 1, ducked = 1;
export const volumeOf = () => ownVolume;

/** Turn the visitor's own volume up or down by `by`, between silent and full. */
export function changeVolume(audio, by) {
  ownVolume = Math.min(1, Math.max(0, Math.round((ownVolume + by) * 100) / 100));
  setMusicLevel(audio, ducked);
}

/** Play or pause the song, through the header's own (hidden) button so everything stays in step. */
export const togglePlay = (doc = document) => doc.querySelector('.music')?.click();

export function setMusicLevel(audio, wanted) {
  if (!audio) return;
  ducked = wanted;
  const level = wanted * ownVolume;
  audio.dataset.level = String(level);
  if (gainNode) { gainNode.gain.value = level; return; }
  audio.volume = level;
  if (Math.abs(audio.volume - level) < 0.01 || building) return;
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!Context) return;
  building = true;
  try {
    const context = new Context();
    Promise.resolve(context.resume()).then(() => {
      if (context.state !== 'running') { building = false; return; }
      const gain = context.createGain();
      context.createMediaElementSource(audio).connect(gain).connect(context.destination);
      gain.gain.value = Number(audio.dataset.level);
      gainNode = gain;
    }).catch(() => { building = false; });
  } catch { building = false; }
}
