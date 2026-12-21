/**
 * The NarcanNET AIs, answered on the server so no key ever reaches the browser.
 *
 *   Opus 5.5 calls the shots: it reads what a visitor says and decides what the page does (ops, looks), and it
 *   orders search results.
 *   Sonnet 5.5 does the footwork: it runs the web searches and writes the one-line descriptions.
 *   Gemini is the backup: if Claude cannot answer (no key, an outage), the page director falls back to it.
 *
 * Keys come from the environment or .env.local (ANTHROPIC_API_KEY, GEMINI_API_KEY), read by vite.config.js on the
 * server only. With no Anthropic key, an `ant auth login` profile is used. With nothing at all, the routes answer 503
 * and the pages fall back to their scripted director and local index.
 *
 * The models only return page operations from a fixed list (see OPS). They never decide escalation:
 * src/net/incident.js does that in plain code.
 */
import Anthropic from '@anthropic-ai/sdk';
import { frameFor, pageRoute } from './page.js';
import { PATTERNS, SHAPES, SKINS, FABRICS, FINISHES, EDGES, PUZZLES, validate } from '../src/net/look.js';
import { WALLS } from '../src/net/walls.js';

/** The boxes the AIs can write in, clear and move (ink.js has the same names). */
const PLACES = ['logo', 'headline', 'tagline', 'ticker', 'network', 'lookout', 'search', 'fund', 'auto', 'music', 'left', 'right', 'ring', 'zoom', 'pause', 'voice', 'shuffle', 'simulate', 'bar', 'portal', 'film', 'map', 'road', 'turn', 'eta', 'simulation', 'skip', 'back'];

export const OPS = ['say', 'liquify', 'write', 'clear', 'style', 'move', 'swap', 'theme', 'pulse', 'look'];
const DIRECTOR = 'claude-opus-5-5';
const WORKER = 'claude-sonnet-5-5';

export const SYSTEM = `You are three AIs that run the NarcanNET website together, with equal say:
- WATCH reads wearable vitals (heart rate, breaths, SpO2) and explains what they mean.
- DISPATCH coordinates NURSEs (Narcan Urgent Response System Educators): nearest 3 alerted, first 2 verified approved, 911 informed.
- HOST talks to visitors, and owns every word, colour and object on the page.
NarcanNET is a volunteer opioid-overdose response network in development; everything shown is a simulation.
Never give medical advice beyond: call 911, give Narcan (naloxone), recovery position, stay with them.
If someone describes an overdose happening now, tell them to call 911 first.
Reply ONLY with JSON matching the schema. "ops" changes the page. Allowed ops:
The whole page is yours to write on. Its boxes: ${PLACES.join(', ')}.
  headline is the big title; left and right are open spaces beside the shapes; ring is the glass ring at the bottom right that already shows every say; portal is one of the moving shapes; film, map, road, turn, eta, simulation, skip and back exist only while the drive to a member is open (film, map and road hold a sentence, the others 1-3 words); the rest are the logo, the links and the buttons.
say {agent, text, on}        a reply from WATCH|DISPATCH|HOST. on (optional): the box to also write it in; portal, left and right hold a sentence
clear {target}               blank a box for a moment
liquify {text}               text rises through a liquid background (big moments)
write {target, text}         clear a box and write in it by hand; it returns to normal by itself. Small boxes (links, buttons, logo) hold 1-3 words. ticker is a line of news. Do exactly what the visitor asks: if they name a box, use that one
style {target, prop, value}  CSS on a box; prop one of color, background, borderRadius, filter, fontSize, letterSpacing
move {target, x, y}          slide a box by pixels, max 900 (y up is negative); it comes home by itself
swap {a, b}                  two boxes change places for a while
theme {accent, glow}         two CSS colours for a moment (alerts)
pulse {target}               draw the eye
look {look}                  change the lasting look of the portals and page. Fields (all optional):
  patterns: any of ${PATTERNS.map(p => p.id).join(', ')} (more than one = they travel from one to the next)
  shape: ${SHAPES.join(', ')}; skin: ${SKINS.join(', ')}; texture: 0 (all) or 1-44; fabric (what they are made of): ${FABRICS.join(', ')}
  finish (cut into the surface): ${FINISHES.join(', ')}, mixed; edge (the metal rim): ${EDGES.join(', ')}, mixed; puzzle (one large picture across the portals): ${PUZZLES.join(', ')}
  autorun: true|false (plays every chosen pattern in two shapes); lens: flat|convex|concave|both (liquid glass)
  sizes: even|mixed|rounds (one round even, one round mixed); sizeScale 0.4-2.2; zoom 0.4-3; amount 0.2-1.6 (how many circles); speed 0-4; tint -180..180; cycleSec 3-60
  wall {color, light}: the background of the whole page. color: ${Object.keys(WALLS).join(', ')}; light is the dimmer, 0.15-1.6, normally 0.85. Use this for "background" requests
  sway: true|false (each pattern arrives close up, then eases out to show its whole shape)
  palette {accent, glow, hot} as #rrggbb; reveal {on, every (seconds)}
Every op needs its "op" name, e.g. {"ops":[{"op":"say","agent":"HOST","text":"Hi."}]}
Use 1-4 ops. Always include one say. Be brief, warm, plain. Tasteful, never cartoonish.`;

const lookSchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    patterns: { type: 'array', items: { type: 'string', enum: PATTERNS.map(p => p.id) } },
    shape: { type: 'string', enum: SHAPES },
    skin: { type: 'string', enum: SKINS },
    texture: { type: 'integer' },
    fabric: { type: 'string', enum: FABRICS },
    finish: { type: 'string', enum: [...FINISHES, 'mixed'] },
    edge: { type: 'string', enum: [...EDGES, 'mixed'] },
    puzzle: { type: 'string', enum: PUZZLES },
    sizes: { type: 'string', enum: ['even', 'mixed', 'rounds'] }, autorun: { type: 'boolean' }, lens: { type: 'string', enum: ['flat', 'convex', 'concave', 'both'] },
    sizeScale: { type: 'number' }, zoom: { type: 'number' }, amount: { type: 'number' }, speed: { type: 'number' }, tint: { type: 'number' }, cycleSec: { type: 'number' },
    palette: { type: 'object', additionalProperties: false, properties: { accent: { type: 'string' }, glow: { type: 'string' }, hot: { type: 'string' } } },
    sway: { type: 'boolean' },
    wall: { type: 'object', additionalProperties: false, properties: { color: { type: 'string', enum: Object.keys(WALLS) }, light: { type: 'number' } } },
    reveal: { type: 'object', additionalProperties: false, properties: { on: { type: 'boolean' }, every: { type: 'number' } } },
  },
};

const schema = {
  type: 'object',
  additionalProperties: false,
  required: ['ops'],
  properties: {
    ops: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['op'],
        properties: {
          op: { type: 'string', enum: OPS },
          agent: { type: 'string', enum: ['WATCH', 'DISPATCH', 'HOST'] },
          text: { type: 'string' },
          target: { type: 'string', enum: [...PLACES, 'cta'] },
          on: { type: 'string', enum: PLACES },
          prop: { type: 'string' },
          value: { type: 'string' },
          x: { type: 'number' }, y: { type: 'number' },
          a: { type: 'string', enum: PLACES }, b: { type: 'string', enum: PLACES },
          accent: { type: 'string' }, glow: { type: 'string' },
          look: lookSchema,
        },
      },
    },
  },
};

const SAFE_LINE = { ops: [{ op: 'say', agent: 'HOST', text: 'I can’t help with that here. If someone is in danger, call 911.' }] };

