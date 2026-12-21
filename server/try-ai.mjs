// Checks the live AI from the terminal: node server/try-ai.mjs   (never prints a key)
import { loadEnv } from 'vite';
import { createAI, readKeys } from './ai.js';
const env = loadEnv('development', process.cwd(), ''), k = readKeys(env);
console.log('Claude key:', k.ANTHROPIC_API_KEY ? 'found' : 'missing', '· Gemini key:', k.GEMINI_API_KEY ? 'found' : 'missing');
const ai = createAI(env);
const hide = s => String(s).replace(/sk-ant-[\w-]+|AIza[\w-]+|AQ\.[\w.-]+/g, '<key>').slice(0, 400);
for (const [name, run] of [
  ['Opus (page)', () => ai.answer({ text: 'Say hello in five words' })],
  ['Sonnet + Opus (search)', () => ai.search({ q: 'free narcan' })],
  ['Gemini (backup)', () => createAI({ GEMINI_API_KEY: k.GEMINI_API_KEY, ANTHROPIC_API_KEY: '' }).gemini('Reply with JSON {"ops":[{"op":"say","agent":"HOST","text":"hi"}]}', 'hello')],
]) {
  const t = Date.now();
  try { console.log(`${name}: OK ${((Date.now() - t) / 1000).toFixed(1)}s`, hide(JSON.stringify(await run())), `${((Date.now() - t) / 1000).toFixed(1)}s`); }
  catch (e) { console.log(`${name}: FAILED`, e?.status ?? '', hide(e?.message), `${((Date.now() - t) / 1000).toFixed(1)}s`); }
}
