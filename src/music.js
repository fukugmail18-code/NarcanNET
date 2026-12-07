// The song: a tiny play and pause button. It only shows when the song file is on this site.
// With autoplay on, the song starts as the page opens. Browsers often block sound until the visitor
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
  try {
    // A missing file can come back as the site's own page, so check that it really is audio.
    const answer = await fetcher(audio.src, { method: 'HEAD' });
    button.hidden = !(answer.ok && (answer.headers.get('content-type') || '').startsWith('audio/'));
  } catch {
    button.hidden = true;
  }
  if (!autoplay || button.hidden) return;
  if (!(await play())) {
    for (const type of GESTURES) document.addEventListener(type, onGesture, { capture: true, signal: waiting.signal });
  }
}
