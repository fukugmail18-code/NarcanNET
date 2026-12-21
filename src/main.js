import { setupCampaign } from './campaign.js';
import { startConsole } from './console/index.js';
import { startFigures } from './figures.js';
import { startLive } from './live.js';
import { startNetwork } from './map/network.js';
import { chooseMode, lessMotion, readDevice } from './mode.js';
import { keepFixedLooks } from './fixed-looks.js';
import { startGlass } from './glass.js';
import { startPolish } from './polish.js';
import { setMusicLevel, startMusic } from './music.js';
import { settings } from './settings.js';
import { startTypeMotion } from './type-motion.js';
import savedLook from './editor/style-edits.json';

setupCampaign(document, settings);
// The founder's words about the drop: each word in the next colour of the dashed set.
for (const line of document.querySelectorAll('.dashes p:not(.attribution)')) {
  line.innerHTML = line.innerHTML.replace(/(^|\s)([^\s<]+)/g, '$1<span class="dw">$2</span>');
}
// The maps run for the page's whole life and follow it in and out of the moving version.
const network = startNetwork(document.querySelector('#network'));
// The responder console demo: alert, thumb check-in, route. Demo data only.
const responder = startConsole(document.querySelector('#console'), { quiet: lessMotion() });
// Hairline line figures in the what and how sections.
startFigures(document, { quiet: lessMotion() });
// Headlines arrive with attitude: machine-gun bursts, scattered letters, words that sway.
startTypeMotion(document);
// Liquid glass: the light on each pane follows the pointer.
startGlass();
// Finishing touches: blocks blur-fade in as they arrive, and the header pills tuck away while you read.
startPolish(document, { quiet: lessMotion().matches });
// The colour and font editor is the founder's own tool: it runs only on the local dev server (npm run dev),
// never on the built site visitors get. Edits made with it come back after the headlines are split into letters.
let dressed = Promise.resolve();
if (import.meta.env.DEV) {
  dressed = import('./style-editor.js').then(({ restoreEdits, startStyleEditor }) => {
    restoreEdits();
    keepFixedLooks();
    startStyleEditor(document.querySelector('.anon-top'));
  });
  // The same goes for the console's own editor: moving its boxes and recolouring the city.
  import('./editor/console-editor.js').then(({ startConsoleEditor }) => startConsoleEditor(document.querySelector('#console'), responder));
  // And for the colours of the big ANON letters.
  import('./editor/anon-editor.js').then(({ startAnonEditor }) => startAnonEditor(document.querySelector('#network'), network.title));
  // Copy the founder's look from this browser into the site's files each time the dev site opens, so the next build
  // carries it: paint-studio edits, the console's look and the ANON letters. Only what this browser actually has.
  const send = (route, text) => fetch(route, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: text }).catch(() => {});
  try {
    const edits = localStorage.getItem('narcannet-style-edits');
    if (edits && edits !== '[]') send('/__style-edits', edits);
    const consoleLook = localStorage.getItem('narcannet-console-look');
    if (consoleLook) send('/__console-look', consoleLook);
    const anon = localStorage.getItem('narcannet-anon-look');
    if (anon) send('/__anon-look', anon);
  } catch { /* storage blocked: nothing to copy */ }
} else if (savedLook.length) {
  // The built site: the founder's saved colours, fonts and backgrounds, put back the same way the editor does.
  dressed = import('./style-editor.js').then(({ restoreEdits }) => { restoreEdits(savedLook); keepFixedLooks(); });
}
// The page waits hidden (index.html) until it wears its final look: saved colours on, fonts in, ANON title drawn.
Promise.allSettled([dressed, document.fonts?.ready])
  .then(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))))
  .then(() => document.documentElement.classList.remove('dressing'));
startMusic(document.querySelector('.music'), document.querySelector('.song'), fetch, { autoplay: false });

