# NarcanNet launch site

A static site: a scroll-driven story, then the Keep the Pulse campaign.

## Run it

    npm install
    npm run dev            # work on it
    npm run build          # make dist/, which any web host can serve
    npm run preview        # check the built site
    npm test               # quick tests
    npm run test:browser   # browser tests (uses installed Microsoft Edge)

`gel-lab.html`, opened through `npm run dev`, has one slider for tuning the gel. It is not part of the built site.

## Connect it

Edit `src/settings.js`, then build again. Until a value is real, leave it as `null`: its button says "Opening soon" and nothing can be submitted.

| Setting | What it is |
|---|---|
| `donateUrl` | Your donation provider's page. It opens in a new tab; the visitor confirms the amount there. |
| `nurseFormUrl` | Address that accepts a JSON POST of `name`, `email`, `zip`, `role`, from this site's address (CORS) |
| `braceletFormUrl` | The same, for `name` and `email` |
| `amounts` | Suggested gifts, in dollars |
| `siteUrl` | The site's public address. Also turns on link previews. |

## Before public launch

1. Have a lawyer check the name ("Narcan" is another company's trademark) and the use of "nurse," which many states restrict.
2. Confirm the alert order. The site says 911 and the two closest N.U.R.S.E. volunteers are alerted together, then the sponsor and family.
3. Choose the donation provider, form destination and web address, and confirm nonprofit status. The site does not call gifts tax-deductible.
4. Add a privacy notice before collecting names or emails.

## Where things are

- `src/timeline.js`: the whole story as a function of scroll position. Rewinding is exact because nothing here remembers anything.
- `src/gel/`: the gel's shapes, drawing and touch ripple
- `src/art/`: silhouettes. Each has a `figure` group and an optional `props` group.
- `index.html`: every word on the site
