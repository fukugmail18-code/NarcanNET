import { iconFit, logoFit } from './gel/geometry.js';
import { beatPoints } from './heartbeat.js';
import { span } from './timeline.js';
import { splitWords, wordsShown } from './words.js';

const SHOWN = { 1: [0.25, 0.42], 2: [0.42, 0.58], 3: [0.58, 0.75], 4: [0.75, 0.90] };
const PULSE_HEIGHT = 44;
const mix = (a, b, t) => a + (b - a) * t;
const list = points => points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

const copyOpacity = (n, p) => {
  if (n === 5) return span(p, 0.945, 0.97);
  const [from, to] = SHOWN[n];
  return span(p, from + 0.004, from + 0.022) * (1 - span(p, to - 0.04, to - 0.024));
};

/** Draws the story's page elements (logo parts, words, heartbeat line) over the gel. */
export function createStory(root) {
  const $ = s => root.querySelector(s);
  const logo = $('#logo'), icon = $('#icon'), trim = $('#trim'), beat = $('#beat'), wordmark = $('#wordmark');
  const pulse = $('#pulse'), done = $('#pulse .done'), ahead = $('#pulse .ahead'), cue = $('.cue');
  const copies = [...root.querySelectorAll('[data-chapter-copy]')].map(e => [Number(e.dataset.chapterCopy), e]);
  // Chapter headlines arrive word by word over the first 40% of their chapter.
  const headlines = copies.filter(([n]) => SHOWN[n]).map(([n, e]) => [n, splitWords(e.querySelector('h2'))]);
  const beatShape = beat.getAttribute('points').split(' ').map(pair => pair.split(',').map(Number));
  const viewBox = logo.getAttribute('viewBox');
  logo.removeAttribute('viewBox');

  function placeWordmark(ending, shown, view) {
    const fit = logoFit(view, ending);
    let { scale, x, y } = fit;
    if (view.width < 700) {
      // On phones the name sits under the icon.
      scale = 0.88 * view.width / 910;
      x = view.width / 2 - 945 * scale;
      y = fit.y + (ending ? 440 : 575) * fit.scale - 190 * scale;
    }
    wordmark.setAttribute('transform', `translate(${x - (1 - shown) * 40},${y}) scale(${scale})`);
    wordmark.style.opacity = shown;
  }

  return {
    update(scene, p, view, seconds = 0) {
      root.dataset.chapter = scene.chapter;
      root.dataset.progress = p.toFixed(4);

      const ending = scene.chapter === 5, fit = iconFit(p, view);
      const closing = span(p, 0.955, 0.975);
      icon.setAttribute('transform', `translate(${fit.x},${fit.y}) scale(${fit.scale})`);
      trim.style.opacity = ending ? closing : scene.wordmark;
      placeWordmark(ending ? 1 : 0, ending ? closing : scene.wordmark, view);
      cue.style.opacity = 1 - span(p, 0.004, 0.02);

      // The heartbeat leaves the drop and becomes the progress line.
      const pulseTop = pulse.getBoundingClientRect().top - root.querySelector('.stage').getBoundingClientRect().top;
      const t = ending ? 0 : span(p, 0.05, 0.10), eased = t * t * (3 - 2 * t);
      const throb = 1 + 0.05 * Math.max(0, Math.sin(seconds * 5)) ** 6 * (1 - t);
      beat.setAttribute('points', list(beatShape.map(([x, y], i) => [
        mix(fit.x + (280 + (x - 280) * throb) * fit.scale, i / (beatShape.length - 1) * view.width, eased),
        mix(fit.y + (314 + (y - 314) * throb) * fit.scale, pulseTop + PULSE_HEIGHT / 2 + (y - 314) * 0.4, eased),
      ])));
      beat.setAttribute('stroke-width', mix(10 * fit.scale, 3, eased));
      beat.style.stroke = `color-mix(in srgb, var(--lime) ${eased * 100}%, var(--ink))`;
      beat.style.opacity = ending ? closing : 1 - span(p, 0.095, 0.105);

      const points = list(beatPoints({ width: view.width, height: PULSE_HEIGHT, seconds, ...scene.pulse }));
      ahead.setAttribute('points', points);
      done.setAttribute('points', points);
      done.style.clipPath = `inset(-10px ${(1 - p) * 100}% -10px 0)`;
      pulse.style.opacity = span(p, 0.09, 0.10);
      const front = scene.morph > 0.5 ? scene.chapter + 1 : scene.chapter;
      pulse.style.color = front === 3 || front === 4 || (ending && scene.reform < 0.5) ? 'var(--ink)' : 'var(--lime)';

      for (const [n, element] of copies) {
        const opacity = copyOpacity(n, p);
        element.style.opacity = opacity;
        // Faded, never hidden: screen readers can read the whole story at any time.
        element.classList.toggle('shown', opacity > 0.5);
      }
      for (const [n, words] of headlines) {
        const [from, to] = SHOWN[n];
        wordsShown(span(p, from, from + 0.4 * (to - from)), words.length).forEach((o, i) => {
          words[i].style.opacity = o;
          // Each word is shot in from the left, smeared by its speed, and slams to a stop.
          const left = 1 - o;
          words[i].style.transform = `translateX(${(-left * 1.4).toFixed(3)}em) skewX(${(-left * 28).toFixed(1)}deg) scaleX(${(1 + left * 0.5).toFixed(3)})`;
        });
      }
    },
    /** Give the page back to the still version. */
    release() {
      logo.setAttribute('viewBox', viewBox);
      beat.setAttribute('points', list(beatShape));
      beat.setAttribute('stroke-width', 10);
      for (const [, e] of copies) e.classList.remove('shown');
      for (const [, words] of headlines) for (const w of words) w.removeAttribute('style');
      for (const e of [icon, wordmark]) e.removeAttribute('transform');
      for (const e of [trim, beat, wordmark, cue, pulse, done, ...copies.map(c => c[1])]) e.removeAttribute('style');
    },
  };
}