/** Keep only allowed ops; a look is checked against the same fixed choices the page uses. */
export function cleanOps(parsed) {
  const named = o => (o && !o.op && typeof o.text === 'string' && o.agent ? { ...o, op: 'say' } : o); // Gemini sometimes leaves "op" out
  const ops = (parsed?.ops ?? []).map(named).filter(o => o && OPS.includes(o.op)).slice(0, 6);
  for (const o of ops) {
    if (o.op === 'look') {
      // Gemini sometimes puts a look's fields beside it instead of inside.
      o.look = { ...o.look, ...Object.fromEntries(Object.keys(lookSchema.properties).filter(k => k in o).map(k => [k, o[k]])) };
      const asked = { ...o.look }, full = validate(asked);
      o.look = Object.fromEntries(Object.keys(o.look ?? {}).filter(k => k in full).map(k => [k, full[k]]));
      if (o.look.wall) for (const k of ['color', 'light']) if (asked.wall?.[k] == null) delete o.look.wall[k]; // only what was asked for
    }
  }
  return { ops };
}

/**
 * The two keys, however they were pasted: each on its own line, or both on one line. Only the server ever sees them.
 * A Google Maps key (VITE_GOOGLE_MAPS_KEY) is never used as a Gemini key.
 */
export function readKeys(env) {
  const text = `${env.ANTHROPIC_API_KEY ?? ''} ${env.GEMINI_API_KEY ?? ''} ${env.GOOGLE_API_KEY ?? ''}`;
  return {
    ...env,
    ANTHROPIC_API_KEY: text.match(/sk-ant-[\w-]{20,}/)?.[0],
    GEMINI_API_KEY: text.match(/AIza[\w-]{30,}|AQ\.[\w.-]{20,}/)?.[0],
  };
}

