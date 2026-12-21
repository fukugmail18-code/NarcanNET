import '@fontsource-variable/bricolage-grotesque';
import '@fontsource/sedgwick-ave-display';
import '@fontsource/big-shoulders-stencil-display/700';
import './net.css';
import './search.css';
import { scramble } from './director.js';
import { bootSite } from './site.js';
import { SKIN_CSS, textureAt } from './look.js';
import { ART } from './art.js';
import { LOCAL, scoreLocal, relatedLocal, WAY_OFF } from './search-index.js';

/**
 * Search, three at a time. Every result is a card with its own look and its own entrance, picked from its address,
 * so the same page always looks the same. "Gimme more" deals a fresh three. Choose one: the page itself opens in a
 * box here, and four results like it line up beside it. Choose again to keep going.
 *
 * Live results come from /api/search (Sonnet searches, Opus orders). Without server keys, a local index answers.
 */

const site = bootSite('search');
if (import.meta.env.DEV) window.__net = { store: site.store, songs: site.songs }; // for checks in the browser only
const $ = s => document.querySelector(s);
const trio = $('#trio'), four = $('#four'), chosenBox = $('#chosen');
const sx = $('#sx');

let state = { q: '', pool: [], seen: new Set(), page: 0, live: false, mode: 'idle', chosen: null, related: [], relatedSeen: new Set() };

async function fetchResults(q, page = 0, related = null) {
  try {
    const res = await fetch('/api/search', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ q, page, related }) });
    if (!res.ok) throw new Error(String(res.status));
    const { results } = await res.json();
    if (!results?.length) throw new Error('empty');
    return { list: results, live: true };
  } catch {
    return { list: related ? relatedLocal(related, LOCAL) : page ? [] : scoreLocal(q), live: false };
  }
}

// ── How each result looks ──
const host = url => { try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return url; } };
const hash = s => [...s].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 2166136261);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const VARIANTS = ['poster', 'ticket', 'lens', 'slab', 'glass', 'thread'];
const ENTRANCES = ['deal', 'flip', 'rise', 'unfold', 'iris', 'swing'];
const EMBLEMS = [...ART, 'texture'];
const HUES = ['#ff8a1f', '#ffb02e', '#b9e6ff', '#ff4d9a', '#a58bff', '#ff6b3d', '#e8c66b', '#5dffb4'];

export function styleOf(url) {
  const h = hash(host(url));
  const c = [HUES[h % 8], HUES[(h >>> 3) % 8], HUES[(h >>> 6) % 8]];
  const emblem = EMBLEMS[(h >>> 9) % EMBLEMS.length];
  return {
    variant: VARIANTS[h % VARIANTS.length],
    entrance: ENTRANCES[(h >>> 4) % ENTRANCES.length],
    color: c[0],
    art: emblem === 'texture' ? `url(/textures/t${String(textureAt(h >>> 12)).padStart(2, '0')}.webp) center / cover` : SKIN_CSS[emblem](c, (h >>> 13) % 4),
    tilt: ((h >>> 14) % 7) - 3,
  };
}

/** Cards shown together never share a look or an entrance: a clash moves on to the next free one. */
function distinct(st, used) {
  if (!used) return st;
  const free = (list, v, seen) => { let i = list.indexOf(v); for (let n = 0; n < list.length && seen.has(list[i]); n++) i = (i + 1) % list.length; seen.add(list[i]); return list[i]; };
  return { ...st, variant: free(VARIANTS, st.variant, used.v), entrance: free(ENTRANCES, st.entrance, used.e) };
}

function card(r, k, { size = 'n', used } = {}) {
  const domain = r.domain || host(r.url), st = distinct(styleOf(`https://${domain}`), used);
  const a = document.createElement('article');
  a.className = `res v-${st.variant} e-${st.entrance} s-${size}`;
  a.style.setProperty('--c', st.color);
  a.style.setProperty('--art', st.art);
  a.style.setProperty('--k', k);
  a.style.setProperty('--tilt', `${st.tilt}deg`);
  a.tabIndex = 0;
  a.setAttribute('role', 'button');
  a.setAttribute('aria-label', `${r.title}. Show this and four like it`);
  a.innerHTML = `
    <div class="res-art" aria-hidden="true"><span class="res-num">${String(k + 1).padStart(2, '0')}</span></div>
    <div class="res-body">
      <p class="res-dom"><img alt="" src="https://${esc(domain)}/favicon.ico" onerror="this.remove()" />${esc(domain)}</p>
      <h2 class="res-title">${esc(r.title)}</h2>
      <p class="res-blurb">${esc(r.blurb || '')}</p>
    </div>`;
  a.addEventListener('click', () => choose(r));
  a.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(r); } });
  return a;
}

