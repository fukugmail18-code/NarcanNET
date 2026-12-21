const FAILED = "That didn't go through. Nothing was saved. Please try again.";
const UNSURE = "We didn't hear back, so this may not have gone through. Please try again.";
const PATIENCE = 15_000;

const secure = url => {
  try { return new URL(url).protocol === 'https:' ? url : null; } catch { return null; }
};

function setupForm(form, url, { label, thanks }, send) {
  const button = form.querySelector('[type=submit]'), status = form.querySelector('[role=status]');
  const destination = secure(url);
  if (!destination) return; // The page already says "Opening soon".
  form.querySelector('fieldset').disabled = false;
  form.querySelector('.soon')?.remove();
  button.disabled = false;
  button.textContent = label;
  let busy = false;

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (busy || !form.reportValidity()) return;
    busy = true;
    status.textContent = 'Sending…';
    const waiting = new AbortController();
    let timer;
    const tooLong = new Promise((_, reject) => {
      timer = setTimeout(() => { reject(waiting); waiting.abort(); }, PATIENCE);
    });
    const body = JSON.stringify(Object.fromEntries(new FormData(form)));
    try {
      const reply = await Promise.race([tooLong, send(destination, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body, signal: waiting.signal,
      })]);
      if (!reply.ok) throw new Error(`Form destination answered ${reply.status}`);
      form.reset();
      status.textContent = thanks;
    } catch (error) {
      status.textContent = error === waiting ? UNSURE : FAILED;
    } finally {
      clearTimeout(timer);
      busy = false;
    }
  });
}

function setupGiving(root, { donateUrl, amounts }) {
  const button = root.querySelector('#donate'), picker = root.querySelector('#amounts'), url = secure(donateUrl);
  const first = amounts[Math.floor(amounts.length / 2)];
  picker.replaceChildren(...[...amounts, 'other'].map(amount => {
    const label = document.createElement('label'), input = document.createElement('input'), text = document.createElement('span');
    Object.assign(input, { type: 'radio', name: 'amount', value: String(amount), defaultChecked: amount === first });
    text.textContent = amount === 'other' ? 'Other' : `$${amount}`;
    label.append(input, text);
    // The founder's offer: $50 crossed out by hand in red, and $.99 written above it in baby blue.
    if (amount === 50) {
      label.classList.add('crossed');
      text.insertAdjacentHTML('beforeend', '<svg class="strike" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path d="M4 27 C 22 21, 40 24, 58 17 S 88 12, 97 9"/><path d="M8 30 C 30 25, 55 23, 94 14"/></svg>');
      label.insertAdjacentHTML('beforeend', '<span class="deal" aria-hidden="true">$.99</span>');
      text.setAttribute('aria-label', '$50, now $.99');
    }
    return label;
  }));
  if (!url) return;
  const name = () => {
    const amount = root.querySelector('[name=amount]:checked').value;
    const often = root.querySelector('[name=frequency]:checked').value === 'monthly' ? 'a month' : 'once';
    button.textContent = amount === 'other'
      ? `Choose an amount to give ${often === 'once' ? 'once' : 'monthly'}` : `Give $${amount} ${often}`;
  };
  button.disabled = false;
  root.querySelector('#giving').addEventListener('change', name);
  button.addEventListener('click', () => window.open(url, '_blank', 'noopener'));
  name();
}

function setupShare(root, siteUrl) {
  const button = root.querySelector('#share'), status = root.querySelector('#share-status');
  button.hidden = false;
  button.addEventListener('click', async () => {
    const url = secure(siteUrl) ?? location.href.split('#')[0];
    try {
      if (navigator.share) await navigator.share({ title: 'NarcanNet', text: 'It starts with one prescription.', url });
      else { await navigator.clipboard.writeText(url); status.textContent = 'Link copied.'; }
    } catch (error) {
      if (error.name !== 'AbortError') status.textContent = `Copy this link to share: ${url}`;
    }
  });
}

export function setupCampaign(root, settings, send = (...args) => fetch(...args)) {
  setupGiving(root, settings);
  setupForm(root.querySelector('#nurse-form'), settings.nurseFormUrl,
    { label: 'Join the N.U.R.S.E. list', thanks: "You're on the list. We'll write when training and signups open." }, send);
  setupForm(root.querySelector('#bracelet-form'), settings.braceletFormUrl,
    { label: 'Join the bracelet waitlist', thanks: "You're on the waitlist. We'll write when bracelets are ready." }, send);
  setupShare(root, settings.siteUrl);
}
