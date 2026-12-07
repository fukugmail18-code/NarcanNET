import { setupCampaign } from './campaign.js';
import { startLive } from './live.js';
import { chooseMode, lessMotion, readDevice } from './mode.js';
import { settings } from './settings.js';

setupCampaign(document, settings);

let stop = null;
function choose() {
  stop?.();
  const mode = chooseMode(readDevice());
  stop = mode === 'still' ? null : startLive(mode);
}
choose();
lessMotion().addEventListener('change', choose);
