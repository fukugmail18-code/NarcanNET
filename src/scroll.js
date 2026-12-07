import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const MEMORY = 'narcannet-place';

/** Turn scrolling through `element` into progress 0..1, and keep the reader's place when the layout changes. */
export function startScroll({ element, at, onProgress }) {
  const trigger = ScrollTrigger.create({
    trigger: element, start: 'top top', end: 'bottom bottom',
    onUpdate: t => onProgress(t.progress), onRefresh: t => onProgress(t.progress),
  });
  let width = window.innerWidth, height = window.innerHeight;

  // Progress within the story, or pixels past its end.
  const place = () => window.scrollY > trigger.end
    ? { past: window.scrollY - trigger.end } : { p: (window.scrollY - trigger.start) / (trigger.end - trigger.start) };
  let held = null;
  const hold = () => { held = place(); };
  const go = to => {
    ScrollTrigger.refresh();
    window.scrollTo(0, to.past !== undefined ? trigger.end + to.past : trigger.start + to.p * (trigger.end - trigger.start));
    ScrollTrigger.update();
    hold();
  };

  const onScroll = () => { if (window.innerWidth === width) hold(); };
  const onResize = () => {
    const turned = window.innerWidth !== width, reshaped = Math.abs(window.innerHeight - height) > 160;
    // A phone's address bar sliding away is not a layout change.
    if (!turned && !reshaped) return;
    width = window.innerWidth; height = window.innerHeight;
    if (held) go(held);
  };
  const remember = () => sessionStorage.setItem(MEMORY, JSON.stringify(place()));
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);
  window.addEventListener('pagehide', remember);

  // The browser restores scrolling before the story has its full height, so do it here.
  history.scrollRestoration = 'manual';
  const saved = sessionStorage.getItem(MEMORY);
  const returning = ['reload', 'back_forward'].includes(performance.getEntriesByType('navigation')[0]?.type);
  if (at !== undefined) go({ p: at });
  else if (returning && saved) go(JSON.parse(saved));
  else if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  hold();
  onProgress(trigger.progress);

  return {
    refresh: () => ScrollTrigger.refresh(),
    stop() {
      trigger.kill();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pagehide', remember);
      history.scrollRestoration = 'auto';
    },
  };
}
