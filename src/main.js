import { setupCampaign } from './campaign.js';
import { startLive } from './live.js';
import { startNetwork } from './map/network.js';
import { chooseMode, lessMotion, readDevice } from './mode.js';
import { startMusic } from './music.js';
import { settings } from './settings.js';
import { startTypeMotion } from './type-motion.js';

setupCampaign(document, settings);
// The maps run for the page's whole life and follow it in and out of the moving version.
startNetwork(document.querySelector('#network'));
// Headlines arrive with attitude: machine-gun bursts, scattered letters, words that sway.
startTypeMotion(document);
startMusic(document.querySelector('.music'), document.querySelector('.song'), fetch, { autoplay: true });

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
