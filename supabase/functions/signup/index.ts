import { createClient } from "npm:@supabase/supabase-js@^2.120.0";
import { serverKey } from "../_shared/http.ts";
import { handle } from "./handler.ts";

const env = (k: string) => Deno.env.get(k);
const admin = createClient(env("SUPABASE_URL")!, serverKey(env)!, { auth: { persistSession: false } });

Deno.serve((req) =>
  handle(req, {
    env,
    rpc: async (fn, args) => {
      const { data, error } = await admin.rpc(fn, args);
      return { data, error };
    },
    log: console.error,
  })
);