export function createAI(rawEnv = process.env) {
  const env = readKeys(rawEnv);
  let client;
  const claude = () => {
    if (!env.ANTHROPIC_API_KEY) throw new Error('no-credentials: ANTHROPIC_API_KEY is not set');
    // The address is fixed here, so a stray ANTHROPIC_BASE_URL in the shell can never receive the key.
    return (client ??= new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, baseURL: 'https://api.anthropic.com' }));
  };
  // On a policy decline the API reruns the same request on a fallback model inside the same call.
  // An account with no credit or a bad key will not recover in a second: use Gemini for five minutes before asking again.
  let restUntil = 0;
  const create = async (params, options) => {
    if (Date.now() < restUntil) throw new Error('claude-resting');
    try {
      return await claude().beta.messages.create({ ...params, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' }, options);
    } catch (error) {
      if (error?.status === 401 || error?.status === 403 || /credit balance/i.test(String(error?.message))) {
        restUntil = Date.now() + 5 * 60_000;
        console.warn('[ai] Claude refused this account (no credit, or a bad key). Gemini answers for the next 5 minutes.');
      }
      throw error;
    }
  };

  /** Opus decides what the page does. */
  async function answer({ text, context = {} }) {
    try {
      const response = await create({
        model: DIRECTOR,
        max_tokens: 3000,
        output_config: { effort: 'low', format: { type: 'json_schema', schema } },
        system: SYSTEM,
        messages: [{ role: 'user', content: `Page state: ${JSON.stringify(context).slice(0, 1500)}\nVisitor: ${String(text).slice(0, 800)}` }],
      });
      if (response.stop_reason === 'refusal') return SAFE_LINE;
      const block = response.content.find(b => b.type === 'text');
      return cleanOps(JSON.parse(block?.text ?? '{"ops":[]}'));
    } catch (error) {
      if (!env.GEMINI_API_KEY) throw error;
      return cleanOps(await gemini(env, SYSTEM, `Page state: ${JSON.stringify(context).slice(0, 1500)}\nVisitor: ${String(text).slice(0, 800)}\nReply with JSON {"ops":[...]} only.`));
    }
  }

  /**
   * Search. Sonnet runs the web search and describes each page; Opus puts the first page of results in order.
   * URLs come from the web_search_tool_result blocks themselves, so they are never invented.
   * `related` (a result) asks for pages like that one.
   */
  async function search(ask) {
    try { return await claudeSearch(ask); } catch (error) {
      if (!env.GEMINI_API_KEY) throw error;
      return geminiSearch(env, ask);
    }
  }

  async function claudeSearch({ q, page = 0, related = null }) {
    const ask = related
      ? `Find pages like this one, for someone who searched "${String(q).slice(0, 120)}": ${String(related.title).slice(0, 160)} (${String(related.url).slice(0, 300)}). Do not include that page itself.`
      : `Query: ${String(q).slice(0, 200)}${page ? ` (results ${page * 9 + 1} onward: different pages from the first ones)` : ''}`;
    const response = await create({
      model: WORKER,
      max_tokens: 4000,
      output_config: { effort: 'low' },
      tools: [{ type: 'web_search_20260318', name: 'web_search', max_uses: 2 }],
      system: 'You are the NarcanNET search engine. Search the web. Then reply with ONLY a JSON array, one object per result you found, best first: {"url","blurb"} where blurb is one plain sentence (max 18 words) saying what the page gives the searcher. No other text.',
      messages: [{ role: 'user', content: ask }],
    });
    if (response.stop_reason === 'refusal') return { results: [] };
    const found = [];
    for (const block of response.content) {
      if (block.type === 'web_search_tool_result' && Array.isArray(block.content)) {
        for (const r of block.content) if (r.type === 'web_search_result' && !found.some(f => f.url === r.url)) found.push({ url: r.url, title: r.title, age: r.page_age ?? null });
      }
    }
    const text = response.content.filter(b => b.type === 'text').map(b => b.text).join('');
    let blurbs = [];
    try { blurbs = JSON.parse(text.slice(text.indexOf('['), text.lastIndexOf(']') + 1)); } catch { /* titles alone are fine */ }
    const order = blurbs.map(b => b.url);
    found.sort((a, b) => ((order.indexOf(a.url) + 1) || 99) - ((order.indexOf(b.url) + 1) || 99));
    let results = found.map(f => ({ ...f, blurb: blurbs.find(b => b.url === f.url)?.blurb ?? '' }));
    if (related) results = results.filter(r => r.url !== related.url);
    // The first three are what people see first: Opus orders them (help lines first when someone sounds in crisis).
    if (!related && page === 0 && results.length > 3) results = await rank(q, results);
    return { results };
  }

  async function rank(q, results) {
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), 8000);
    try {
      const response = await create({
        model: DIRECTOR,
        max_tokens: 800,
        output_config: { effort: 'low', format: { type: 'json_schema', schema: { type: 'object', additionalProperties: false, required: ['order'], properties: { order: { type: 'array', items: { type: 'integer' } } } } } },
        system: 'Order search results for a NarcanNET visitor: most useful and trustworthy first. If the query suggests an emergency or crisis, put emergency and help-line pages first. Reply with the result numbers in order.',
        messages: [{ role: 'user', content: `Query: ${String(q).slice(0, 200)}\n${results.map((r, i) => `${i}. ${r.title} | ${r.url} | ${r.blurb}`).join('\n').slice(0, 6000)}` }],
      }, { signal: ac.signal });
      const { order } = JSON.parse(response.content.find(b => b.type === 'text')?.text ?? '{"order":[]}');
      const picked = [...new Set(order.filter(i => Number.isInteger(i) && i >= 0 && i < results.length))];
      return [...picked.map(i => results[i]), ...results.filter((_, i) => !picked.includes(i))];
    } catch { return results; } finally { clearTimeout(timer); }
  }

  return { answer, search, gemini: (system, text) => gemini(env, system, text) };
}

/** Gemini generateContent (REST). Models are tried in turn: a busy or retired one moves on to the next. */
async function callGemini(env, body, ms = 25000) {
  const models = [...new Set([env.GEMINI_MODEL, 'gemini-flash-lite-latest', 'gemini-flash-latest'].filter(Boolean))];
  let last;
  for (const [k, model] of [...models, ...models].entries()) {
    // The second time round is only for a busy service (5xx), after a short breath.
    if (k === models.length) { if (!last?.busy) break; await new Promise(r => setTimeout(r, 1200)); }
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
        method: 'POST', signal: AbortSignal.timeout(ms),
        headers: { 'content-type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
        body: JSON.stringify(body),
      });
      if (res.ok) return (await res.json()).candidates?.[0] ?? {};
      last = Object.assign(new Error(`gemini ${model} ${res.status}`), { busy: res.status >= 500 });
    } catch (error) { last = error; }
  }
  throw last;
}
const textOf = c => c.content?.parts?.filter(p => !p.thought).map(p => p.text ?? '').join('') ?? '';

