// The founder's moving background (a slow wave of beads) behind the map. It plays only while the map is on screen,
// always silent, and is a still picture with motion off or when the reader is saving data.
export function startMapMotion(box, { quiet }) {
  const video = document.createElement('video');
  Object.assign(video, { className: 'map-motion', muted: true, loop: true, playsInline: true, preload: 'none', poster: '/motion/wave.jpg' });
  for (const [k, v] of [['muted', ''], ['playsinline', ''], ['aria-hidden', 'true'], ['tabindex', '-1'], ['disablepictureinpicture', '']]) video.setAttribute(k, v);
  video.src = '/motion/wave.mp4';
  // Last in the map, and put behind everything by the style sheet, so nothing else there changes place.
  box.append(video);
  const still = () => quiet.matches || navigator.connection?.saveData;
  let seen = false;
  const update = () => { if (seen && !still()) video.play()?.catch(() => {}); else video.pause(); };
  const near = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; update(); }, { rootMargin: '100px' });
  near.observe(box);
  quiet.addEventListener('change', update);
  return { stop() { near.disconnect(); quiet.removeEventListener('change', update); video.remove(); } };
}
