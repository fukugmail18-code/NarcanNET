// Small finishing touches that run over the whole page.
//
// 1. Blur fade: the quieter blocks (the three promises, the four steps, the sign-up cards, the final word, the footer)
//    rise into place out of a soft blur as they reach the screen, a few at a time. A vanilla port of Magic UI's
//    Blur Fade (21st.dev): y 6px to 0, blur 6px to 0, opacity 0 to 1, 0.4s ease-out, staggered among siblings.
//    Only blocks still below the screen when the page opens are hidden, and a scroll check (not an observer)
//    shows them, so a fast jump down the page can never leave one hidden.
// 2. On a phone, Ready2Respond (the second pill, stacked under "Help us launch") tucks away up off the screen
//    while you scroll down to read, and comes back the moment you scroll up, so it stops sitting on top of the
//    words and the form fields. "Help us launch" always stays. Ready2Respond never tucks while it is blinking for
//    an alert, or near the top of the page. (The class is set at every width; styles/polish.css limits it to phones.)

const FADE = [
  '.promises > li', '.steps > li', '.what-side > *', '.give > div', '.join > section', '.free-forever',
  '.final-word > p:not([data-type-motion])', 'footer .wrap > *', '.count-notes > *',
].join(', ');

export function startPolish(root = document, { quiet } = {}) {
  const stops = [];
  if (!quiet) stops.push(startBlurFade(root));
  stops.push(startPillTuck(root, { quiet }));
  return () => stops.forEach(stop => stop());
}

function startBlurFade(root) {
  const below = el => el.getBoundingClientRect().top > innerHeight;
  let waiting = [...root.querySelectorAll(FADE)].filter(el => !el.closest('[data-type-motion]') && !el.hasAttribute('data-type-motion') && below(el));
  for (const el of waiting) {
    const siblings = [...el.parentElement.children].filter(c => waiting.includes(c));
    el.style.setProperty('--bf-delay', `${0.04 + Math.min(siblings.indexOf(el), 5) * 0.09}s`);
    el.classList.add('bf');
  }
  let frame = 0;
  const check = () => {
    frame = 0;
    const edge = innerHeight - 50;
    waiting = waiting.filter(el => {
      if (el.getBoundingClientRect().top > edge) return true;
      el.classList.add('bf-in');
      return false;
    });
    if (!waiting.length) removeEventListener('scroll', onScroll);
  };
  const onScroll = () => { if (!frame) frame = requestAnimationFrame(check); };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
  check();
  return () => {
    removeEventListener('scroll', onScroll);
    removeEventListener('resize', onScroll);
    for (const el of root.querySelectorAll('.bf')) el.classList.add('bf-in');
  };
}

function startPillTuck(root, { quiet }) {
  const html = root.documentElement;
  const r2r = root.querySelector('.r2r-link');
  let last = scrollY, frame = 0;
  const update = () => {
    frame = 0;
    const y = scrollY, delta = y - last;
    if (Math.abs(delta) < 6) return;
    const tuck = delta > 0 && y > 240 && !r2r?.classList.contains('alerted') && !root.querySelector('.r2r-frame');
    html.classList.toggle('pills-tucked', tuck);
    last = y;
  };
  const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
  // Keyboard users reaching a pill bring it back.
  const onFocus = event => { if (event.target.closest?.('.r2r-link, .help-link, .music')) html.classList.remove('pills-tucked'); };
  addEventListener('scroll', onScroll, { passive: true });
  root.addEventListener('focusin', onFocus);
  html.classList.toggle('pills-quiet', !!quiet);
  return () => {
    removeEventListener('scroll', onScroll);
    root.removeEventListener('focusin', onFocus);
    html.classList.remove('pills-tucked');
  };
}
