/** Which version of the story this visitor gets. */
export function chooseMode({ reducedMotion, webgl2, coarsePointer, width }) {
  if (reducedMotion || !webgl2) return 'still';
  return coarsePointer || width < 700 ? 'light' : 'full';
}

export const lessMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)');

export function readDevice() {
  const context = document.createElement('canvas').getContext('webgl2');
  context?.getExtension('WEBGL_lose_context')?.loseContext();
  return {
    reducedMotion: lessMotion().matches,
    webgl2: Boolean(context),
    coarsePointer: window.matchMedia('(pointer: coarse)').matches,
    width: window.innerWidth,
  };
}
