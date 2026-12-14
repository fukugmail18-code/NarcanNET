// POST /functions/v1/signup?list=nurse|bracelet
// Takes the site's two forms and stores them through the database functions
// join_nurse_list and join_bracelet_waitlist. The browser never reads the lists.
import { allowedOrigins, clientIp, corsHeaders, hashClient, json, readJson } from "../_shared/http.ts";

export type Rpc = (fn: string, args: Record<string, unknown>) => Promise<{ error: { message: string } | null; data?: unknown }>;
export type Deps = { rpc: Rpc; env: (k: string) => string | undefined; log?: (...a: unknown[]) => void };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export function validate(list: string, body: Record<string, unknown>):
  { ok: true; fn: string; args: Record<string, unknown> } | { ok: false; error: string } {
  // A hidden field that people never fill in. Bots usually do.
  if (str(body.website)) return { ok: false, error: "spam" };
  const name = str(body.name);
  const email = str(body.email).toLowerCase();
  if (!name || name.length > 100) return { ok: false, error: "Please enter your name." };
  if (!EMAIL.test(email) || email.length > 200) return { ok: false, error: "Please enter a valid email." };
  if (list === "nurse") {
    const zip = str(body.zip);
    const role = str(body.role) || "both";
    if (!/^\d{5}$/.test(zip)) return { ok: false, error: "Please enter a 5-digit ZIP code." };
    if (!["respond", "handoff", "both"].includes(role)) return { ok: false, error: "Please pick how you'd like to help." };
    return { ok: true, fn: "join_nurse_list", args: { p_name: name, p_email: email, p_zip: zip, p_role: role } };
  }
  if (list === "bracelet") {
    return { ok: true, fn: "join_bracelet_waitlist", args: { p_name: name, p_email: email } };
  }
  return { ok: false, error: "Unknown list." };
}

export async function handle(req: Request, deps: Deps): Promise<Response> {
  const allowed = allowedOrigins(deps.env);
  const origin = req.headers.get("origin");
  const cors = corsHeaders(origin, allowed);
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST") return json({ ok: false, error: "Use POST." }, 405, cors);

  const list = new URL(req.url).searchParams.get("list") ?? "";
  const body = await readJson(req);
  if (!body) return json({ ok: false, error: "Send the form as JSON." }, 400, cors);

  const v = validate(list, body);
  if (!v.ok) {
    // Pretend a bot's submission worked so it learns nothing.
    if (v.error === "spam") return json({ ok: true }, 200, cors);
    return json({ ok: false, error: v.error }, 400, cors);
  }

  const client = await hashClient(clientIp(req), deps.env("IP_HASH_SALT") ?? "narcannet");
  const rl = await deps.rpc("rate_limit_hit", { p_client_hash: client, p_bucket: "signup", p_max: 5, p_window: "1 hour" });
  if (rl.error) {
    deps.log?.("rate_limit_hit failed", rl.error.message);
    return json({ ok: false, error: "Something went wrong. Please try again later." }, 500, cors);
  }
  if (rl.data === false) return json({ ok: false, error: "Too many signups from here. Please try again later." }, 429, cors);

  const r = await deps.rpc(v.fn, v.args);
  if (r.error) {
    deps.log?.(`${v.fn} failed`, r.error.message);
    return json({ ok: false, error: "Something went wrong. Please try again later." }, 500, cors);
  }
  // Same answer whether the email was new or already on the list.
  return json({ ok: true }, 200, cors);
}
