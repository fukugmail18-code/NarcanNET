// POST /functions/v1/ask-anon  { "question": "..." }  ->  { "answer": "..." }
// The "Talk to ANON" console on the site calls this. With no ANTHROPIC_API_KEY set
// it answers 503 and the site keeps its built-in demo answers.
import { allowedOrigins, clientIp, corsHeaders, hashClient, json, readJson } from "../_shared/http.ts";

export type AskResult = { text: string | null; refused: boolean };
export type Deps = {
  env: (k: string) => string | undefined;
  rpc: (fn: string, args: Record<string, unknown>) => Promise<{ error: { message: string } | null; data?: unknown }>;
  ask: ((question: string) => Promise<AskResult>) | null;
  log?: (...a: unknown[]) => void;
};

export const REFUSAL_ANSWER =
  "I can't help with that one. If someone may be overdosing, call 911 now and give naloxone if you have it.";

export async function handle(req: Request, deps: Deps): Promise<Response> {
  const cors = corsHeaders(req.headers.get("origin"), allowedOrigins(deps.env));
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST") return json({ error: "Use POST." }, 405, cors);
  if (!deps.ask) return json({ error: "ANON is not switched on yet." }, 503, cors);

  const body = await readJson(req, 4096);
  const question = typeof body?.question === "string" ? body.question.trim() : "";
  if (!question || question.length > 1000) return json({ error: "Ask a question of up to 1,000 characters." }, 400, cors);

  const client = await hashClient(clientIp(req), deps.env("IP_HASH_SALT") ?? "narcannet");
  const max = Number(deps.env("ANON_MAX_PER_HOUR") ?? "20");
  const rl = await deps.rpc("rate_limit_hit", { p_client_hash: client, p_bucket: "ask-anon", p_max: max, p_window: "1 hour" });
  if (rl.error) {
    deps.log?.("rate_limit_hit failed", rl.error.message);
    return json({ error: "ANON is unavailable right now." }, 503, cors);
  }
  if (rl.data === false) return json({ error: "That's a lot of questions. Please try again in a while." }, 429, cors);

  try {
    const r = await deps.ask(question);
    if (r.refused) return json({ answer: REFUSAL_ANSWER }, 200, cors);
    if (!r.text) return json({ error: "ANON had no answer." }, 502, cors);
    return json({ answer: r.text }, 200, cors);
  } catch (e) {
    deps.log?.("ask failed", e instanceof Error ? `${e.name}: ${e.message}` : String(e));
    return json({ error: "ANON is unavailable right now." }, 503, cors);
  }
}
