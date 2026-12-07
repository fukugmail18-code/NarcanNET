import aftermath from './art/aftermath.svg?url';
import athlete from './art/athlete.svg?url';
import dentist from './art/dentist.svg?url';
import drop from './art/drop.svg?url';
import refills from './art/refills.svg?url';
import { setupCampaign } from './campaign.js';
import { createGel } from './gel/renderer.js';
import { createRipple } from './gel/ripple.js';
import { startScroll } from './scroll.js';
import { settings } from './settings.js';
import { createStory } from './story.js';
import { sceneAt } from './timeline.js';

const page = document.documentElement;

async function startLive(quality) {
  page.classList.add('live');
  const root = document.querySelector('#story'), stage = root.querySelector('.stage'), canvas = root.querySelector('#gel');
  const story = createStory(root), ripple = createRipple();
  const size = () => ({ width: stage.clientWidth, height: stage.clientHeight });
  let view = size(), p = 0, gel = null, before = performance.now();

  const draw = now => {
    const seconds = now / 1000;
    ripple.step(Math.max(0, now - before) / 1000);
    before = now;
    story.update(sceneAt(p), p, view, seconds);
    gel?.render(p, seconds, ripple.dents());
  };

  const scroll = startScroll({ element: root, onProgress: next => { p = next; } });
  new ResizeObserver(() => { view = size(); gel?.resize(view); }).observe(stage);
  window.addEventListener('pointermove', e => {
    const top = stage.getBoundingClientRect().top;
    const speed = Math.hypot(e.movementX, e.movementY);
    if (speed > 2) ripple.poke(e.clientX, e.clientY - top, Math.min(1, speed / 40));
  }, { passive: true });
  window.addEventListener('pointerdown', e => ripple.poke(e.clientX, e.clientY - stage.getBoundingClientRect().top, 1), { passive: true });

  let visible = true;
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(root);
  const frame = now => { if (visible) draw(now); requestAnimationFrame(frame); };
  requestAnimationFrame(frame);

  gel = await createGel(canvas, { quality, shapes: { drop, aftermath, refills, dentist, athlete } });
  gel.resize(view);
  draw(performance.now());
  page.classList.add('gel-ready');
  return scroll;
}

setupCampaign(document, settings);
startLive('full');
