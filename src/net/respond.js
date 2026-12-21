/**
 * Someone needs help: the member's map fills the whole screen at once. While the AIs find a NURSE, their words show on
 * it; then the NURSE gets in the jeep, the film slides in on the left, and the map moves over to the right (r2r.js).
 * When it ends, the network is there again exactly as it was left. People, places and routes are simulated.
 */
import { openR2R, warmR2R } from './r2r.js';

const NAMES = ['Dee R.', 'Marcus T.', 'Rosa M.', 'Theo K.', 'Ana P.', 'Jamal W.', 'Keisha L.', 'Owen S.'];
const wait = ms => new Promise(r => setTimeout(r, ms));

export function createRespond({ stage, portals, director, voice, songs, ask }) {
  let run = null;

  /**
   * Open the map for `place`. `story(alive)` tells what happens before the film; the film starts when it is over.
   * Resolves with how it ended ('done', 'skip', 'back', 'late'), or null when something is already open.
   */
  async function ride({ place, nurse, backup, story }) {
    if (run) return null;
    const token = run = { r2r: null };
    const alive = () => run === token;
    scrollTo({ top: stage.offsetTop, behavior: 'instant' });
    voice.hold(true); songs?.hold(true); portals.rest(true); // the film has its own voice and music, so the site's own wait
    let go; const ready = new Promise(r => { go = r; });
    token.r2r = openR2R({ stage, city: place, nurse, backup, ask, voice, ready });
    Promise.resolve(story?.(alive)).then(() => { if (!alive()) return; go(); token.r2r.caption('DISPATCH', `Stay with me, ${nurse.split(' ')[0]}. I will call every turn.`); });
    const why = await token.r2r.closed;
    run = null;
    voice.hold(false); songs?.hold(false); portals.rest(false);
    return why;
  }

  /** A click on a portal while auto-run plays. */
  function start(item) {
    const place = item.city, short = place.split(',')[0], nurse = NAMES[item.i % NAMES.length], backup = NAMES[(item.i + 3) % NAMES.length];
    return ride({ place, nurse, backup, story: async alive => {
      director.say('WATCH', `Someone in ${short} is not answering. This is their map.`);
      await wait(2600); if (!alive()) return;
      director.say('DISPATCH', `${nurse} said yes: fingerprint and Narcan checked. ${backup} is backing them up. 911 has been told.`);
      await wait(3000);
    } });
  }

  warmR2R();
  return { start, ride, get on() { return Boolean(run); }, caption: (agent, text) => run?.r2r?.caption(agent, text) };
}
