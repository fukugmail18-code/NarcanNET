/**
 * What every NarcanNET page starts with: the shared look (painted now and whenever it changes), the AUTO button,
 * a dot in the topbar that opens the studio, the music, and the light that runs round a box when it is sent. The landing page adds its own dot over the I in "AI".
 */
import './studio.css';
import { bootLook } from './look.js';
import { createStudio } from './studio.js';
import { createSongs } from './songs.js';
import { bootBeams } from './beam.js';
import { mountWall } from './wall.js';

export function bootSite(page, { ask, dots = [] } = {}) {
  bootBeams();
  const store = bootLook(page);
  if (page !== 'classic') mountWall(store);
  const mini = document.createElement('button');
  mini.type = 'button';
  mini.className = 'dot-mini';
  mini.setAttribute('aria-label', 'Open the studio: change how everything looks');
  mini.innerHTML = '<span class="ai-dot" aria-hidden="true"><span class="dot-skin"></span></span>';
  const songs = page === 'classic' ? createSongs([]) : createSongs(); // the classic page has its own player
  document.querySelector('.auto-btn')?.after(mini, ...(songs.button ? [songs.button] : []));
  const studio = createStudio({ store, page, dots: [mini, ...dots], ask });
  // The mini dot previews the look too.
  return { store, studio, songs };
}
