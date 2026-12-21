import '@fontsource-variable/bricolage-grotesque';
import '@fontsource/sedgwick-ave-display';
import '@fontsource/big-shoulders-stencil-display/700';
import './net.css';
import './lookout.css';
import { createDirector } from './director.js';
import { createMonitor } from './vitals.js';
import { attachVoice, liquidVoice } from './ui.js';
import { toLatLng } from './citymap.js';
import { openIncident, advance, NARCAN_STEPS, RULES } from './incident.js';
import { bootSite } from './site.js';
import { createVoice } from './voice.js';
import { openR2R, warmR2R } from './r2r.js';
import { createScanner } from './scanner.js';

const { songs } = bootSite('lookout');

const $ = s => document.querySelector(s);
const log = $('#log');
const liquid = liquidVoice($('#liquid'));
const voice = createVoice();
let drive = null; // the film and map, while they are open
const director = createDirector({ log, liquid, onSay: (agent, text) => { if (drive) { drive.caption(agent, text); voice.say(agent, text); } } });

// ── Tabs: NURSE / Member ──
const monitors = {};
document.querySelectorAll('[data-view]').forEach(tab => tab.addEventListener('click', () => {
  document.querySelectorAll('[data-view]').forEach(t => t.setAttribute('aria-selected', String(t === tab)));
  $('#nurse').hidden = tab.dataset.view !== 'nurse';
  $('#member').hidden = tab.dataset.view !== 'member';
  if (tab.dataset.view === 'member' && !monitors.me) {
    monitors.me = [createMonitor($('#me-bpm canvas'), { kind: 'bpm' }), createMonitor($('#me-spo2 canvas'), { kind: 'spo2', color: '#b9e6ff' })];
    monitors.me[0].set(76);
    setInterval(() => { $('#me-bpm b').textContent = monitors.me[0].value; $('#me-spo2 b').textContent = `${monitors.me[1].value}%`; }, 300);
  }
}));

// ── READY2RESPOND: a practice fingerprint scan (no passkey, nothing stored) + Narcan on hand ──
// Before real alerts go out, a real check-in must prove who the NURSE is; this scan does not.
const ready = { verified: false, narcan: false };
const thumbState = $('#thumb-state');
const scanner = createScanner($('#thumb'));

function renderReady() {
  const ok = ready.verified && ready.narcan;
  $('.tile.ready').classList.toggle('is-ready', ok);
  thumbState.textContent = ok ? 'READY · checked in until midnight' : ready.verified ? 'Fingerprint ✓ · tick the Narcan box' : ready.narcan ? 'Narcan ✓ · now your fingerprint' : 'Not checked in';
  if (ok && going) { going = false; $('#accept').click(); return; } // they had already said yes
  if (ok) {
    director.say('DISPATCH', 'You’re on the net for today. If someone near you stops breathing, I’ll send you.');
    director.apply({ op: 'write', target: 'ticker', text: 'NURSE READY · ON THE NET UNTIL MIDNIGHT · SIMULATION' });
  }
}
$('#narcan').addEventListener('change', e => { ready.narcan = e.target.checked; renderReady(); });
$('#thumb').addEventListener('click', async () => {
  if (ready.verified || !await scanner.scan()) return;
  ready.verified = true;
  renderReady();
});

// ── Practice alert, driven by the same engine as the real thing ──
const ME = [840, 260], MEMBER = [620, 440];
const NURSES = [
  { id: 'YOU', onDuty: true, at: toLatLng(ME) },
  { id: 'N1', onDuty: true, at: toLatLng([400, 220]) },
  { id: 'N3', onDuty: true, at: toLatLng([800, 700]) },
];
let incident = null, memberMonitors = null, countdown = null, reading = 0, going = false;

$('#drill').addEventListener('click', () => {
  warmR2R(); going = false; $('#accept-state').textContent = '';
  const member = { id: 'M-207', at: toLatLng(MEMBER), sponsor: 'S', familyAllowed: true, family: ['F'] };
  incident = openIncident({ member, reading: { bpm: 38, breaths: 6, spo2: 84 }, now: Date.now() });
  incident = advance(incident, { type: 'validate' }).incident;
  const { incident: next, actions } = advance(incident, { type: 'wake_timeout' }, { nurses: NURSES, member });
  incident = next;
  const mine = actions.find(a => a.to === 'YOU');
  $('#a-dist').textContent = `${mine.miles.toFixed(1)} mi`;
  $('#idle').hidden = true;
  $('#alert').hidden = false;
  $('#member-vitals').hidden = false;
  memberMonitors ??= [createMonitor($('#lk-bpm canvas'), { kind: 'bpm', color: '#ff4d2e' }), createMonitor($('#lk-spo2 canvas'), { kind: 'spo2', color: '#b9e6ff' })];
  memberMonitors[0].set(38); memberMonitors[1].set(84);
  clearInterval(reading); clearInterval(countdown);
  reading = setInterval(() => { $('#lk-bpm b').textContent = memberMonitors[0].value; $('#lk-spo2 b').textContent = `${memberMonitors[1].value}%`; }, 300);
  navigator.vibrate?.([300, 120, 300, 120, 600]);
  liquid('SOMEONE NEEDS YOU');
  director.say('DISPATCH', `M-207 didn’t answer their phone. You’re ${mine.miles.toFixed(1)} mi away, one of 3 NURSEs alerted. Can you go?`);
  director.apply({ op: 'write', target: 'ticker', text: 'ALERT · POSSIBLE OVERDOSE · 3 NURSES ASKED · PRACTICE' });
  let left = 60;
  countdown = setInterval(() => { left -= 1; $('#countdown').textContent = `${left}s to answer`; if (left <= 0) { clearInterval(countdown); decline(); } }, 1000);
});

