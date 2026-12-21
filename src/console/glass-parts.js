// The responder console's boxes as liquid glass, after the founder's numbered reference sheet:
//   1  Oxygen and Heart rate: big squares of thick clear glass (styles: console-glass.css).
//   2  "ANON says": a tall glass panel headed NarcanNET, with a frosted row for each of the three AIs to write in.
//   3  The three AIs' buttons, solid in each AI's colour, on top of their rows in 2; the AI that is speaking lights up.
//   4  Route: two glass bubbles, the nurse and the overdose, each with its distance or ETA.
//   5  READY2RESPOND: a dark panel of switches beside the thumbprint. The top one is Narcan doses; the bottom one
//      turns green once the thumbprint confirms the nurse is ready to respond.
// Everything here is added after what is already in each box, so the paint studio's saved edits keep their places.
// index.js tells this what ANON says (the "console-say" event) and how far along READY2RESPOND is (data-ready).

export const AIS = [
  { id: 'claude', name: 'CLAUDE', colour: '#FF7A1F' },
  { id: 'gpt', name: 'GPT', colour: '#22C55E' },
  { id: 'neon', name: 'NEON', colour: '#3B82F6' },
];

const el = (tag, attrs = {}, ...children) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  e.append(...children);
  return e;
};

/** Add the glass parts to the console `box`. `quiet` is the reduced-motion query. */
export function addGlassParts(box, { quiet }) {
  const $ = s => box.querySelector(s);
  const timers = new Set();
  const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); };

  // ---- 2: a row for each AI under the NarcanNET heading.
  // Each row is headed by its AI's button, filled with that AI's colour: the one pressed answers you next.
  const answer = $('.answer');
  let chosen = 0;
  const pills = AIS.map((ai, i) => {
    const b = el('button', { type: 'button', class: `ai-pill ai-${ai.id}`, style: `--ai:${ai.colour}`, 'aria-pressed': String(i === chosen) }, ai.name);
    b.addEventListener('click', () => { chosen = i; pills.forEach((p, k) => p.setAttribute('aria-pressed', String(k === i))); });
    return b;
  });
  const rows = AIS.map((ai, i) => el('div', { class: `ai-row ai-${ai.id}`, style: `--ai:${ai.colour}` }, pills[i], el('p', { class: 'ai-said' }, 'Standing by.')));
  answer?.append(el('div', { class: 'ai-head', 'aria-hidden': 'true' }, el('span', { class: 'ai-brand' }, 'NarcanNET'), el('span', { class: 'ai-dot' })),
    el('div', { class: 'ai-rows', role: 'group', 'aria-label': 'Which AI answers', 'aria-live': 'polite' }, ...rows),
    el('div', { class: 'ai-slide', 'aria-hidden': 'true' }, el('span', { class: 'ai-knob' }), el('span', { class: 'ai-arrows' }, '◂ ▸ ▸')));

  // ---- 3: the AIs' buttons sit on their rows above (the founder's sheet of 2026-12-13), not in Talk to ANON.

  // When ANON says something, the chosen AI's pill lights up and its row types the words out.
  let speaking = null;
  box.addEventListener('console-say', ({ detail: { text, you } }) => {
    if (you || !text) return;
    const i = chosen, row = rows[i].querySelector('.ai-said');
    pills.forEach((p, k) => p.classList.toggle('speaking', k === i));
    rows.forEach((r, k) => r.classList.toggle('speaking', k === i));
    const done = () => { pills[i].classList.remove('speaking'); rows[i].classList.remove('speaking'); };
    const mine = speaking = {};
    if (quiet.matches) { row.textContent = text; later(done, 1800); return; }
    let n = 0;
    const type = () => {
      if (speaking !== mine) return;
      n = Math.min(text.length, n + 2); row.textContent = text.slice(0, n);
      if (n < text.length) later(type, 22); else later(done, 900);
    };
    type();
  });

  // ---- 4: the nurse and the overdose, with how far each has to go.
  const nurse = el('span', { class: 'who-eta' }, '--'), od = el('span', { class: 'who-eta' }, '0.9 mi');
  $('.route')?.append(el('div', { class: 'who', role: 'group', 'aria-label': 'Nurse and overdose' },
    el('div', { class: 'who-spot who-nurse' }, el('span', { class: 'who-ball', 'aria-hidden': 'true' }, 'RN'), el('span', { class: 'who-name' }, 'Nurse'), nurse),
    el('div', { class: 'who-spot who-od' }, el('span', { class: 'who-ball', 'aria-hidden': 'true' }, 'OD'), el('span', { class: 'who-name' }, 'O.D.'), od)));
  const eta = $('.route-eta-value');
  const showEta = () => { nurse.textContent = eta?.textContent?.trim() && eta.textContent.trim() !== '--' ? eta.textContent.trim() : 'On call'; };
  if (eta) new MutationObserver(showEta).observe(eta, { childList: true, characterData: true, subtree: true });
  showEta();

  // ---- 5: the switches beside the thumbprint.
  const toggle = (label, on, extra = {}) => el('button', { type: 'button', role: 'switch', class: 'glass-switch', 'aria-checked': String(on), ...extra }, el('span', { class: 'switch-name' }, label), el('span', { class: 'switch-track', 'aria-hidden': 'true' }, el('span', { class: 'switch-knob' })));
  const doses = toggle('Narcan doses', true), confirmed = toggle('Ready2Respond', false, { 'aria-disabled': 'true', title: 'Turns green once your thumbprint is read' });
  doses.addEventListener('click', () => doses.setAttribute('aria-checked', String(doses.getAttribute('aria-checked') !== 'true')));
  $('.ready-body')?.append(el('div', { class: 'switches' }, doses, confirmed));
  const showReady = () => confirmed.setAttribute('aria-checked', String(box.dataset.ready === 'verified'));
  new MutationObserver(showReady).observe(box, { attributes: true, attributeFilter: ['data-ready'] });
  showReady();

  return { stop() { timers.forEach(clearTimeout); } };
}
