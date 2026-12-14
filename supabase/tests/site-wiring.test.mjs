// Checks narcannet-backend.js and the two small changes to the site bundle.
// Usage: node --test supabase/tests/site-wiring.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../../", import.meta.url);
const backendSrc = readFileSync(new URL("narcannet-backend.js", root), "utf8");
const bundle = readFileSync(new URL("assets/index-5iCMG5Df.js", root), "utf8");
const html = readFileSync(new URL("index.html", root), "utf8");

function load(src, fetchImpl) {
  const window = {};
  vm.runInNewContext(src, { window, fetch: fetchImpl, AbortController, setTimeout, clearTimeout, JSON, String, Promise });
  return window;
}
const setUrl = (u) => backendSrc.replace(/var FUNCTIONS_URL = "[^"]*";/, `var FUNCTIONS_URL = "${u}";`);
const noUrl = setUrl("");
const withUrl = setUrl("https://ref.supabase.co/functions/v1");

test("the live site points at an https functions address", () => {
  assert.match(backendSrc, /var FUNCTIONS_URL = "https:\/\/[a-z0-9]+\.supabase\.co\/functions\/v1";/);
});

test("index.html loads the settings before the site bundle", () => {
  assert.ok(html.indexOf("narcannet-backend.js") > 0);
  assert.ok(html.indexOf("narcannet-backend.js") < html.indexOf("assets/index-5iCMG5Df.js"));
  assert.equal((html.match(/name="website"/g) ?? []).length, 2);
});

test("with no address set, nothing changes", async () => {
  const w = load(noUrl, () => { throw new Error("should not fetch"); });
  assert.deepEqual({ ...w.NARCANNET_CONFIG }, {});
  assert.equal(await w.narcanAsk("hi"), null);
});

test("with an address, the forms and ANON point at the functions", async () => {
  const seen = [];
  const w = load(withUrl, async (url, init) => {
    seen.push([url, JSON.parse(init.body)]);
    return { ok: true, json: async () => ({ answer: "Call 911 now." }) };
  });
  assert.equal(w.NARCANNET_CONFIG.nurseFormUrl, "https://ref.supabase.co/functions/v1/signup?list=nurse");
  assert.equal(w.NARCANNET_CONFIG.braceletFormUrl, "https://ref.supabase.co/functions/v1/signup?list=bracelet");
  assert.equal(await w.narcanAsk("someone is not breathing"), "Call 911 now.");
  assert.deepEqual(seen, [["https://ref.supabase.co/functions/v1/ask-anon", { question: "someone is not breathing" }]]);
});

test("ANON falls back to the demo answers on any failure", async () => {
  for (const f of [
    async () => ({ ok: false, json: async () => ({}) }),
    async () => { throw new Error("offline"); },
    async () => ({ ok: true, json: async () => ({ answer: "  " }) }),
  ]) assert.equal(await load(withUrl, f).narcanAsk("hi"), null);
});

test("bundle reads the settings and asks ANON before its demo answers", async () => {
  assert.ok(bundle.includes("founderName:null,...(window.NARCANNET_CONFIG||{})}"));
  const m = bundle.match(/function H\(e\)\{let n=e\.trim\(\);.*?t\.matches\?0:400\)\)\}/);
  assert.ok(m, "patched H not found");
  // Run the patched function with stand-ins for the bundle's helpers.
  const out = [];
  const run = async (narcanAsk) => {
    out.length = 0;
    const ctx = {
      window: { narcanAsk }, Promise,
      ie: (text, o) => out.push([text, !!o?.you]),
      g: { value: "x" }, t: { matches: true },
      L: () => "demo answer",
      re: (fn) => fn(),
    };
    vm.runInNewContext(m[0] + "; H(' what is narcan ');", ctx);
    await new Promise((r) => setTimeout(r, 5));
    return out.slice();
  };
  assert.deepEqual(await run(async () => "live answer"), [["what is narcan", true], ["live answer", false]]);
  assert.deepEqual(await run(async () => null), [["what is narcan", true], ["demo answer", false]]);
  assert.deepEqual(await run(async () => { throw new Error("x"); }), [["what is narcan", true], ["demo answer", false]]);
  assert.deepEqual(await run(undefined), [["what is narcan", true], ["demo answer", false]]);
});
