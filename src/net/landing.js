import '@fontsource-variable/bricolage-grotesque';
import '@fontsource/sedgwick-ave-display';
import '@fontsource/big-shoulders-stencil-display/700';
import './net.css';
import { createPortals } from './portals.js';
import { createDirector } from './director.js';
import { toLatLng } from './citymap.js';
import { openIncident, advance } from './incident.js';
import { attachVoice, liquidVoice } from './ui.js';
import { bootSite } from './site.js';
import { createVoice } from './voice.js';
import { createRespond } from './respond.js';
import { mountFit } from './fit.js';

const $ = s => document.querySelector(s);
const stage = $('#stage'), dock = $('.dock'), log = $('#log');
const liquid = liquidVoice($('#liquid'));
const voice = createVoice();
const vitals = { bpm: 72, spo2: 98 };
let drill = null, respond = null, picked = null, portals = null, turn = 0;

// A reply is written in the ring, and also on something else on the page: a portal, or the open space at either side.
const WHERE = ['portal', 'left', 'portal', 'right'];
const place = () => (innerWidth <= 820 ? 'portal' : WHERE[turn++ % WHERE.length]);
const director = createDirector({ log, liquid, place, portal: () => portals, onSay: (agent, text) => { voice.say(agent, text); respond?.caption(agent, text); }, onLook: patch => site.store.set(patch) });
const site = bootSite('network', { dots: [$('#ai-dot')], ask: text => { send(text); } });

portals = createPortals(stage, {
  look: site.store.get(),
  onRespond: item => { if (!drill) respond.start(item); }, // a click while auto-run plays
  onDrill: item => { picked = item; if (!drill) runDrill(); },
  onPick: item => {
    if (drill) return;
    director.say('HOST', `${item.city}: ${item.nurses} NURSE${item.nurses > 1 ? 's' : ''} online right now. Press Simulate to see what happens when a wristband here calls for help.`);
    director.apply({ op: 'write', target: 'ticker', text: `PORTAL · ${item.city.toUpperCase()} · ${item.nurses} NURSES ONLINE · SIMULATION` });
    picked = item;
  },
});
respond = createRespond({ stage, portals, director, voice, songs: site.songs, ask: text => director.ask(text, context()) });
site.store.subscribe(look => portals.setLook(look));
mountFit({ stage, dock, portals, store: site.store });
if (site.songs.button) $('#shuffle').after(site.songs.button); // the music lives in the bar here
if (import.meta.env.DEV) window.__net = { portals, respond, director, store: site.store, songs: site.songs }; // for checks in the browser only

// ── Talking: the voice button, and the arrow that opens the bar out for typing ──
const context = () => ({ ...vitals, incident: drill?.incident?.status ?? 'none', view: respond.on ? 'map' : 'network' });
const extend = $('#extend');
function openTalk(on, focus = on) {
  dock.classList.toggle('is-open', on);
  extend.setAttribute('aria-expanded', String(on)); extend.setAttribute('aria-label', on ? 'Close the text box' : 'Type to the AIs');
  if (focus) setTimeout(() => $('#q').focus({ preventScroll: true }), 60); else if (!on && dock.contains(document.activeElement)) extend.focus({ preventScroll: true });
}
extend.addEventListener('click', () => openTalk(!dock.classList.contains('is-open')));
dock.addEventListener('keydown', e => { if (e.key === 'Escape' && dock.classList.contains('is-open')) { e.stopPropagation(); openTalk(false); } });
$('#mic').addEventListener('click', () => openTalk(true, false)); // what is heard shows in the box as it is said
function send(text) {
  if (!text.trim()) return;
  const me = document.createElement('div'); me.className = 'ai-line me'; me.textContent = text; log.append(me); log.scrollTop = log.scrollHeight;
  if (/drill|simulat|run.*alert/i.test(text) && !drill) { runDrill(); return; }
  voice.listen();
  director.ask(text, context());
}
$('#ask').addEventListener('submit', e => { e.preventDefault(); send($('#q').value); $('#q').value = ''; });
$('#chips').addEventListener('click', e => { if (e.target.matches('button')) send(e.target.textContent); });
attachVoice($('#mic'), $('#q'), send);

