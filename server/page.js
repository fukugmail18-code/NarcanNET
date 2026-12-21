/**
 * Showing a web page inside the search box.
 *
 *   POST /api/frame {url}   how to show it. Many sites allow being framed: then the box loads the real page. The rest
 *                           refuse, so the box loads a reading copy from this server instead.
 *   GET  /api/page?u&k      that copy: the page as it was served, without its scripts.
 *
 * The copy is untrusted. It has no scripts, and is sent with a policy that gives it an origin of its own and forbids
 * scripts, forms and frames, so it can never reach this site or what it has saved.
 *
 * The fetching can only be used for public web pages: http(s) on the usual ports, every address looked up is checked
 * and then used (so a name cannot point elsewhere a moment later), every redirect is checked again, and size and time
 * are limited. No cookies, keys or visitor details are sent. Links carry a signature made here, so other sites cannot
 * use this as an open relay. Runs on the dev and preview servers.
 */
import http from 'node:http';
import https from 'node:https';
import dns from 'node:dns';
import { BlockList, isIP } from 'node:net';
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { brotliDecompressSync, gunzipSync, inflateSync } from 'node:zlib';

const MAX_BYTES = 6_000_000, TIME = 12_000, HOPS = 5;
const secret = randomBytes(32);
const sign = u => createHmac('sha256', secret).update(u).digest('base64url');
const signed = (u, k) => { const a = Buffer.from(sign(u)), b = Buffer.from(String(k ?? '')); return a.length === b.length && timingSafeEqual(a, b); };