/** Old cards leave (each its own way), then the new ones come in. */
async function swapCards(box, list, opts) {
  const old = [...box.children];
  old.forEach((el, k) => { el.style.setProperty('--k', k); el.classList.add('leaving'); });
  if (old.length) await wait(380 + old.length * 60);
  const used = { v: new Set(), e: new Set() };
  box.replaceChildren(...list.map((r, k) => card(r, k, { ...opts, used })));
}

const nextFrom = (pool, seen, n) => {
  const out = pool.filter(r => !seen.has(r.url)).slice(0, n);
  out.forEach(r => seen.add(r.url));
  return out;
};

async function deal() {
  let three = nextFrom(state.pool, state.seen, 3);
  if (three.length < 3 && state.live) {
    const q = state.q;
    const { list } = await fetchResults(q, state.page + 1);
    if (state.q !== q) return;
    state.page += 1;
    state.pool.push(...list.filter(r => !state.pool.some(p => p.url === r.url)));
    three = [...three, ...nextFrom(state.pool, state.seen, 3 - three.length)];
  }
  if (!three.length) { $('#source').textContent = 'That is everything for this search. Try Way off, or say it another way.'; $('#more').disabled = true; return; }
  await swapCards(trio, three);
  $('#more').disabled = false;
}

function setMode(mode) {
  state.mode = mode;
  sx.dataset.mode = mode;
  $('#trio').hidden = mode !== 'trio';
  $('#split').hidden = mode !== 'split';
  $('#suggest').hidden = mode !== 'off';
  $('#controls').hidden = mode === 'idle';
  $('#more').textContent = mode === 'split' ? 'Gimme 4 more' : 'Gimme more';
}

async function run(q) {
  q = q.trim(); if (!q) return;
  closePage();
  state = { q, pool: [], seen: new Set(), page: 0, live: false, mode: 'trio', chosen: null, related: [], relatedSeen: new Set() };
  $('#form').classList.remove('is-off');
  $('#q').placeholder = 'Search anything…';
  setMode('trio');
  trio.innerHTML = '<div class="res-skel"></div><div class="res-skel"></div><div class="res-skel"></div>';
  $('#source').textContent = 'Searching…';
  const { list, live } = await fetchResults(q, 0);
  if (state.q !== q) return;
  state.pool = list; state.live = live;
  trio.innerHTML = '';
  $('#source').textContent = live ? 'Live web results.' : 'Live web search is not available right now. These are trusted pages, plus buttons that carry the search to the open web.';
  scramble($('[data-ai="ticker"]'), `“${q.toUpperCase().slice(0, 36)}” · 3 AT A TIME`);
  await deal();
}

