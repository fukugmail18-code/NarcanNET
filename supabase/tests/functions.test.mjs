// Runs the edge-function handlers with stubbed database and model calls.
// Usage: node --experimental-strip-types --test supabase/tests/functions.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import * as signup from "../functions/signup/handler.ts";
import * as anon from "../functions/ask-anon/handler.ts";

const ORIGIN = "https://fukugmail18-code.github.io";
const env = (vars = {}) => (k) => vars[k];
function req(path, body, { origin = ORIGIN, method = "POST", ip = "203.0.113.9" } = {}) {
  return new Request(`https://x.supabase.co/functions/v1/${path}`, {
    method,
    headers: { origin, "content-type": "application/json", "x-forwarded-for": ip },
    body: method === "POST" ? (typeof body === "string" ? body : JSON.stringify(body)) : undefined,
  });
}
function fakeDb({ limit = 5 } = {}) {
  const calls = [], hits = {};
  return {
    calls,
    rpc: async (fn, args) => {
      calls.push([fn, args]);
      if (fn === "rate_limit_hit") {
        const k = args.p_client_hash + args.p_bucket;
        hits[k] = (hits[k] ?? 0) + 1;
        return { error: null, data: hits[k] <= (args.p_max ?? limit) };
      }
      return { error: null, data: null };
    },
  };
}

test("signup: nurse form is stored and CORS allows the site", async () => {
  const db = fakeDb();
  const r = await signup.handle(req("signup?list=nurse", { name: "Pat", email: "Pat@Example.org", zip: "19103", role: "respond" }), { env: env(), rpc: db.rpc });
  assert.equal(r.status, 200);
  assert.equal(r.headers.get("access-control-allow-origin"), ORIGIN);
  assert.deepEqual(db.calls.at(-1), ["join_nurse_list", { p_name: "Pat", p_email: "pat@example.org", p_zip: "19103", p_role: "respond" }]);
  assert.match(db.calls[0][1].p_client_hash, /^[0-9a-f]{64}$/);
  assert.ok(!JSON.stringify(db.calls).includes("203.0.113.9"), "raw IP reached the database");
});

test("signup: bracelet waitlist", async () => {
  const db = fakeDb();
  const r = await signup.handle(req("signup?list=bracelet", { name: "Sam", email: "sam@example.org" }), { env: env(), rpc: db.rpc });
  assert.equal(r.status, 200);
  assert.equal(db.calls.at(-1)[0], "join_bracelet_waitlist");
});

test("signup: bad input is refused with a message", async () => {
  for (const [list, body] of [
    ["nurse", { name: "Pat", email: "nope", zip: "19103" }],
    ["nurse", { name: "Pat", email: "a@b.co", zip: "1910" }],
    ["nurse", { name: "Pat", email: "a@b.co", zip: "19103", role: "boss" }],
    ["nurse", { name: "", email: "a@b.co", zip: "19103" }],
    ["other", { name: "Pat", email: "a@b.co" }],
  ]) {
    const db = fakeDb();
    const r = await signup.handle(req(`signup?list=${list}`, body), { env: env(), rpc: db.rpc });
    assert.equal(r.status, 400, JSON.stringify(body));
    assert.ok((await r.json()).error);
    assert.equal(db.calls.length, 0);
  }
  const r = await signup.handle(req("signup?list=nurse", "{not json"), { env: env(), rpc: fakeDb().rpc });
  assert.equal(r.status, 400);
});

test("signup: honeypot looks like success but stores nothing", async () => {
  const db = fakeDb();
  const r = await signup.handle(req("signup?list=bracelet", { name: "x", email: "a@b.co", website: "spam.example" }), { env: env(), rpc: db.rpc });
  assert.equal(r.status, 200);
  assert.equal(db.calls.length, 0);
});

test("signup: sixth signup in an hour from one address is refused", async () => {
  const db = fakeDb();
  const statuses = [];
  for (let i = 0; i < 6; i++) {
    const r = await signup.handle(req("signup?list=bracelet", { name: "S", email: `s${i}@example.org` }), { env: env(), rpc: db.rpc });
    statuses.push(r.status);
  }
  assert.deepEqual(statuses, [200, 200, 200, 200, 200, 429]);
});

test("signup: preflight and foreign origins", async () => {
  const pre = await signup.handle(req("signup?list=nurse", null, { method: "OPTIONS" }), { env: env(), rpc: fakeDb().rpc });
  assert.equal(pre.status, 204);
  assert.equal(pre.headers.get("access-control-allow-origin"), ORIGIN);
  const evil = await signup.handle(req("signup?list=nurse", null, { method: "OPTIONS", origin: "https://evil.example" }), { env: env(), rpc: fakeDb().rpc });
  assert.equal(evil.headers.get("access-control-allow-origin"), null);
  const local = await signup.handle(req("signup?list=nurse", null, { method: "OPTIONS", origin: "http://localhost:5173" }), { env: env(), rpc: fakeDb().rpc });
  assert.equal(local.headers.get("access-control-allow-origin"), "http://localhost:5173");
});

test("signup: database error gives a plain 500", async () => {
  const r = await signup.handle(req("signup?list=bracelet", { name: "S", email: "s@example.org" }), {
    env: env(),
    rpc: async (fn) => (fn === "rate_limit_hit" ? { error: null, data: true } : { error: { message: "boom" } }),
  });
  assert.equal(r.status, 500);
  assert.ok(!(await r.text()).includes("boom"));
});

test("ask-anon: 503 without a key so the site keeps its demo answers", async () => {
  const r = await anon.handle(req("ask-anon", { question: "What is Narcan?" }), { env: env(), rpc: fakeDb().rpc, ask: null });
  assert.equal(r.status, 503);
});

test("ask-anon: returns the model's answer", async () => {
  const seen = [];
  const r = await anon.handle(req("ask-anon", { question: "  What is Narcan?  " }), {
    env: env(), rpc: fakeDb().rpc, ask: async (q) => (seen.push(q), { text: "Naloxone reverses opioid overdoses.", refused: false }),
  });
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { answer: "Naloxone reverses opioid overdoses." });
  assert.deepEqual(seen, ["What is Narcan?"]);
});

test("ask-anon: a refusal still points to 911", async () => {
  const r = await anon.handle(req("ask-anon", { question: "x" }), { env: env(), rpc: fakeDb().rpc, ask: async () => ({ text: null, refused: true }) });
  assert.equal(r.status, 200);
  assert.match((await r.json()).answer, /911/);
});

test("ask-anon: model errors become 503, empty and oversized questions 400, rate limit 429", async () => {
  const failing = await anon.handle(req("ask-anon", { question: "hi" }), { env: env(), rpc: fakeDb().rpc, ask: async () => { throw new Error("overloaded"); } });
  assert.equal(failing.status, 503);
  for (const q of ["", "   ", "x".repeat(1001), 42]) {
    const r = await anon.handle(req("ask-anon", { question: q }), { env: env(), rpc: fakeDb().rpc, ask: async () => ({ text: "a", refused: false }) });
    assert.equal(r.status, 400);
  }
  const db = fakeDb();
  const deps = { env: env({ ANON_MAX_PER_HOUR: "2" }), rpc: db.rpc, ask: async () => ({ text: "a", refused: false }) };
  const statuses = [];
  for (let i = 0; i < 3; i++) statuses.push((await anon.handle(req("ask-anon", { question: "hi" }), deps)).status);
  assert.deepEqual(statuses, [200, 200, 429]);
});
