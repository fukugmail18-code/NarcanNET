/** Shared bits: voice input and the liquid "big voice" overlay. */

/** Voice first: Web Speech API where the browser has it; the mic button hides where it does not. */
export function attachVoice(button, input, onFinal) {
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Rec || !button) { if (button) button.hidden = true; return; }
  const rec = new Rec();
  rec.lang = 'en-US'; rec.interimResults = true;
  let on = false;
  rec.onresult = e => {
    const r = e.results[e.results.length - 1];
    input.value = r[0].transcript;
    if (r.isFinal) { onFinal(input.value); input.value = ''; }
  };
  rec.onend = () => { on = false; button.setAttribute('aria-pressed', 'false'); };
  button.addEventListener('click', () => {
    if (on) { rec.stop(); return; }
    on = true; button.setAttribute('aria-pressed', 'true'); rec.start();
  });
}

/** Text that rises through a liquid background, then drains away. */
export function liquidVoice(root) {
  const h = root.querySelector('h2');
  const turb = document.getElementById('turb');
  let timer, raf;
  return text => {
    h.textContent = text;
    root.classList.add('on');
    const t0 = performance.now();
    cancelAnimationFrame(raf);
    const flow = now => {
      const k = (now - t0) / 1000;
      turb?.setAttribute('baseFrequency', `${0.012 + Math.sin(k * 1.3) * 0.004} ${0.018 + Math.cos(k) * 0.006}`);
      if (root.classList.contains('on')) raf = requestAnimationFrame(flow);
    };
    raf = requestAnimationFrame(flow);
    clearTimeout(timer);
    timer = setTimeout(() => root.classList.remove('on'), 2200);
  };
}
