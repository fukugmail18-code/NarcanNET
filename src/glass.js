// The light on a pane of liquid glass follows the pointer across it (see styles/glass.css).
const PANES = '.glass, .help-link, .r2r-link, .anon-brand, .map-button, .anon-pause, .planet-button, #console .panel';

export function startGlass() {
  // The glass band across the top of the map reaches up from the title to the top of the stage (styles/liquid.css).
  const head = document.querySelector('.anon-head'), stage = head?.closest('.network-stage');
  if (head && stage) {
    const fit = () => head.style.setProperty('--band-top', `${Math.round(stage.getBoundingClientRect().top - head.getBoundingClientRect().top + 4)}px`);
    new ResizeObserver(fit).observe(stage);
    fit();
  }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let pending = null;
  addEventListener('pointermove', e => {
    const pane = e.target instanceof Element && e.target.closest(PANES);
    if (!pane || pending) return;
    pending = requestAnimationFrame(() => {
      pending = null;
      const box = pane.getBoundingClientRect();
      pane.style.setProperty('--gx', `${((e.clientX - box.left) / box.width * 100).toFixed(1)}%`);
      pane.style.setProperty('--gy', `${((e.clientY - box.top) / box.height * 100).toFixed(1)}%`);
    });
  }, { passive: true });
}