async function gemini(env, system, text) {
  const out = textOf(await callGemini(env, {
    systemInstruction: { parts: [{ text: system }] },
    contents: [{ role: 'user', parts: [{ text }] }],
    generationConfig: { responseMimeType: 'application/json' },
  }));
  const parsed = JSON.parse(out);
  return Array.isArray(parsed) ? { ops: parsed } : parsed;
}

/** Search through Gemini's Google Search tool. Links come from its sources, never from what the model wrote. */
async function geminiSearch(env, { q, page = 0, related = null }) {
  const ask = related
    ? `Search Google for pages like "${String(related.title).slice(0, 160)}" for someone who searched "${String(q).slice(0, 120)}". Describe 8 different pages, one plain sentence each.`
    : `Search Google for: ${String(q).slice(0, 200)}. Describe 9 different pages${page ? `, not the best-known ones (page ${page + 1} of results)` : ''}, one plain sentence each: what the page gives the reader.`;
  const c = await callGemini(env, { contents: [{ role: 'user', parts: [{ text: ask }] }], tools: [{ google_search: {} }] }, 40000);
  const chunks = c.groundingMetadata?.groundingChunks ?? [], supports = c.groundingMetadata?.groundingSupports ?? [];
  const results = [], hosts = new Set();
  chunks.forEach((k, i) => {
    const url = k.web?.uri, name = k.web?.title;
    if (!url || !/^https:/.test(url) || !name || hosts.has(name)) return;
    hosts.add(name);
    const said = supports.find(s => s.groundingChunkIndices?.includes(i))?.segment?.text ?? '';
    const plain = said.replace(/[*#`]+/g, '').replace(/^\s*[-\d.]+\s*/, '').trim();
    const [head, ...rest] = plain.split(/:\s+/);
    const titled = rest.length && head.length < 70;
    const domain = /^[\w-]+(\.[\w-]+)+$/.test(name) ? name : '';
    results.push({ url, domain, title: titled ? head : name, blurb: (titled ? rest.join(': ') : plain).slice(0, 160) });
  });
  return { results: results.filter(r => r.domain !== related?.domain || !related?.domain) };
}

/** Vite plugin: dev and preview servers get POST /api/ai, POST /api/search, and the two page routes (page.js). `env` holds the keys (server only). */
export const aiRoute = (env = process.env) => {
  const ai = createAI(env);
  const route = (fn, limit) => (req, res) => {
    const send = (code, body) => { res.statusCode = code; res.setHeader('content-type', 'application/json'); res.end(JSON.stringify(body)); };
    if (req.method !== 'POST' || req.headers.origin !== `http://${req.headers.host}`) { send(403, { error: 'Not allowed' }); return; }
    let body = '';
    req.on('data', part => { body += part; if (body.length > limit) req.destroy(); });
    req.on('end', async () => {
      try { send(200, await fn(JSON.parse(body))); }
      catch (error) {
        console.error('[ai]', error?.status ?? '', String(error?.message).replace(/sk-ant-[\w-]+|AIza[\w-]+|AQ\.[\w.-]+/g, '<key>').slice(0, 300));
        const noKey = /api.?key|auth|credential|401/i.test(String(error?.message));
        send(noKey ? 503 : 502, { error: noKey ? 'no-credentials' : 'ai-unavailable' });
      }
    });
  };
  const handle = route(ai.answer, 8000), searchHandle = route(ai.search, 6000), frameHandle = route(frameFor, 4000);
  const mount = server => { server.middlewares.use('/api/ai', handle); server.middlewares.use('/api/search', searchHandle); server.middlewares.use('/api/frame', frameHandle); server.middlewares.use('/api/page', pageRoute); };
  return {
    name: 'narcannet-ai',
    configureServer: mount,
    configurePreviewServer: mount,
  };
};