/** A result was chosen: it takes half the stage; four like it fill the other half. */
async function choose(r) {
  state.chosen = r;
  state.relatedSeen = new Set([r.url, ...state.seen]);
  const domain = r.domain || host(r.url), st = styleOf(`https://${domain}`);
  setMode('split');
  chosenBox.style.setProperty('--c', st.color);
  chosenBox.style.setProperty('--art', st.art);
  chosenBox.className = 'sx-chosen';
  chosenBox.innerHTML = `
    <div class="ch-bar">
      <button type="button" id="back3" aria-label="Back to three">◀</button>
      <p class="res-dom"><img alt="" src="https://${esc(domain)}/favicon.ico" onerror="this.remove()" /><span>${esc(domain)}</span></p>
      <h2>${esc(r.title)}</h2>
      <button type="button" id="wide" aria-pressed="false" aria-label="Make the page larger">⤢</button>
    </div>
    <div class="ch-page is-loading"><div class="ch-art" aria-hidden="true"></div><p class="ch-note" role="status">Opening ${esc(domain)}…</p></div>`;
  chosenBox.querySelector('#back3').addEventListener('click', () => { closePage(); setMode('trio'); });
  chosenBox.querySelector('#wide').addEventListener('click', e => { const on = $('#split').classList.toggle('is-wide'); e.currentTarget.setAttribute('aria-pressed', String(on)); e.currentTarget.textContent = on ? '⤡' : '⤢'; });
  $('#split').classList.remove('is-wide');
  showPage(r);
  chosenBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
  $('#related-label').textContent = `Four more like “${r.title.slice(0, 40)}”`;
  four.innerHTML = '<div class="res-skel"></div><div class="res-skel"></div><div class="res-skel"></div><div class="res-skel"></div>';
  const q = state.q;
  const { list } = await fetchResults(r.title, 0, r);
  if (state.q !== q || state.chosen !== r) return;
  state.related = list.filter(x => x.url !== r.url);
  four.innerHTML = '';
  await dealFour();
}

const closePage = () => { chosenBox.querySelector('iframe')?.remove(); }; // stops anything it was playing
/** Put the page itself in the box: the live page where the site allows it, otherwise a copy to read. */
async function showPage(r) {
  const box = chosenBox.querySelector('.ch-page'), note = box.querySelector('.ch-note');
  let how = { mode: 'none' };
  try {
    const res = await fetch('/api/frame', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ url: r.url }) });
    if (res.ok) how = await res.json();
  } catch { /* no server here: say so below */ }
  if (state.chosen !== r || !box.isConnected) return;
  if (how.mode === 'none') { box.classList.remove('is-loading'); note.innerHTML = `<b>${esc(r.title)}</b>${esc(r.blurb || '')}<em>This page cannot be shown inside the box.</em><a class="big-btn" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">Open it on its own ↗</a>`; return; }
  const f = document.createElement('iframe');
  f.title = r.title; f.referrerPolicy = 'no-referrer';
  // A live page keeps its own origin, which is never this one. A copy gets none at all, and no scripts.
  f.setAttribute('sandbox', how.mode === 'live' ? 'allow-scripts allow-same-origin allow-forms allow-popups' : '');
  f.addEventListener('load', () => box.classList.remove('is-loading'), { once: true });
  setTimeout(() => box.classList.remove('is-loading'), 6000);
  f.src = how.src; box.append(f);
}

async function dealFour() {
  let next = nextFrom(state.related, state.relatedSeen, 4);
  if (next.length < 4) {
    // Run out: borrow from the main results, then from the local index, so the grid is always full.
    next = [...next, ...nextFrom([...state.pool, ...relatedLocal(state.chosen, LOCAL)], state.relatedSeen, 4 - next.length)];
  }
  await swapCards(four, next, { size: 's' });
}

$('#form').addEventListener('submit', e => { e.preventDefault(); run($('#q').value); });
$('#more').addEventListener('click', () => (state.mode === 'split' ? dealFour() : deal()));
$('#close').addEventListener('click', async () => {
  closePage();
  await swapCards(trio, []); four.innerHTML = '';
  setMode('idle'); $('#source').textContent = ''; $('#q').focus();
});
$('#wayoff').addEventListener('click', () => {
  closePage();
  const q = state.q;
  const variants = q ? [`${q} explained simply`, `${q} near me`, `what is ${q}`] : [];
  $('#chips').replaceChildren(...[...variants, ...WAY_OFF].slice(0, 9).map((s, k) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip-btn'; b.style.setProperty('--k', k); b.style.setProperty('--c', styleOf(`https://${s}`).color);
    b.textContent = s;
    b.addEventListener('click', () => { $('#q').value = s; run(s); });
    return b;
  }));
  setMode('off');
  $('#form').classList.add('is-off');
  $('#q').value = ''; $('#q').placeholder = 'Say it another way…'; $('#q').focus();
  $('#source').textContent = 'Pick one, or rephrase.';
});

const pre = new URLSearchParams(location.search).get('q');
if (pre) { $('#q').value = pre; run(pre); }

const wait = ms => new Promise(r => setTimeout(r, ms));