// "Read what I found" under the chart unfolds the founder's longer story, and folds it away again.
const readMore = document.querySelector('.read-more'), found = document.querySelector('#count-truth');
if (readMore && found) {
  readMore.addEventListener('click', event => {
    event.preventDefault();
    const open = found.hidden;
    found.hidden = !open;
    readMore.setAttribute('aria-expanded', String(open));
    // The page grew or shrank: let the scroll-driven parts measure again.
    window.dispatchEvent(new Event('resize'));
    if (open) {
      found.focus({ preventScroll: true });
      found.scrollIntoView({ behavior: lessMotion().matches ? 'auto' : 'smooth', block: 'start' });
    }
  });
}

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

// Ready2Respond, top right: it blinks and grows while an alert waits. A click goes into the responder console and
// raises the demo alert; once the volunteer confirms they have Narcan, they roll out to the Ready2Respond page.
const r2r = document.querySelector('.r2r-link'), consoleBox = document.querySelector('#console .console');
if (r2r && consoleBox) {
  const place = () => r2r.style.setProperty('--r2r-right', `${shortcut.offsetWidth + 48}px`);
  place();
  // Fonts and the founder's saved edits change its width after the page opens.
  new ResizeObserver(place).observe(shortcut);
  document.fonts?.ready.then(place);
  window.addEventListener('resize', place);
  let rolling = false, leave = 0;
  const song = document.querySelector('.song'), DUCKED = 0.25;
  // The drive opens over this page: the jeep film on one half, the map on the other. It has its own song, so this
  // page's song waits and comes back afterwards.
  let driving = false;
  const openRespond = async () => {
    if (driving) return;
    driving = true;
    const playing = song && !song.paused, voice = { on: true, hold() {}, listen() {} };
    if (playing) song.pause();
    const { openR2R } = await import('./net/r2r.js');
    const drive = openR2R({ city: 'Philadelphia, PA', nurse: 'You', backup: 'Marcus T.', voice,
      ask: async text => {
        const { createDirector } = await import('./net/director.js');
        createDirector({ onSay: (agent, words) => drive.caption(agent, words) }).ask(text, { page: 'classic' });
      } });
    drive.caption('DISPATCH', 'Stay with me. I will call every turn.');
    await drive.closed;
    driving = false;
    if (playing) song.play().catch(() => {});
    setMusicLevel(song, 1);
    r2r.focus({ preventScroll: true });
  };
  new MutationObserver(() => {
    const ready = consoleBox.dataset.ready;
    r2r.classList.toggle('alerted', ready === 'alerted' || ready === 'scanning');
    clearTimeout(leave);
    // The thumbprint is the last button: straight into the jeep.
    if (rolling && ready === 'verified') { rolling = false; leave = setTimeout(openRespond, 700); }
    // Once the thumbprint is used the song only turns down, and keeps playing.
    if (ready === 'scanning' || ready === 'verified') setMusicLevel(song, DUCKED);
    if (ready === 'idle') { rolling = false; setMusicLevel(song, 1); }
  }).observe(consoleBox, { attributes: true, attributeFilter: ['data-ready'] });
  // AI Sentry Mode raised the alert: once the thumbprint is read, roll out to the Ready2Respond scene.
  consoleBox.addEventListener('sentry-found', () => { rolling = true; });
  const respond = () => {
    rolling = true;
    // Land on the thumb pad, with the map above it.
    consoleBox.querySelector('.panel.ready').scrollIntoView({ behavior: lessMotion().matches ? 'auto' : 'smooth', block: 'center' });
    if (consoleBox.dataset.ready === 'idle') consoleBox.querySelector('.ready-alert').click();
    if (consoleBox.dataset.ready === 'verified') openRespond();
  };
  r2r.addEventListener('click', event => {
    event.preventDefault();
    respond();
  });
  // Reaching the bottom of the page raises the alert once a visit and takes them up to the thumb pad.
  const end = document.querySelector('footer') ?? document.querySelector('main')?.lastElementChild;
  if (end) {
    const bottom = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      bottom.disconnect();
      respond();
    });
    bottom.observe(end);
  }
}
