import Anthropic from "npm:@anthropic-ai/sdk@^1.20.0";
import { createClient } from "npm:@supabase/supabase-js@^2.120.0";
import { serverKey } from "../_shared/http.ts";
import { type AskResult, handle } from "./handler.ts";
import { ANON_SYSTEM_PROMPT } from "./prompt.ts";

const env = (k: string) => Deno.env.get(k);
const admin = createClient(env("SUPABASE_URL")!, serverKey(env)!, { auth: { persistSession: false } });

// Set ANTHROPIC_API_KEY as a function secret in the Supabase dashboard; never commit it.
const apiKey = env("ANTHROPIC_API_KEY");
const anthropic = apiKey ? new Anthropic({ apiKey, maxRetries: 1, timeout: 25_000 }) : null;
const model = env("ANON_MODEL") ?? "claude-opus-5-5";

async function ask(question: string): Promise<AskResult> {
  const response = await anthropic!.beta.messages.create({
    model,
    max_tokens: 1024,
    output_config: { effort: (env("ANON_EFFORT") ?? "low") as "low" | "medium" | "high" },
    // If a safety check declines, the API retries on a fallback model inside the same call.
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: ANON_SYSTEM_PROMPT,
    messages: [{ role: "user", content: question }],
  });
  if (response.stop_reason === "refusal") return { text: null, refused: true };
  const text = response.content
    .flatMap((b) => (b.type === "text" ? [b.text] : []))
    .join("")
    .trim();
  return { text: text || null, refused: false };
}

Deno.serve((req) =>
  handle(req, {
    env,
    rpc: async (fn, args) => {
      const { data, error } = await admin.rpc(fn, args);
      return { data, error };
    },
    ask: anthropic ? ask : null,
    log: console.error,
  })
);
