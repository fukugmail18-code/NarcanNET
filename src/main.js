import { setupCampaign } from './campaign.js';
import { startLive } from './live.js';
import { chooseMode, lessMotion, readDevice } from './mode.js';
import { settings } from './settings.js';

setupCampaign(document, settings);

let stop = null;
function choose(options) {
  stop?.();
  const mode = chooseMode(readDevice());
  stop = mode === 'still' ? null : startLive(mode, options);
}
lessMotion().addEventListener('change', () => choose());
choose({ returning: ['reload', 'back_forward'].includes(performance.getEntriesByType('navigation')[0]?.type) });

// The shortcut to the campaign would only cover the forms once you are there.
const shortcut = document.querySelector('.help-link');
new IntersectionObserver(([entry]) => shortcut.classList.toggle('arrived', entry.isIntersecting), { rootMargin: '0px 0px -50% 0px' })
  .observe(document.querySelector('#help'));
