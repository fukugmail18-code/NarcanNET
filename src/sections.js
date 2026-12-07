// The sections after the story: each scrubs its own stage with the scroll, and gives the page back on stop().
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { countAt, formatCount } from './count.js';
import { DEATHS } from './data/overdose.js';
import { memorialAt } from './memorial.js';
import { span } from './timeline.js';
import { wordsShown } from './words.js';

gsap.registerPlugin(ScrollTrigger);

/** Report the progress 0..1 through `section`'s `.scrub` part to onProgress, and on the section itself. */
export function startSection(section, onProgress) {
  const report = progress => {
    section.dataset.progress = progress.toFixed(4);
    onProgress(progress);
  };
  const trigger = ScrollTrigger.create({
    trigger: section.querySelector('.scrub'), start: 'top top', end: 'bottom bottom',
    onUpdate: t => report(t.progress), onRefresh: t => report(t.progress),
  });
  report(trigger.progress);
  return { stop() { trigger.kill(); section.dataset.progress = '0'; } };
}

const SETTLE_MS = 160;

/** The Count, moving: bars grow year by year and the total climbs. */
export function startCount(section) {
  const bars = [...section.querySelectorAll('rect.bar')];
  const callouts = [...section.querySelectorAll('.callout')];
  const number = section.querySelector('.tally-number'), end = section.querySelector('.count-end');
  const chart = section.querySelector('.chart');
  let settle = 0, exact = '';

  // While the scroll is moving the last digits flicker; at rest the exact figure shows.
  const flicker = text => text.replace(/\d(?=(?:,?\d){0,2}$)/g, () => String(Math.floor(Math.random() * 10)));

  const scrub = startSection(section, p => {
    const { running, growth } = countAt(p, DEATHS);
    bars.forEach((bar, i) => { bar.style.transform = `scaleY(${growth[i]})`; });
    for (const c of callouts) c.style.opacity = growth[DEATHS.findIndex(d => d.year === +c.dataset.for)];
    exact = formatCount(running);
    const done = running === 0 || p >= 0.8;
    number.textContent = done ? exact : flicker(exact);
    clearTimeout(settle);
    if (!done) settle = setTimeout(() => { number.textContent = exact; }, SETTLE_MS);
    const closing = span(p, 0.8, 0.88);
    end.style.opacity = closing;
    end.classList.toggle('shown', closing > 0.5);
    chart.style.opacity = 1 - 0.85 * closing;
  });

  return {
    stop() {
      scrub.stop();
      clearTimeout(settle);
      for (const e of [...bars, ...callouts, end, chart]) e.removeAttribute('style');
      end.classList.remove('shown');
      number.textContent = formatCount(DEATHS.reduce((sum, d) => sum + d.deaths, 0));
    },
  };
}

/** Fade an element in from slightly below. */
const rise = (element, shown) => {
  element.style.opacity = shown;
  element.style.transform = `translateY(${((1 - shown) * 0.5).toFixed(3)}em)`;
};

/** Why I started NarcanNet, moving: the losses, then the names one by one, then the family. */
export function startWhy(section) {
  const losses = [...section.querySelectorAll('.losses p')], names = [...section.querySelectorAll('.names li')];
  const lossBox = section.querySelector('.losses'), more = section.querySelector('.more'), family = section.querySelector('.family');
  const scrub = startSection(section, p => {
    const m = memorialAt(p);
    wordsShown(m.intro, losses.length).forEach((shown, i) => rise(losses[i], shown));
    // The family's story takes the losses' place on the stage.
    lossBox.style.opacity = 1 - m.family;
    names.forEach((li, i) => rise(li, m.names[i]));
    rise(more, m.more);
    rise(family, m.family);
  });
  return {
    stop() {
      scrub.stop();
      for (const e of [...losses, ...names, lossBox, more, family]) e.removeAttribute('style');
    },
  };
}

/** Start every moving section. Returns stop(), which gives the page back to the still version. */
export function startSections(root = document) {
  const running = [startCount(root.querySelector('#count')), startWhy(root.querySelector('#why'))];
  ScrollTrigger.refresh();
  return { stop() { running.forEach(r => r.stop()); } };
}
