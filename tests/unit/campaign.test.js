import { readFileSync } from 'node:fs';
import { setupCampaign } from '../../src/campaign.js';
import { settings as shipped } from '../../src/settings.js';

const html = readFileSync('classic.html', 'utf8'); // the original site, kept beside the new landing page
const FAILED = "That didn't go through. Nothing was saved. Please try again.";
const ready = { ...shipped, donateUrl: 'https://give.example/narcannet', nurseFormUrl: 'https://forms.example/nurse', braceletFormUrl: 'https://forms.example/bracelet' };
const $ = s => document.querySelector(s);
const settle = () => new Promise(r => setTimeout(r));

function start(settings, send = vi.fn(async () => ({ ok: true }))) {
  document.body.innerHTML = new DOMParser().parseFromString(html, 'text/html').body.innerHTML;
  setupCampaign(document, settings, send);
  return send;
}
function fillNurse() {
  $('#nurse-form [name=name]').value = 'Sam Rivera';
  $('#nurse-form [name=email]').value = 'sam@example.com';
  $('#nurse-form [name=zip]').value = '02139';
  $('#nurse-form [name=role][value=both]').checked = true;
}
const submit = id => $(id).dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));

test('ships with nothing connected', () => {
  expect(shipped).toEqual({ donateUrl: null, nurseFormUrl: null, braceletFormUrl: null, amounts: [10, 25, 50], siteUrl: null, founderName: null });
});

test('every action says "Opening soon" until it is connected', () => {
  const send = start(shipped);
  const actions = ['#donate', '#nurse-form [type=submit]', '#bracelet-form [type=submit]'].map($);
  for (const a of actions) { expect(a.textContent).toBe('Opening soon'); expect(a.disabled).toBe(true); }
  fillNurse(); submit('#nurse-form');
  expect(send).not.toHaveBeenCalled();
});

test.each(['http://forms.example/x', 'javascript:alert(1)', 'not a link'])('refuses the destination %s', url => {
  start({ ...ready, nurseFormUrl: url, donateUrl: url });
  expect($('#nurse-form [type=submit]').disabled).toBe(true);
  expect($('#donate').disabled).toBe(true);
});

test('a double submit sends one request, as JSON', async () => {
  const send = start(ready);
  fillNurse(); submit('#nurse-form'); submit('#nurse-form');
  await settle();
  expect(send).toHaveBeenCalledTimes(1);
  const [url, options] = send.mock.calls[0];
  expect(url).toBe('https://forms.example/nurse');
  expect(options.method).toBe('POST');
  expect(JSON.parse(options.body)).toEqual({ name: 'Sam Rivera', email: 'sam@example.com', zip: '02139', role: 'both' });
  expect($('#nurse-form [role=status]').textContent).toMatch(/on the list/);
});

test.each([
  ['a refusal', async () => ({ ok: false, status: 500 })],
  ['a lost connection', async () => { throw new TypeError('offline'); }],
])('%s keeps what was typed and allows another try', async (_, reply) => {
  const send = start(ready, vi.fn(reply));
  fillNurse(); submit('#nurse-form');
  await settle();
  expect($('#nurse-form [role=status]').textContent).toBe(FAILED);
  expect($('#nurse-form [name=name]').value).toBe('Sam Rivera');
  submit('#nurse-form');
  expect(send).toHaveBeenCalledTimes(2);
});

test('a destination that never answers frees the form, without claiming to know the result', async () => {
  vi.useFakeTimers();
  const send = start(ready, vi.fn(() => new Promise(() => {})));
  fillNurse(); submit('#nurse-form');
  await vi.advanceTimersByTimeAsync(20_000);
  vi.useRealTimers();
  expect($('#nurse-form [role=status]').textContent).toBe("We didn't hear back, so this may not have gone through. Please try again.");
  expect($('#nurse-form [name=name]').value).toBe('Sam Rivera');
  expect(send.mock.calls[0][1].signal.aborted).toBe(true);
  submit('#nurse-form');
  expect(send).toHaveBeenCalledTimes(2);
});

test.each(['2139', 'abcde', '021390'])('ZIP code %s is not sent', zip => {
  const send = start(ready);
  fillNurse(); $('#nurse-form [name=zip]').value = zip; submit('#nurse-form');
  expect(send).not.toHaveBeenCalled();
});

test('the bracelet form asks only about the sponsor', () => {
  start(ready);
  expect([...$('#bracelet-form').elements].filter(e => e.name).map(e => e.name)).toEqual(['name', 'email']);
});

test('giving starts monthly, shows the choice, and opens the provider unchanged', () => {
  start(ready);
  const open = vi.spyOn(window, 'open').mockImplementation(() => null);
  expect($('[name=frequency][value=monthly]').checked).toBe(true);
  expect([...document.querySelectorAll('#amounts input')].map(i => i.value)).toEqual(['10', '25', '50', 'other']);
  expect($('#donate').textContent).toBe('Give $25 a month');
  $('[name=frequency][value=once]').click(); $('#amounts [value="50"]').click();
  expect($('#donate').textContent).toBe('Give $50 once');
  $('#amounts [value=other]').click();
  expect($('#donate').textContent).toBe('Choose an amount to give once');
  $('#donate').click();
  expect(open).toHaveBeenCalledWith('https://give.example/narcannet', '_blank', 'noopener');
});

test('the safety notice sits with the network, the bracelet and the footer', () => {
  start(shipped);
  for (const place of ['#how', '#bracelet', 'footer'])
    expect($(place).textContent).toContain('NarcanNet is not live. In an emergency, call 911.');
  for (const place of ['#what', '#nurse'])
    expect($(place).textContent).toContain('Narcan Urgent Response System Educator');
});

test('words we never use are absent', () => {
  expect(html).not.toMatch(/junkie|tax-deductible/i);
  // Volunteers are N.U.R.S.E's, not nurses. The one exception is the ANON tagline, "A Network Of Nurse's",
  // which the founder asked for by name; it turns into "User's" as you watch.
  const text = html.replace('<b class="initial">N</b>urse&rsquo;s', ' ');
  expect(text.replace(/<[^>]+>/g, ' ')).not.toMatch(/\bnurses?\b/i);
});
