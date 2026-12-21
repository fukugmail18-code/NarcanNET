/* NarcanNET backend settings for the site.
 * Only public values go in this file: never put an API key or password here.
 * Leave FUNCTIONS_URL empty and the site behaves exactly as before
 * (forms say "Opening soon", Talk to ANON gives its demo answers). */
(function () {
  "use strict";
  // Your Supabase project's functions address, e.g. https://abcdefghijklmnop.supabase.co/functions/v1
  var FUNCTIONS_URL = "https://kuppvrtysopygskghgyf.supabase.co/functions/v1";

  var config = {};
  if (FUNCTIONS_URL) {
    config.nurseFormUrl = FUNCTIONS_URL + "/signup?list=nurse";
    config.braceletFormUrl = FUNCTIONS_URL + "/signup?list=bracelet";
    config.askAnonUrl = FUNCTIONS_URL + "/ask-anon";
  }
  window.NARCANNET_CONFIG = config;

  /* Asks ANON a question. Resolves to the answer text, or null when ANON is
   * not available, so the site can fall back to its built-in answers. */
  window.narcanAsk = function (question) {
    if (!config.askAnonUrl || typeof fetch !== "function") return Promise.resolve(null);
    var controller = typeof AbortController === "function" ? new AbortController() : null;
    var timer = setTimeout(function () { if (controller) controller.abort(); }, 30000);
    return fetch(config.askAnonUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: String(question).slice(0, 1000) }),
      signal: controller ? controller.signal : undefined
    })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        return data && typeof data.answer === "string" && data.answer.trim() ? data.answer : null;
      })
      .catch(function () { return null; })
      .then(function (answer) { clearTimeout(timer); return answer; });
  };
})();
