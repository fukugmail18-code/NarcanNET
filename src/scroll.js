import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const MEMORY = 'narcannet-place';

// Some browsers block storage. Then a reload simply starts from the top.
function recall() {
  try { return JSON.parse(sessionStorage.getItem(MEMORY)); } catch { return null; }
}
function remember(place) {
  try { sessionStorage.setItem(MEMORY, JSON.stringify(place)); } catch { /* blocked */ }
}

/**
 * Turn scrolling through `element` into progress 0..1, and keep the reader's place when the layout changes.
 * `returning` restores the place saved before a reload; otherwise `at` is the progress to start from.
 */
export function startScroll({ element, at, returning, onProgress }) {
  const trigger = ScrollTrigger.create({
    trigger: element, start: 'top top', end: 'bottom bottom',
    onUpdate: t => onProgress(t.progress), onRefresh: t => onProgress(t.progress),
  });

  // The story's length is set in vh, which a phone's sliding address bar does not change.
  const layout = () => `${window.innerWidth} ${element.offsetHeight}`;
  // Progress within the story, or pixels past its end.
  const place = () => window.scrollY > trigger.end
    ? { past: window.scrollY - trigger.end } : { p: (window.scrollY - trigger.start) / (trigger.end - trigger.start) };
  let known = layout(), held = place();
  const go = to => {
    ScrollTrigger.refresh();
    window.scrollTo(0, to.past !== undefined ? trigger.end + to.past : trigger.start + to.p * (trigger.end - trigger.start));
    ScrollTrigger.update();
    known = layout();
    held = place();
  };

  const onScroll = () => { if (layout() === known) held = place(); };
  const onResize = () => { if (layout() !== known) go(held); };
  const onLeave = () => remember(place());
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);
  window.addEventListener('pagehide', onLeave);

  const saved = returning ? recall() : null;
  if (saved) go(saved);
  else if (at !== undefined) go({ p: at });
  onProgress(trigger.progress);

  return {
    restored: Boolean(saved),
    goTo: p => go({ p }),
    /** The page position of story progress p. */
    yAt: p => trigger.start + p * (trigger.end - trigger.start),
    stop() {
      trigger.kill();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pagehide', onLeave);
    },
  };
}
