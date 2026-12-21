/**
 * The Director: how the three AIs (WATCH, DISPATCH, HOST) reach into the page.
 *
 * Every place the AIs may touch has a name (SPOTS in ink.js, or data-ai in the page). Operations come from a fixed list
 * and are applied here, so a model can write on, move and restyle the site without ever running code in it.
 * With no server credentials, a scripted director answers instead, so the page always works.
 */

import { lookFromWords } from './look.js';
import { blankSpot, findSpot, moveSpot, swapSpots, writeOn } from './ink.js';

export const AGENTS = {
  WATCH: { color: '#ff8a1f', icon: '♥' },
  DISPATCH: { color: '#b9e6ff', icon: '➤' },
  HOST: { color: '#f3f1e8', icon: '✦' },
};
const STYLE_PROPS = ['color', 'background', 'borderRadius', 'filter', 'fontSize', 'letterSpacing'];
const SAFE_VALUE = /^[#(),.%\w\s-]{1,60}$/;
const LASTING = ['ticker', 'cta']; // written for good: a line of news, and the words on a button

/**
 * `place(text)` names where a reply should also be written (a box, or 'portal'); `portal` is what can write on one:
 * { speak(text, { seconds, color }), nudge(x, y) }.
 */
export function createDirector({ log, liquid, onOp, onLook, onSay, place, portal } = {}) {
  const history = []; let heard = 0;

  function put(target, text, agent) {
    const color = AGENTS[agent]?.color ?? '', seconds = Math.min(16, 7 + text.length / 14);
    if (target === 'portal' && portal?.().speak(text, { seconds, color })) return;
    if (target !== 'portal' && target !== 'ring' && writeOn(target, text, { seconds, color })) return;
    // Nowhere else to read it: the ring, which shows everything they say, stays in view that long.
    const stage = log?.closest('.stage'); if (!stage) return;
    stage.classList.add('is-heard'); clearTimeout(heard); heard = setTimeout(() => stage.classList.remove('is-heard'), seconds * 1000);
  }

  function say(agent, text, on) {
    const who = AGENTS[agent] ? agent : 'HOST';
    history.push({ agent: who, text });
    onSay?.(who, text);
    if (on) put(on, text, who);
    if (!log) return;
    const line = document.createElement('div');
    line.className = 'ai-line';
    line.style.setProperty('--agent', AGENTS[who].color);
    line.innerHTML = `<b>${AGENTS[who].icon} ${who}</b><span></span>`;
    log.append(line);
    typeInto(line.querySelector('span'), text, () => { log.scrollTop = log.scrollHeight; });
  }

  function apply(op) {
    onOp?.(op);
    const text = String(op.text ?? '');
    switch (op.op) {
      case 'say': say(op.agent, text, op.on); break;
      case 'liquify': liquid?.(text); break;
      case 'write':
        if (op.target === 'portal') put('portal', text);
        else if (LASTING.includes(op.target)) { const t = findSpot(op.target); if (t) scramble(t, text); }
        else writeOn(op.target, text, { seconds: Math.min(16, 8 + text.length / 14) });
        break;
      case 'clear': blankSpot(op.target); break;
      case 'style': {
        const t = findSpot(op.target);
        if (t && STYLE_PROPS.includes(op.prop) && SAFE_VALUE.test(op.value ?? '')) t.style[op.prop] = op.value;
        break;
      }
      case 'move': {
        const c = v => Math.max(-900, Math.min(900, Number(v) || 0));
        if (op.target === 'portal') portal?.().nudge(c(op.x), c(op.y)); else moveSpot(op.target, c(op.x), c(op.y));
        break;
      }
      case 'swap': swapSpots(op.a, op.b); break;
      case 'theme':
        if (SAFE_VALUE.test(op.accent ?? '')) document.documentElement.style.setProperty('--accent', op.accent);
        if (SAFE_VALUE.test(op.glow ?? '')) document.documentElement.style.setProperty('--glow', op.glow);
        break;
      case 'look': if (op.look && typeof op.look === 'object') onLook?.(op.look); break;
      case 'pulse': { const t = findSpot(op.target); if (t) { t.classList.remove('ai-pulse'); void t.offsetWidth; t.classList.add('ai-pulse'); } break; }
      default: break;
    }
  }

  async function ask(text, context = {}) {
    let ops;
    try {
      const res = await fetch('/api/ai', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ text, context }) });
      if (!res.ok) throw new Error(String(res.status));
      ({ ops } = await res.json());
    } catch {
      ops = scripted(text, context);
    }
    // A reply is written somewhere on the page as well: where the AI chose, or the next free place.
    ops = ops.map(op => (op.op === 'say' && !op.on && place ? { ...op, on: place(op.text ?? '') } : op));
    for (const [i, op] of ops.entries()) setTimeout(() => apply(op), i * 650);
    return ops;
  }

  return { say, apply, ask, history };
}

/** Words for the places on the page, for the offline director. */
const PLACES = { logo: /logo|name plate/, headline: /headline|title/, left: /left/, right: /right/, ring: /\bring\b/, bar: /\bbar\b|dock/, simulate: /simulate/, shuffle: /shuffle/, network: /network/, lookout: /lookout/, search: /search/, fund: /\bfund\b/, portal: /portal|circle|square|octagon|pentagon|shape|picture|watch/ };
const placeIn = t => Object.keys(PLACES).find(k => PLACES[k].test(t));

