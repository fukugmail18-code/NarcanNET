// The console's boxes, brought over into the Ready2Respond scene: Oxygen and Heart rate on the left, the AI voices
// and the nurse's step by step directions on the right, all in glass over the jeep. They mirror the console live:
// the traces are copied from its own monitors every frame, the words from its own rows.

const COLOURS = ['#3EE6CF', '#89CFF0', '#FFD43B', '#FF7A1F', '#FF4FA8'];

export function addRespondBoxes(frame, consoleBox, { quiet }) {
  const layer = document.createElement('div');
  layer.className = 'r2r-boxes';
  layer.innerHTML = `
    <div class="r2r-side r2r-left">
      <section class="r2r-box r2r-vital" data-kind="spo2"><span class="r2r-lens"></span><h3>Oxygen <small>SpO₂ %</small></h3><p class="r2r-num">--</p><canvas></canvas><p class="r2r-state"></p></section>
      <section class="r2r-box r2r-vital" data-kind="bpm"><span class="r2r-lens"></span><h3>Heart rate <small>BPM</small></h3><p class="r2r-num">--</p><canvas></canvas><p class="r2r-state"></p></section>
    </div>
    <div class="r2r-side r2r-right">
      <section class="r2r-box r2r-voices"><span class="r2r-lens"></span><h3>AI voice</h3><div class="r2r-rows"></div></section>
      <section class="r2r-box r2r-steps"><span class="r2r-lens"></span><h3>Nurse · step by step</h3><ol></ol></section>
    </div>`;
  frame.append(layer);
  const vitals = [...layer.querySelectorAll('.r2r-vital')].map(el => ({ el, from: consoleBox.querySelector(`.vital.${el.dataset.kind}`) }));
  const rows = layer.querySelector('.r2r-rows'), steps = layer.querySelector('.r2r-steps ol');

  function copy() {
    for (const { el, from } of vitals) {
      if (!from) continue;
      el.querySelector('.r2r-num').textContent = from.querySelector('.vital-num')?.textContent ?? '--';
      el.querySelector('.r2r-state').textContent = from.querySelector('.vital-state')?.textContent ?? '';
      el.classList.toggle('out', from.classList.contains('out'));
      const source = from.querySelector('.vital-trace'), to = el.querySelector('canvas');
      if (!source?.width) continue;
      const w = to.clientWidth, h = to.clientHeight;
      if (to.width !== Math.round(w * 2)) { to.width = Math.round(w * 2); to.height = Math.round(h * 2); }
      const g = to.getContext('2d');
      g.clearRect(0, 0, to.width, to.height);
      g.drawImage(source, 0, 0, to.width, to.height);
    }
    const said = [...consoleBox.querySelectorAll('.ai-row')].map(r => [r.className, r.querySelector('.ai-pill')?.textContent ?? '', r.querySelector('.ai-said')?.textContent]);
    const html = said.map(([cls, name, text]) => `<p class="${cls}"><strong>${name}</strong>${text ?? ''}</p>`).join('');
    if (rows.innerHTML !== html) rows.innerHTML = html;
    const list = [...consoleBox.querySelectorAll('.route-steps li')];
    const stepHtml = list.map((li, i) => `<li class="${li.className}" style="--step:${COLOURS[i % COLOURS.length]}">${li.textContent}</li>`).join('');
    if (steps.innerHTML !== stepHtml) steps.innerHTML = stepHtml;
  }
  let raf = 0, slow = 0;
  const loop = () => { copy(); raf = requestAnimationFrame(loop); };
  if (quiet) { copy(); slow = setInterval(copy, 500); } else loop();
  return () => { cancelAnimationFrame(raf); clearInterval(slow); layer.remove(); };
}
