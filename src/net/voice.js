/**
 * The three AIs out loud, with the browser's own voices: WATCH, DISPATCH and HOST each keep one voice and pitch.
 * hold() keeps them quiet while the film speaks; a reply to something the person asked is always spoken.
 */
const PITCH = { WATCH: 1.06, DISPATCH: 0.86, HOST: 1 };
const KEY = 'narcannet.voice';

export function createVoice() {
  const synth = typeof speechSynthesis === 'undefined' ? null : speechSynthesis;
  let on = true, held = false, asked = 0;
  try { on = localStorage.getItem(KEY) !== 'off'; } catch { /* private mode */ }

  function voiceFor(agent) {
    const english = synth.getVoices().filter(v => /^en[-_]/i.test(v.lang));
    const good = english.filter(v => /natural|online|google|samantha|daniel|karen/i.test(v.name));
    const list = good.length ? good : english;
    return list[{ WATCH: 0, DISPATCH: 1, HOST: 2 }[agent] % list.length] ?? null;
  }

  return {
    get on() { return on; },
    toggle(v = !on) {
      on = v; if (!on) synth?.cancel();
      try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch { /* private mode */ }
      return on;
    },
    /** While held, only answers to the person are spoken. */
    hold(v) { held = v; if (v) synth?.cancel(); },
    /** The person has just asked something: speak what comes back. */
    listen() { asked = Date.now(); },
    say(agent, text) {
      if (!synth || !on || (held && Date.now() - asked > 25000)) return;
      if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return; // browsers allow sound only after a click
      const u = new SpeechSynthesisUtterance(String(text).replace(/\bNURSEs\b/g, 'nurses').replace(/\bNURSE\b/g, 'nurse').replace(/\(Simulated\.?\)/gi, '').replace(/\b911\b/g, '9 1 1'));
      const v = voiceFor(agent); if (v) u.voice = v;
      u.pitch = PITCH[agent] ?? 1; u.rate = 1.04;
      synth.speak(u);
    },
    stop() { synth?.cancel(); },
  };
}