/** The offline director: keyword rules that still use every op, so the page feels alive without a model. */
export function scripted(text, context = {}) {
  const t = String(text).toLowerCase();
  if (/overdos|not breathing|won'?t wake|blue lips|dying/.test(t)) return [
    { op: 'liquify', text: 'CALL 911 NOW' },
    { op: 'say', agent: 'HOST', text: 'Call 911 first. If you have Narcan: one spray in one nostril, roll them on their side, stay with them.' },
    { op: 'theme', accent: '#ff3b2f', glow: '#ff7a00' },
  ];
  if (/get there|arrive|at the door|on scene|what do i do|what now/.test(t)) return [
    { op: 'say', agent: 'WATCH', text: 'Make sure it is safe. Call 911 if nobody has. Shout, rub the breastbone. No response: one spray in one nostril, roll them on their side, stay with them.' },
  ];
  if (/narcan|naloxone|how.*(use|give|spray)/.test(t)) return [
    { op: 'say', agent: 'WATCH', text: 'Narcan is a nasal spray. Tip in a nostril, press the plunger, recovery position. Second dose after 2–3 minutes if nothing changes.' },
  ];
  const words = text.match(/\b(?:write|say|put)\s+[“"']?(.+?)[”"']?\s+(?:in|on|inside)\s+(?:the |a |my )?(.+)$/i);
  if (words && placeIn(words[2].toLowerCase())) return [{ op: 'write', target: placeIn(words[2].toLowerCase()), text: words[1] }, { op: 'say', agent: 'HOST', text: 'Written. It fades back by itself.', on: 'ring' }];
  const spot = /\b(move|clear|wipe|empty|swap|out of the way)\b/.test(t) ? placeIn(t.replace(/\b(to the )?(left|right|up|down)\b/g, ' ')) ?? 'ring' : null;
  if (spot && /clear|wipe|empty/.test(t)) return [{ op: 'clear', target: spot }, { op: 'say', agent: 'HOST', text: 'Cleared. It comes back in a moment.', on: 'ring' }];
  if (spot && /swap/.test(t)) return [{ op: 'swap', a: 'headline', b: 'ring' }, { op: 'say', agent: 'HOST', text: 'Swapped them round. Anything on this page can move.', on: 'left' }];
  if (spot) {
    const x = /left/.test(t) ? -420 : /right/.test(t) ? 420 : 0, y = /\bup\b/.test(t) ? -260 : /down/.test(t) ? 260 : 0;
    return [{ op: 'move', target: spot, x: x || (y ? 0 : -300), y: y || (x ? 0 : -120) }, { op: 'say', agent: 'HOST', text: 'Moved. Anything on this page can move.', on: 'portal' }];
  }
  if (/nurse|volunteer|respond|sign ?up|join/.test(t)) return [
    { op: 'say', agent: 'DISPATCH', text: 'NURSE = Narcan Urgent Response System Educator. Carry Narcan, check in with your fingerprint, and we route you when someone near you needs it.' },
    { op: 'write', target: 'cta', text: 'BECOME A NURSE' },
  ];
  if (/donat|fund|give|money|support/.test(t)) return [
    { op: 'liquify', text: 'EVERY DOLLAR BUILDS THE NET' },
    { op: 'say', agent: 'HOST', text: 'Two things need help most: software development and getting the word out. The donate panel is just below.' },
    { op: 'write', target: 'cta', text: 'FUND THE NET' },
  ];
  if (/map|where|city|area/.test(t)) return [
    { op: 'say', agent: 'DISPATCH', text: 'Every shape is someone on the net. Tap one: their map fills the screen, and a NURSE is on the way.' },
    { op: 'pulse', target: 'simulate' },
  ];
  const look = lookFromWords(t);
  if (look) return [{ op: 'look', look }, { op: 'say', agent: 'HOST', text: 'Changed it. Tap the dot over the I to fine-tune, or say another look.' }];
  if (/colou?r|red|green|blue|purple|dark|bright|style|look/.test(t)) {
    const pick = /red/.test(t) ? ['#ff4d3d', '#ff9a3d'] : /blue/.test(t) ? ['#4dc3ff', '#8a7dff'] : /purple/.test(t) ? ['#b56dff', '#ff6dd8'] : ['#ff8a1f', '#b9e6ff'];
    return [{ op: 'theme', accent: pick[0], glow: pick[1] }, { op: 'say', agent: 'HOST', text: 'Done. The whole page is mine to repaint. Say a colour.' }];
  }
  if (/heart|bpm|oxygen|spo2|vital|breath/.test(t)) return [
    { op: 'say', agent: 'WATCH', text: `Watching: ${context.bpm ?? '—'} BPM, ${context.spo2 ?? '—'}% oxygen. Under 50 BPM or 92% for long, and I ask the wearer to wake. No answer in 30 s: code red.` },
  ];
  return [
    { op: 'say', agent: 'HOST', text: 'I’m the site. Ask about the network, change a colour, move anything, tell me what to write and where, or run a drill.' },
    { op: 'write', target: 'ticker', text: `A VISITOR SAID: “${String(text).slice(0, 48).toUpperCase()}”` },
  ];
}

function typeInto(node, text, onStep) {
  let i = 0;
  const tick = () => { i += 2; node.textContent = text.slice(0, i); onStep?.(); if (i < text.length) setTimeout(tick, 16); };
  tick();
}

const GLYPHS = '!<>-_\\/[]{}—=+*^?#NURSE';
export function scramble(node, to) {
  const from = node.textContent;
  const len = Math.max(from.length, to.length);
  let frame = 0;
  const run = () => {
    let out = '';
    for (let i = 0; i < len; i += 1) {
      const settle = i * 1.2 + 6;
      out += frame >= settle ? (to[i] ?? '') : frame > i * 0.6 ? GLYPHS[(Math.random() * GLYPHS.length) | 0] : (from[i] ?? '');
    }
    node.textContent = out;
    frame += 1;
    if (frame < len * 1.2 + 8) setTimeout(run, 24); else node.textContent = to;
  };
  run();
}