// ── Dock ──
$('#pause').addEventListener('click', e => { const p = portals.pause(); e.currentTarget.textContent = p ? '▶' : '❚❚'; e.currentTarget.setAttribute('aria-label', p ? 'Play the network' : 'Pause the network'); });
$('#full').addEventListener('click', () => (document.fullscreenElement ? document.exitFullscreen() : stage.requestFullscreen?.()));
const voiceBtn = $('#voice');
const voiceLabel = () => { voiceBtn.textContent = voice.on ? 'Voice on' : 'Voice off'; voiceBtn.setAttribute('aria-pressed', String(voice.on)); };
voiceLabel();
voiceBtn.addEventListener('click', () => { voice.toggle(); voiceLabel(); });
$('#shuffle').addEventListener('click', () => portals.shuffle());
$('#simulate').addEventListener('click', () => { if (!drill) runDrill(); });

// The one opening line, in the founder's words.
setTimeout(() => director.say('HOST', 'Welcome to my world. I can change anything or be anything on this site that you need me to be. Let’s try to help some people. And be grateful for what we do.'), 600);

// ── The overdose drill ──
const MEMBER = [620, 440];
const NURSES = [
  { id: 'N1', name: 'Dee', px: [400, 220] },
  { id: 'N2', name: 'Marcus', px: [840, 260] },
  { id: 'N3', name: 'Rosa', px: [800, 700] },
  { id: 'N4', name: 'Theo', px: [260, 740] },
];
const wait = ms => new Promise(r => setTimeout(r, ms));
const news = text => director.apply({ op: 'write', target: 'ticker', text });

async function runDrill() {
  if (respond.on) return;
  drill = { incident: null };
  Object.assign(vitals, { bpm: 38, spo2: 84 });
  const member = { id: 'M-207', at: toLatLng(MEMBER), sponsor: 'Sponsor: Aunt Lisa', familyAllowed: true, family: ['Brother: Kev'] };
  const nurses = NURSES.map(n => ({ id: n.id, onDuty: true, at: toLatLng(n.px) }));
  const step = (event, extra = {}) => { const r = advance(drill.incident, event, { now: Date.now(), ...extra }); drill.incident = r.incident; return r.actions ?? []; };
  const ack = n => step({ type: 'nurse_ack', nurse: n.id, verified: true, narcan: true, at: n.px });

  const why = await respond.ride({ place: picked?.city ?? 'Kensington, PA', nurse: 'Marcus T.', backup: 'Dee R.', story: async alive => {
    drill.incident = openIncident({ member, reading: { bpm: 44, breaths: 7, spo2: 89 }, now: Date.now() });
    step({ type: 'validate' });
    director.say('WATCH', 'Wristband M-207: heart rate falling, breaths slowing. Calling their phone to wake them.');
    await wait(3400); if (!alive()) return;
    // Code red: plain code decides who is alerted.
    const told = step({ type: 'wake_timeout' }, { nurses, member }).filter(a => a.role === 'nurse').map(a => a.to);
    director.say('DISPATCH', `No answer. Code red. Alerting the 3 nearest NURSEs (${told.join(', ')}), sponsor and family. Same moment.`);
    await wait(3400); if (!alive()) return;
    const first = ack(NURSES[1]); ack(NURSES[0]);
    director.say('DISPATCH', `Marcus and Dee confirmed: fingerprint ✓, Narcan ✓.${first.some(a => a.type === 'call_911') ? ' 911 has the location, the vitals and who is coming.' : ''}`);
    await wait(3000);
  } });
  if (why && drill.incident) { step({ type: 'nurse_arrived', nurse: 'N2' }); step({ type: 'resolved' }); }
  drill = null; picked = null;
  Object.assign(vitals, { bpm: 72, spo2: 98 });
  if (why === 'done') {
    director.say('HOST', 'Breathing on their own. EMS has them. That was a drill: every person and place here is simulated.');
    news('RESOLVED · MEMBER BREATHING · HANDED TO EMS · SIMULATION');
  } else news('3 AIs ON WATCH · NURSES ONLINE ACROSS THE U.S. · SIMULATION');
}
