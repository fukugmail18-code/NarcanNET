// Hairline line figures (npm: @lucasmarkes/hairline). Each one answers the pointer and plays a loop on its own.
// They load after the first paint so the hero never waits on them, and they hold still with reduced motion.
const FIGURES = { relay: 'relay', hub: 'hub' };

export function startFigures(root, { quiet = false } = {}) {
  const slots = [...root.querySelectorAll('.figure[data-figure]')];
  if (!slots.length) return () => {};
  let live = [];
  let gone = false;
  import('@lucasmarkes/hairline').then((lib) => {
    if (gone) return;
    for (const slot of slots) {
      const make = lib[FIGURES[slot.dataset.figure]];
      if (!make) continue;
      live.push(make(slot, { play: !quiet, intensity: 0.7, theme: slot.closest('#what') ? 'light' : 'dark', label: slot.dataset.label }));
    }
  });
  return () => { gone = true; for (const f of live) f.destroy(); live = []; };
}
