// The founder's editor for the big ANON letters, on the dev server only. Pick one letter, several or all of them, then
// set their two colours and how much of each. Opened by "Edit ANON letters", or by clicking a letter itself.
// Changes are kept in this browser at once; "Save to site" writes them to src/map/anon-look.json for every visitor.
import './console-editor.css';
import { EQUALS, INITIALS, LETTERS, REST, cleanAnonLook } from '../map/anon-look.js';

const KEY = 'narcannet-anon-look';
const GROUPS = [['ANON', 0, 4], ['YMOUS', 4, EQUALS], ['Equals sign', EQUALS, INITIALS], ['First letters', INITIALS, REST], ['Network', REST, REST + 6], ['Of', REST + 6, REST + 7], ['Nurse’s', REST + 7, LETTERS.length]];
const NAMES = LETTERS.map((char, i) => {
  if (i === EQUALS) return 'Equals sign';
  if (i >= REST) return `${char} of ${i < REST + 6 ? 'Network' : i === REST + 6 ? 'Of' : 'Nurse’s'}`;
  return i < EQUALS ? `${char}, letter ${i + 1} of ANONYMOUS` : `${char} of ${['A', 'Network', 'Of', 'Nurse’s'][i - INITIALS]}`;
});

export function startAnonEditor(section, title) {
  if (!section || !title) return;
  const head = section.querySelector('.anon-head'), undo = [], picked = new Set(LETTERS.keys());
  let state = (() => { try { return cleanAnonLook(JSON.parse(localStorage.getItem(KEY)) ?? title.look()); } catch { return structuredClone(title.look()); } })();

  const panel = document.createElement('div');
  panel.className = 'se-panel ce-panel ae-panel';
  panel.hidden = true;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'ANON letter editor');
  panel.innerHTML = `
    <p class="se-title">ANON letters</p>
    <p class="se-picked" aria-live="polite">Pick letters here, or click them in the title. Shift and click adds one.</p>
    <fieldset><legend>Letters to change</legend>
      <div class="se-row"><button type="button" class="ce-button" data-pick="all">All letters</button><button type="button" class="ce-button" data-pick="none">None</button></div>
      ${GROUPS.map(([name, from, to]) => `<div class="ae-letters" role="group" aria-label="${name}"><button type="button" class="ae-group" data-from="${from}" data-to="${to}" title="Pick only these">${name}</button>${LETTERS.slice(from, to).map((char, i) => `<button type="button" class="ce-button ae-letter" data-letter="${from + i}" aria-pressed="true" aria-label="${NAMES[from + i]}">${char}</button>`).join('')}</div>`).join('')}
    </fieldset>
    <fieldset class="ae-inks"><legend>Colours</legend>
      <div class="se-row"><label><input type="color" data-ink="one"> Colour 1</label><label><input type="color" data-ink="two"> Colour 2</label><button type="button" class="ce-button ae-swap">Swap</button></div>
      <label class="ce-range"><span>Colour 1</span><input type="range" data-ink="share" min="0" max="100" aria-label="Share of small letters in colour 1"><output></output></label>
      <p class="ae-mix"></p>
    </fieldset>
    <div class="se-row"><button type="button" class="ce-button ae-replay">Spell ANONYMOUS again</button></div>
    <div class="se-row se-actions"><button type="button" class="se-done ae-save">Save to site</button><button type="button" class="ae-undo">Undo</button><button type="button" class="ae-reset">Reset all</button><button type="button" class="ae-side">Move panel</button><button type="button" class="ae-close">Close</button></div>`;
  document.body.append(panel);
  const opener = document.createElement('button');
  opener.type = 'button';
  opener.className = 'ce ce-button ae-open';
  opener.textContent = 'Edit ANON letters';
  opener.setAttribute('aria-expanded', 'false');
  section.querySelector('.network-stage').append(opener);

  const $ = s => panel.querySelector(s);
  const say = text => { $('.se-picked').textContent = text; };

  function fill() {
    panel.querySelectorAll('.ae-letter').forEach(b => b.setAttribute('aria-pressed', String(picked.has(+b.dataset.letter))));
    $('.ae-inks').disabled = !picked.size;
    $('.ae-undo').disabled = !undo.length;
    const chosen = [...picked].map(i => state.letters[i]), first = chosen[0];
    if (!first) { $('.ae-mix').textContent = 'Pick a letter first.'; return; }
    panel.querySelectorAll('[data-ink]').forEach(input => { input.value = String(first[input.dataset.ink]).toLowerCase(); });
    $('output').textContent = `${first.share}%`;
    const mixed = chosen.some(l => JSON.stringify(l) !== JSON.stringify(first));
    const most = first.share === 50 ? 'Half and half' : `Colour ${first.share > 50 ? 1 : 2} is dominant`;
    $('.ae-mix').textContent = mixed ? 'These letters differ. A change here goes on all of them.' : `${most}: ${first.share}% colour 1, ${100 - first.share}% colour 2.`;
  }
  const show = () => { title.setLook(state); fill(); };
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { say('This browser will not keep changes. Use Save to site.'); } };
  let before = null;
  const begin = () => { before ??= JSON.stringify(state); };
  function commit() {
    state = cleanAnonLook(state);
    if (before && before !== JSON.stringify(state)) { undo.push(before); if (undo.length > 60) undo.shift(); }
    before = null;
    keep(); show();
  }
  const change = edit => { for (const i of picked) Object.assign(state.letters[i], edit(state.letters[i])); };

  panel.querySelectorAll('[data-ink]').forEach(input => {
    const put = () => { begin(); change(() => ({ [input.dataset.ink]: input.type === 'range' ? +input.value : input.value })); };
    input.addEventListener('input', () => { put(); show(); });
    input.addEventListener('change', () => { put(); commit(); });
  });
  $('.ae-swap').addEventListener('click', () => { begin(); change(l => ({ one: l.two, two: l.one })); commit(); });

  // ---- picking
  function pick(letters, add = false) {
    if (!add) picked.clear();
    for (const i of letters) if (add && picked.has(i)) picked.delete(i); else picked.add(i);
    fill();
  }
  panel.querySelectorAll('.ae-letter').forEach(b => b.addEventListener('click', () => {
    // From "all picked", a first click means that letter alone.
    pick([+b.dataset.letter], picked.size < LETTERS.length);
  }));
  panel.querySelectorAll('.ae-group').forEach(b => b.addEventListener('click', () => pick(Array.from({ length: b.dataset.to - b.dataset.from }, (_, i) => +b.dataset.from + i))));
  panel.querySelectorAll('[data-pick]').forEach(b => b.addEventListener('click', () => pick(b.dataset.pick === 'all' ? LETTERS.keys() : [])));
  const under = e => title.letterAt(e.clientX, e.clientY);
  head.addEventListener('pointermove', e => { head.style.cursor = under(e) < 0 ? '' : 'pointer'; });
  head.addEventListener('click', e => {
    const letter = under(e);
    if (letter < 0) return;
    const add = e.shiftKey && !panel.hidden;
    open(true);
    pick([letter], add);
    say(`${NAMES[letter]}. Shift and click adds or drops a letter.`);
  });

  // ---- the panel
  function open(on) {
    panel.hidden = !on;
    opener.setAttribute('aria-expanded', String(on));
    if (on) fill();
  }
  const close = () => { open(false); opener.focus({ preventScroll: true }); };
  opener.addEventListener('click', () => { open(panel.hidden); if (!panel.hidden) $('[data-pick]').focus({ preventScroll: true }); });
  $('.ae-close').addEventListener('click', close);
  $('.ae-side').addEventListener('click', () => panel.classList.toggle('se-right'));
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  $('.ae-replay').addEventListener('click', () => title.replay());
  $('.ae-undo').addEventListener('click', () => { if (!undo.length) return; state = JSON.parse(undo.pop()); keep(); show(); say('Undone.'); });
  $('.ae-reset').addEventListener('click', () => { begin(); state = cleanAnonLook({}); commit(); say('Back to the original colours. Undo brings yours back.'); });
  $('.ae-save').addEventListener('click', async () => {
    try {
      const answer = await fetch('/__anon-look', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(state) });
      if (!answer.ok) throw new Error(await answer.text());
      say('Saved to src/map/anon-look.json. Visitors get these colours when the site is next published.');
    } catch (error) { say(`Not saved: ${error.message}. Check that the dev server is running, then try again.`); }
  });

  show();
}