const v4 = new BlockList(), v6open = new BlockList();
for (const [net, bits] of [['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.0.2.0', 24], ['192.88.99.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['198.51.100.0', 24], ['203.0.113.0', 24], ['224.0.0.0', 4], ['240.0.0.0', 4]]) v4.addSubnet(net, bits, 'ipv4');
v6open.addSubnet('2000::', 3, 'ipv6'); // the public internet; everything else (loopback, local, mapped) is refused
const v6shut = new BlockList();
for (const [net, bits] of [['2001::', 23], ['2001:db8::', 32], ['2002::', 16], ['3fff::', 20]]) v6shut.addSubnet(net, bits, 'ipv6'); // tunnels that can wrap a private address
/** Is this address on the public internet? */
export function isPublic(ip) {
  const kind = isIP(ip);
  if (kind === 4) return !v4.check(ip, 'ipv4');
  if (kind === 6) return v6open.check(ip, 'ipv6') && !v6shut.check(ip, 'ipv6');
  return false;
}

/** A web address this server may visit, or an error. */
export function checkUrl(text) {
  const u = new URL(String(text).slice(0, 2000));
  if (!/^https?:$/.test(u.protocol) || u.username || u.password) throw new Error('not-a-web-page');
  if (u.port && !['80', '443'].includes(u.port)) throw new Error('not-a-web-page');
  const host = u.hostname.replace(/^\[|\]$|\.$/g, '');
  if (isIP(host) ? !isPublic(host) : !host.includes('.') || /\.(local|localhost|internal|test|home|lan|arpa)\.?$/i.test(host)) throw new Error('not-public');
  u.hash = '';
  return u;
}

/** Look a name up and hand back only checked addresses; the connection uses exactly these. */
function lookup(host, options, done) {
  dns.lookup(host, { all: true, family: options.family }, (error, list) => {
    if (error) { done(error); return; }
    if (!list.length || list.some(a => !isPublic(a.address))) { done(new Error('not-public')); return; }
    if (options.all) done(null, list); else done(null, list[0].address, list[0].family);
  });
}

function getOnce(url, signal) {
  return new Promise((resolve, reject) => {
    const req = (url.protocol === 'https:' ? https : http).request(url, {
      lookup, signal, agent: false,
      headers: { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) PageReader/1.0', accept: 'text/html,application/xhtml+xml', 'accept-language': 'en-US,en;q=0.8', 'accept-encoding': 'gzip, br' },
    }, res => {
      const at = res.headers.location;
      if (res.statusCode >= 300 && res.statusCode < 400 && at) { res.destroy(); resolve({ next: at }); return; }
      const parts = []; let size = 0;
      res.on('data', p => { size += p.length; if (size > MAX_BYTES) { req.destroy(new Error('too-large')); return; } parts.push(p); });
      res.on('error', reject);
      res.on('end', () => {
        try {
          const raw = Buffer.concat(parts), how = res.headers['content-encoding'], cap = { maxOutputLength: MAX_BYTES * 2 };
          resolve({ status: res.statusCode, headers: res.headers, body: how === 'gzip' ? gunzipSync(raw, cap) : how === 'br' ? brotliDecompressSync(raw, cap) : how === 'deflate' ? inflateSync(raw, cap) : raw });
        } catch (error) { reject(error); }
      });
    });
    req.on('error', reject);
    req.end();
  });
}

const kept = new Map(); // pages read in the last few minutes, so asking how to show one and then showing it is one visit
async function get(address) {
  const key = String(address), had = kept.get(key);
  if (had && Date.now() - had.at < 300_000) return had.page;
  const signal = AbortSignal.timeout(TIME);
  let url = checkUrl(address);
  for (let hop = 0; hop <= HOPS; hop += 1) {
    const res = await getOnce(url, signal);
    if (res.next) { url = checkUrl(new URL(res.next, url).href); continue; }
    const page = { ...res, url: url.href };
    if (kept.size > 30) kept.delete(kept.keys().next().value);
    kept.set(key, { at: Date.now(), page }); kept.set(page.url, { at: Date.now(), page });
    return page;
  }
  throw new Error('too-many-redirects');
}

/** Does this page let another site put it in a frame? */
export function allowsFrames(headers) {
  if (headers['x-frame-options']) return false;
  const rule = String(headers['content-security-policy'] ?? '').split(/[;,]/).map(s => s.trim()).find(s => /^frame-ancestors\b/i.test(s));
  return !rule || /\s\*(\s|$)/.test(rule);
}

const attr = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const plain = s => s.replace(/&amp;/gi, '&').replace(/&#x26;|&#38;/gi, '&').replace(/&quot;/gi, '"');
const POLICY = "sandbox allow-popups allow-popups-to-escape-sandbox; default-src 'none'; img-src http: https: data:; style-src http: https: 'unsafe-inline'; font-src http: https: data:; media-src http: https:; form-action 'none'; frame-ancestors 'self'";

/** The page without its scripts. Links stay in the box: each goes through here again. `self` is this server's address. */
export function readingCopy(html, base, self) {
  const link = u => `${self}/api/page?u=${encodeURIComponent(u)}&k=${sign(u)}`;
  const out = html
    .replace(/<script\b[\s\S]*?<\/script\s*>/gi, '').replace(/<script\b[^>]*>/gi, '')
    .replace(/<(iframe|object|embed|applet|frame|frameset|portal)\b[\s\S]*?(<\/\1\s*>|(?=<))/gi, '')
    .replace(/<(base|meta\s[^>]*http-equiv)\b[^>]*>/gi, '')
    .replace(/<link\b[^>]*rel\s*=\s*["']?(?:preload|modulepreload|prefetch|preconnect|dns-prefetch|manifest)[^>]*>/gi, '')
    .replace(/<\/?noscript\b[^>]*>/gi, '') // what a site shows people without scripts is exactly what is wanted here
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    // Pictures that wait for a script to load them
    .replace(/<img\b[^>]*>/gi, tag => { const lazy = tag.match(/\sdata-(?:src|lazy-src|original)\s*=\s*(["'])(.*?)\1/i); return lazy ? tag.replace(/\ssrc\s*=\s*(["']).*?\1/i, '').replace(/<img/i, `<img src="${attr(plain(lazy[2]))}"`) : tag; })
    .replace(/(<a\b[^>]*?\shref\s*=\s*)("[^"]*"|'[^']*'|[^\s>]+)/gi, (all, before, value) => {
      const to = plain(value.replace(/^["']|["']$/g, '').trim());
      try {
        if (to.startsWith('#')) return `${before}"${attr(link(base) + to)}"`;
        const u = new URL(to, base);
        return /^https?:$/.test(u.protocol) ? `${before}"${attr(link(u.href.replace(/#.*$/, '')) + u.hash)}"` : `${before}"#"`;
      } catch { return `${before}"#"`; }
    })
    .replace(/(<a\b[^>]*?)\starget\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '$1');
  const head = `<base href="${attr(base)}"><meta name="referrer" content="no-referrer"><style>html{overflow:auto!important}body{overflow:visible!important;position:static!important;opacity:1!important;visibility:visible!important}</style>`;
  return /<head\b[^>]*>/i.test(out) ? out.replace(/<head\b[^>]*>/i, m => m + head) : head + out;
}

const words = html => html.replace(/<(script|style|svg|head)\b[\s\S]*?<\/\1\s*>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
const isPage = p => p.status < 400 && /text\/html|application\/xhtml/i.test(p.headers['content-type'] ?? 'text/html');
function decode({ headers, body }) {
  const name = /charset=["']?([\w-]+)/i.exec(headers['content-type'] ?? '')?.[1] ?? /<meta[^>]+charset=["']?([\w-]+)/i.exec(body.subarray(0, 3000).toString('latin1'))?.[1] ?? 'utf-8';
  try { return new TextDecoder(name).decode(body); } catch { return new TextDecoder().decode(body); }
}

/** How to show a page: { mode: 'live' | 'copy' | 'none', src, url }. */
export async function frameFor({ url }) {
  try {
    const page = await get(checkUrl(url).href);
    if (isPage(page) && page.url.startsWith('https:') && allowsFrames(page.headers)) return { mode: 'live', src: page.url, url: page.url };
    if (isPage(page) && words(decode(page)).length > 250) return { mode: 'copy', src: `/api/page?u=${encodeURIComponent(page.url)}&k=${sign(page.url)}`, url: page.url };
    return { mode: 'none', url: page.url };
  } catch { return { mode: 'none', url: String(url).slice(0, 2000) }; }
}

/** GET /api/page */
export async function pageRoute(req, res) {
  const send = (code, html) => {
    res.statusCode = code;
    for (const [k, v] of Object.entries({ 'content-type': 'text/html; charset=utf-8', 'content-security-policy': POLICY, 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer', 'cache-control': 'private, max-age=300' })) res.setHeader(k, v);
    res.end(html);
  };
  const note = text => `<!doctype html><meta charset="utf-8"><body style="margin:0;display:grid;place-items:center;min-height:100vh;background:#0c0d0b;color:#eee6d6;font:18px system-ui;text-align:center"><p>${text}</p>`;
  const q = new URL(req.originalUrl ?? req.url, 'http://x').searchParams, u = q.get('u') ?? '';
  if (req.method !== 'GET' || !signed(u, q.get('k'))) { send(403, note('This link has run out. Choose the page again.')); return; }
  try {
    const page = await get(u);
    if (!isPage(page)) { send(200, note('This one is not a page that can be shown here.')); return; }
    send(200, readingCopy(decode(page), page.url, `http://${req.headers.host}`));
  } catch { send(200, note('This page did not answer.')); }
}
