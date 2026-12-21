// The nurse-first edition (respond-first.html) sends visitors here with ?from=respond. Every visitor now gets what they get: the story says
// out loud, in the graffiti letters, when it takes over the scrolling and when it hands it back.
const KEY = 'narcannet-from-respond';

/**
 * Every visit now gets the nurse-first behaviour (the autoscroll signs and the Hold timer), with or without
 * ?from=respond. The flag is still recorded so anything else that reads it keeps working.
 */
export function cameFromRespond() {
  try {
    if (new URLSearchParams(location.search).get('from') === 'respond') sessionStorage.setItem(KEY, '1');
  } catch { /* storage blocked: nothing to record */ }
  return true;
}

/** Slam a big graffiti line onto the screen, hold it, then let it fade away. */
export function announce(text) {
  document.querySelector('.tour-banner')?.remove();
  const banner = document.createElement('p');
  banner.className = 'tour-banner';
  banner.setAttribute('role', 'status');
  banner.textContent = text;
  document.body.append(banner);
  banner.addEventListener('animationend', event => { if (event.animationName === 'tour-banner-out') banner.remove(); });
}

const LAST_CALL = 3;

/**
 * The page timer: a graffiti button that fills with colour while a page is held for reading. In its last seconds
 * it asks whether they need more time; pressing and holding it pauses the story until they let go.
 * `onHold(on)` is told when the press starts and ends. show(reading) takes { left, total } or null.
 */
export function createTimer(onHold) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'tour-timer';
  button.innerHTML = '<span class="tour-timer-fill" aria-hidden="true"></span><span class="tour-timer-label">Reading time</span>';
  const fill = button.querySelector('.tour-timer-fill'), label = button.querySelector('.tour-timer-label');
  document.body.append(button);
  let held = false;
  const press = on => {
    if (held === on) return;
    held = on;
    button.classList.toggle('held', on);
    onHold(on);
  };
  button.addEventListener('pointerdown', event => {
    event.preventDefault();
    button.setPointerCapture?.(event.pointerId);
    press(true);
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) button.addEventListener(type, () => press(false));
  button.addEventListener('contextmenu', event => event.preventDefault());
  // Keyboard: hold Space or Enter.
  button.addEventListener('keydown', event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); press(true); } });
  button.addEventListener('keyup', event => { if (event.key === ' ' || event.key === 'Enter') press(false); });

  let text = '';
  return {
    show(reading) {
      const on = Boolean(reading) || held;
      button.classList.toggle('on', on);
      if (!reading) return;
      fill.style.transform = `scaleX(${Math.min(1, Math.max(0, 1 - reading.left / reading.total)).toFixed(4)})`;
      const next = held ? 'Holding. Let go to go on' : reading.left <= LAST_CALL ? 'Need more time, hold until finished' : 'Reading time';
      if (next !== text) { text = next; label.textContent = next; }
      button.classList.toggle('last-call', reading.left <= LAST_CALL && !held);
    },
    remove() { press(false); button.remove(); },
  };
}
