# NarcanNET backend

The site is static (GitHub Pages). Everything that stores data or talks to an AI runs on a
free Supabase project:

- Project ref: `kuppvrtysopygskghgyf` (region us-east-1)
- Functions address: `https://kuppvrtysopygskghgyf.supabase.co/functions/v1`

No key or password is stored in this repository. The only setting the site needs is the
public functions address in `narcannet-backend.js`.

## What is live

| Site feature | Backend |
|---|---|
| "Become a N.U.R.S.E." form | `signup?list=nurse` edge function, saves to `nurse_signups` |
| Bracelet waitlist form | `signup?list=bracelet` edge function, saves to `bracelet_waitlist` |
| "Talk to ANON" console | `ask-anon` edge function, answers with Claude once a key is set |

Both functions check the calling site (CORS), limit how often one visitor can call them
(IP addresses are hashed, never stored), and ignore bots that fill the hidden `website` field.
The browser can never read the signup lists: the tables have row level security with no
policies, and only the functions (server key) can write to them through database functions.

## Turning on ANON's real answers

Until a key is set, `ask-anon` answers 503 and the console keeps its built-in demo answers.

1. Get an API key from the Claude Console (console.anthropic.com > API keys).
2. In the Supabase dashboard open Edge Functions > Secrets and add `ANTHROPIC_API_KEY`.

Optional secrets: `ANON_MODEL` (default `claude-opus-5-5`), `ANON_EFFORT` (default `low`),
`ANON_MAX_PER_HOUR` (default 20 per visitor), `ALLOWED_ORIGINS` (comma separated),
`IP_HASH_SALT`.

The function turns on server-side refusal fallbacks: if a safety check declines a question,
the API retries it on a fallback model in the same call. If it still declines, ANON replies
with a short message that points to 911.

## Responder network (database only, no app yet)

`supabase/migrations/20261214000002_network_core.sql` adds the tables the bracelet and
responder app will need: `profiles`, `responder_status`, `trusted_contacts`, `devices`,
`vital_readings`, `alerts`, `alert_dispatches`, `alert_responses`, each with row level
security so people only see their own data and the alerts they were sent. Still to build:
the function that finds and pages the nearest responders, and the responder app.

## Reading the signups

Supabase dashboard > Table Editor > `nurse_signups` or `bracelet_waitlist`.

## Tests

```sh
node --experimental-strip-types --test supabase/tests/*.test.mjs   # functions + site wiring
psql -f supabase/tests/backend_test.sql                             # RLS checks, rolls back
```

## Notes

- Free Supabase projects pause after about a week with no traffic; resume from the dashboard.
- The Google Maps key in the site bundle is public by design; restrict it to this site's
  addresses in Google Cloud Console > Credentials.
