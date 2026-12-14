// Small helpers shared by the NarcanNET edge functions. No imports, so the
// handlers can be tested with plain Node as well as run on Supabase (Deno).

const DEFAULT_ORIGINS = [
  "https://fukugmail18-code.github.io",
  "https://narcannet.com",
  "https://www.narcannet.com",
];

/** Origins allowed to call the functions: ALLOWED_ORIGINS (comma separated) or the defaults, plus localhost. */
export function allowedOrigins(env: (k: string) => string | undefined): string[] {
  const extra = (env("ALLOWED_ORIGINS") ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  return extra.length ? extra : DEFAULT_ORIGINS;
}

export function originAllowed(origin: string | null, allowed: string[]): boolean {
  if (!origin) return false;
  if (allowed.includes(origin)) return true;
  try {
    const u = new URL(origin);
    return u.hostname === "localhost" || u.hostname === "127.0.0.1";
  } catch {
    return false;
  }
}

export function corsHeaders(origin: string | null, allowed: string[]): Record<string, string> {
  const h: Record<string, string> = {
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type, authorization, apikey, x-client-info",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
  if (originAllowed(origin, allowed)) h["Access-Control-Allow-Origin"] = origin!;
  return h;
}

export function json(body: unknown, status: number, cors: Record<string, string>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

/** The caller's IP as Supabase's gateway reports it. */
export function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for") ?? "";
  return fwd.split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
}

/** A one-way hash of the IP, so the rate-limit table never stores addresses. */
export async function hashClient(ip: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(`${salt}:${ip}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** Reads a JSON body of at most maxBytes; returns null when it is missing, too big or not an object. */
export async function readJson(req: Request, maxBytes = 8192): Promise<Record<string, unknown> | null> {
  const text = await req.text();
  if (!text || text.length > maxBytes) return null;
  try {
    const v = JSON.parse(text);
    return v && typeof v === "object" && !Array.isArray(v) ? v : null;
  } catch {
    return null;
  }
}

/** The server key for the admin client: the new secret key if the project has one, else the legacy service role key. */
export function serverKey(env: (k: string) => string | undefined): string | undefined {
  const raw = env("SUPABASE_SECRET_KEYS");
  if (raw) {
    try {
      const keys = JSON.parse(raw);
      if (typeof keys?.default === "string") return keys.default;
    } catch { /* fall through */ }
  }
  return env("SUPABASE_SERVICE_ROLE_KEY");
}