$('#accept').addEventListener('click', async () => {
  if (!(ready.verified && ready.narcan)) {
    going = true;
    $('#accept-state').textContent = 'Tick the Narcan box and touch the scanner. You go the moment both are done.';
    document.querySelector('.tile.ready').scrollIntoView({ behavior: 'smooth', block: 'center' });
    director.apply({ op: 'pulse', target: 'ready' });
    return;
  }
  clearInterval(countdown);
  const r = advance(incident, { type: 'nurse_ack', nurse: 'YOU', verified: true, narcan: true, at: ME }, { now: Date.now() });
  incident = r.incident;
  if (!r.actions.some(a => a.type === 'approve')) { $('#accept-state').textContent = 'Two NURSEs are already going. You’re on standby. Thank you.'; return; }
  $('#accept-state').textContent = 'Approved. Go.';
  director.say('DISPATCH', 'Approved. Sending the route.');
  if (r.actions.some(a => a.type === 'call_911')) director.say('DISPATCH', '911 has the address, the vitals and your ETA.');
  ride();
});

function decline() {
  clearInterval(countdown); going = false;
  incident = advance(incident, { type: 'nurse_decline', nurse: 'YOU' }).incident;
  $('#alert').hidden = true; $('#idle').hidden = false;
  director.say('DISPATCH', 'No problem. The next nearest NURSE has it.');
}
$('#decline').addEventListener('click', decline);

// ── I'M GOING: straight into the jeep, half film and half map, then back here ──
async function ride() {
  voice.hold(true); songs?.hold(true);
  drive = openR2R({ city: 'Kensington, PA', nurse: 'You', backup: 'Marcus T.', voice, ask: text => director.ask(text, { page: 'lookout', ready: true, incident: incident?.status ?? 'none' }) });
  drive.caption('DISPATCH', 'Stay with me. I will call every turn.');
  const why = await drive.closed;
  drive = null; voice.hold(false); songs?.hold(false);
  $('#alert').hidden = true; $('#member-vitals').hidden = true; clearInterval(reading); $('#idle').hidden = false;
  incident = advance(advance(incident, { type: 'nurse_arrived', nurse: 'YOU' }).incident, { type: 'resolved' }).incident;
  if (why === 'done') { liquid('YOU DID IT'); director.say('HOST', 'Logged and handed to EMS. Take a breath. That was practice; when it’s real, this is exactly how it goes.'); }
  else director.say('HOST', 'Practice closed. Run it again whenever you like.');
  director.apply({ op: 'write', target: 'ticker', text: 'LOOKOUT · SIMULATION · NOTHING HERE CONTACTS ANYONE' });
}

// ── The Narcan steps on their own, one big step at a time ──
let step = 0;
$('#steps-practice').addEventListener('click', () => { $('#idle').hidden = true; $('#guide').hidden = false; step = 0; showStep(); });
function showStep() {
  $('#step-text').textContent = `${step + 1}. ${NARCAN_STEPS[step]}`;
  $('#step-bar').style.width = `${((step + 1) / NARCAN_STEPS.length) * 100}%`;
  if ('speechSynthesis' in window) { speechSynthesis.cancel(); speechSynthesis.speak(new SpeechSynthesisUtterance(NARCAN_STEPS[step])); }
}
$('#next-step').addEventListener('click', () => { step = Math.min(NARCAN_STEPS.length - 1, step + 1); showStep(); });
$('#done').addEventListener('click', () => {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  $('#guide').hidden = true; $('#idle').hidden = false;
});

// ── Member: check-in timer and spotter mode ──
let due = Date.now() + 4 * 3600e3;
setInterval(() => {
  const s = Math.max(0, Math.round((due - Date.now()) / 1000));
  $('#next-check').textContent = `Next check-in in ${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}, 1000);
$('#checkin').addEventListener('click', () => {
  due = Date.now() + 4 * 3600e3;
  director.say('WATCH', 'Got it. Glad you’re OK. Timer reset.');
});
$('#spotter').addEventListener('change', e => {
  $('#spotter-state').textContent = e.target.checked
    ? `On for 1 hour · alerts at ${RULES.bpmLow + 5} BPM / ${RULES.spo2Low + 2}% and a 15 s wake prompt`
    : 'Off';
  director.say('WATCH', e.target.checked ? 'I’m with you. If you go quiet, I call your phone first, then the net.' : 'Spotter off. Normal watch.');
});

// ── Chat ──
$('#ask').addEventListener('submit', e => {
  e.preventDefault();
  const text = $('#q').value.trim(); if (!text) return;
  $('#q').value = '';
  const me = document.createElement('div'); me.className = 'ai-line me'; me.textContent = text; log.append(me);
  director.ask(text, { page: 'lookout', ready: ready.verified && ready.narcan, incident: incident?.status ?? 'none' });
});
attachVoice($('#mic'), $('#q'), text => { $('#q').value = text; $('#ask').requestSubmit(); });

setTimeout(() => director.say('DISPATCH', 'This is your Lookout. Check in, then try a practice alert.'), 500);

// Dev server only: lets automated checks stand in for the fingerprint. Not in the built site.
if (import.meta.env.DEV) window.__lookout = { ready, renderReady };
