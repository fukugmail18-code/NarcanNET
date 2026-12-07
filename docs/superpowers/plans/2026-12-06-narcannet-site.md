# NarcanNet Launch Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a static launch site whose logo drop squeezes, falls and splatters into a backward addiction story under exact scroll control, then asks visitors to help launch NarcanNet.

**Architecture:** Pure functions turn one scroll value `p` (0 to 1) into a complete scene description. A Three.js full-screen shader draws the gel from that description, and normal page elements draw the text. The campaign below the pinned story is ordinary HTML that works without the 3D scene.

**Tech Stack:** Vite, Three.js, GSAP ScrollTrigger, plain JavaScript modules, Vitest with jsdom, Playwright using the installed Edge (`channel: 'msedge'`), Fontsource fonts.

**Spec:** `docs/2026-12-06-narcannet-site-design.md`

## Global Constraints

- Brand colors, exact: `#FF4F00`, `#D54715`, `#DAF1CA`, `#0A0A0A`, background `#1E1E1E`. Define each once in `src/styles/tokens.css`, and once in `src/gel/colors.js` for the shader.
- The same `p` always gives the same scene. No function that decides story state may read a clock, random numbers or an earlier frame.
- Only the heartbeat, slow warp and touch ripple may use time.
- N.U.R.S.E. is always written with its periods. Its meaning, "Narcan Urgent Response System Educator," appears in the section that introduces it and beside the signup form.
- Never use "junkie," "tax-deductible," invented numbers, testimonials or partner logos.
- "NarcanNet is not live. In an emergency, call 911." appears beside the network explanation, beside the bracelet waitlist and in the footer.
- No card fields. The bracelet form asks nothing about the wearer.
- No needles, visible injury, real likenesses, sound or flashing.
- All readable text is page text, never canvas pixels.
- No third-party requests at page load. Fonts and scripts ship with the site.

## Review Focus

1. The window is resized or a phone rotates mid-story: the same chapter stays on screen and the gel re-fits. (Task 4)
2. The page reloads or opens at `#help` partway down: the correct scene appears, with no replay from the start. (Task 4)
3. The graphics context is lost after loading: the still version replaces the canvas. (Task 7)
4. A form is double-clicked or its destination fails: one request is sent, the typed text stays, and no success message appears. (Task 6)
5. JavaScript fails or is off: the story text, network explanation and emergency numbers are still readable. (Task 7)

## File Structure

| File | Responsibility |
|---|---|
| `index.html` | All copy, logo SVG, sections, forms |
| `src/main.js` | Start-up and wiring only |
| `src/settings.js` | Donation link, form destinations, amounts |
| `src/timeline.js` | `p` to story state |
| `src/gel/geometry.js` | `p` and screen size to gel shapes |
| `src/gel/distance.js` | Shape image to distance texture data |
| `src/gel/shader.js`, `src/gel/colors.js` | Gel drawing |
| `src/gel/renderer.js` | Three.js canvas, sizing, quality |
| `src/gel/ripple.js` | Touch dents |
| `src/heartbeat.js` | Heartbeat line points |
| `src/scroll.js` | ScrollTrigger to `p` |
| `src/story.js` | Story state to page elements |
| `src/campaign.js` | Donation buttons, forms, share |
| `src/mode.js` | Choose `full`, `light` or `still` |
| `src/art/*.svg` | `drop`, `aftermath`, `refills`, `dentist`, `athlete` |
| `src/styles/{tokens,story,campaign}.css` | Styling |
| `tests/unit/*.test.js`, `tests/browser/*.spec.js` | Tests |

---

### Task 1: Project and story timeline

**Files:** Create `package.json`, `vite.config.js`, `playwright.config.js`, `.gitignore`, `index.html` (shell), `src/timeline.js`, `tests/unit/timeline.test.js`

**Interfaces:** Produces:
- `span(p, start, end): number`, clamped 0 to 1
- `wobble(x): number`, equal to `Math.exp(-5*x) * Math.sin(6*Math.PI*x) * (1-x)` for `x` from 0 to 1, and 0 outside
- `sceneAt(p): { wordmark, sink, squeeze, fall, impact, flood, chapter, morph, distortion, pulse: { strength, irregular }, reform }`. All values are 0 to 1 except `chapter`, an integer 0 to 5 (0 opening, 5 ending).

- [ ] **Step 1:** Run `git init` in the session folder. Create the Vite project with scripts `dev`, `build`, `preview`, `test` (`vitest run`) and `test:browser` (`playwright test`). Install `three gsap @fontsource-variable/bricolage-grotesque @fontsource/atkinson-hyperlegible @fontsource/noto-sans`, and as dev dependencies `vite vitest jsdom @playwright/test`.
- [ ] **Step 2: Write the failing tests**

```js
test('chapters start where the design says', () => {
  expect([0, 0.2499, 0.25, 0.42, 0.58, 0.75, 0.90, 1].map(p => sceneAt(p).chapter))
    .toEqual([0, 0, 1, 2, 3, 4, 5, 5]);
});
test('opening beats run in order', () => {
  expect(sceneAt(0)).toMatchObject({ wordmark: 1, sink: 0, squeeze: 0, fall: 0, impact: 0, flood: 0 });
  expect(sceneAt(0.05)).toMatchObject({ wordmark: 0, sink: 0 });
  expect(sceneAt(0.10)).toMatchObject({ sink: 1, squeeze: 0 });
  expect(sceneAt(0.135)).toMatchObject({ squeeze: 1, fall: 0 });
  expect(sceneAt(0.15)).toMatchObject({ fall: 1, impact: 0 });
  expect(sceneAt(0.20)).toMatchObject({ impact: 1, flood: 0 });
  expect(sceneAt(0.25).flood).toBe(1);
});
test('the picture clears and the pulse recovers', () => {
  const d = [0.3, 0.5, 0.65, 0.8].map(p => sceneAt(p).distortion);
  expect(d[0] > d[1] && d[1] > d[2] && d[2] > d[3]).toBe(true);
  expect(d[3]).toBe(0);
  expect(sceneAt(0.3).pulse.strength).toBeLessThan(0.4);
  expect(sceneAt(1)).toMatchObject({ reform: 1, pulse: { strength: 1, irregular: 0 } });
});
test('history does not matter, and bad input is clamped', () => {
  const a = sceneAt(0.47); sceneAt(0.9); sceneAt(0.1);
  expect(sceneAt(0.47)).toEqual(a);
  expect(sceneAt(-1)).toEqual(sceneAt(0));
  expect(sceneAt(2)).toEqual(sceneAt(1));
});
test('wobble starts and ends still', () => {
  expect(wobble(0)).toBe(0);
  expect(Math.abs(wobble(1))).toBe(0);
});
```

- [ ] **Step 3:** Run `npm test`. Expected: FAIL, `sceneAt` not defined.
- [ ] **Step 4:** Implement `src/timeline.js`. `morph` runs 0 to 1 over the last 0.04 of each chapter, carrying its silhouette into the next.
- [ ] **Step 5:** Run `npm test`. Expected: PASS.
- [ ] **Step 6:** Commit `feat: add scroll story timeline`.

### Task 2: Gel geometry

**Files:** Create `src/gel/geometry.js`, `src/gel/distance.js`, `tests/unit/geometry.test.js`, `tests/unit/distance.test.js`

**Interfaces:**
- Consumes: `sceneAt`, `span`, `wobble`
- Produces:
  - `logoFit(view): { scale, x, y }`, with `view = { width, height }` in CSS pixels. Fits the 1500 × 560 logo in 88% of the width and centers it. When `width < 700`, fits only the 360-unit-wide icon area, centered at 38% of the height; the wordmark stacks below.
  - `gelAt(p, view, beadCount = 24): { disc: {x,y,r}, drop: {x,y,rx,ry}, dropShape, skin, neck: {x0,y0,x1,y1,r} | null, beads: [{x,y,r}], flood: {x,y,r}, blend }`. `dropShape` is 1 for the exact logo drop and 0 for a round droplet.
  - `distanceField(alpha: Uint8ClampedArray, width, height): Float32Array`, signed pixel distance, negative inside, using the two-pass squared Euclidean transform.

- [ ] **Step 1: Write the failing tests**, with `view = { width: 1440, height: 900 }` and `f = logoFit(view)`

```js
test('starts exactly on the logo', () => {
  const g = gelAt(0, view);
  expect(g.disc).toEqual({ x: f.x + 280*f.scale, y: f.y + 280*f.scale, r: 150*f.scale });
  expect(g.drop.y).toBeCloseTo(f.y + 308*f.scale);
  expect(g.drop.rx).toBeCloseTo(78*f.scale);
  expect(g.dropShape).toBe(1);
});
test('rests on the rim, necks, snaps and lands', () => {
  const rest = gelAt(0.10, view);
  expect(rest.drop.y + rest.drop.ry).toBeCloseTo(rest.disc.y + rest.disc.r);
  expect(gelAt(0.125, view).neck.r).toBeGreaterThan(0);
  expect(gelAt(0.136, view).neck).toBeNull();
  const land = gelAt(0.15, view);
  expect(land.drop.y + land.drop.ry).toBeCloseTo(view.height);
});
test('splatter repeats exactly and the flood fills every corner', () => {
  expect(gelAt(0.18, view).beads).toEqual(gelAt(0.18, view).beads);
  const { flood } = gelAt(0.25, view);
  for (const [x, y] of [[0,0],[1440,0],[0,900],[1440,900]])
    expect(Math.hypot(x-flood.x, y-flood.y)).toBeLessThan(flood.r);
});
test.each([[320,640],[768,1024],[1920,1080]])('the logo icon fits at %i by %i', (width, height) => {
  const { disc } = gelAt(0, { width, height });
  expect(disc.x - disc.r).toBeGreaterThanOrEqual(0);
  expect(disc.x + disc.r).toBeLessThanOrEqual(width);
});
```

  For `distanceField`: a filled 10-pixel-radius circle in a 64 × 64 image gives about -10 at its center and about +10 at 20 pixels from the center, each within 1.

- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implement both files. Keep drop area constant while it stretches (`rx * ry` equals the round radius squared). Bead positions come from a fixed seeded sequence. `wobble` drives the landing flattening and the disc rim's spring-back.
- [ ] **Step 4:** Run `npm test`. Expected: PASS. Commit `feat: add gel geometry`.

### Task 3: Gel drawing and touch ripple

**Files:** Create `src/gel/{colors,shader,renderer,ripple}.js`, `src/art/drop.svg`, `gel-lab.html` (development page, left out of the build), `tests/unit/ripple.test.js`, `tests/browser/gel.spec.js`

**Interfaces:**
- Consumes: `gelAt`, `sceneAt`, `distanceField`
- Produces:
  - `createRipple(): { poke(x, y, strength), step(seconds), dents(): [{x,y,amount,age}] }`, at most 8 dents
  - `async createGel(canvas, { quality: 'full' | 'light', shapes: { drop, aftermath, refills, dentist, athlete }, onLost }): { resize(view), render(p, seconds, dents), dispose() }`. `shapes` values are SVG URLs. A missing chapter shape draws as plain gel until Task 5.

- [ ] **Step 1: Write the failing ripple tests:** a poke gives a non-zero amount; after 1.6 seconds of steps `dents()` is `[]`; a ninth poke removes the oldest.
- [ ] **Step 2:** Implement `ripple.js`: amount is `strength * Math.exp(-4*age) * Math.cos(14*age)`. Run `npm test`. Expected: PASS.
- [ ] **Step 3:** Copy the `#drop` path from `C:\new1\NarcanNet.html` into `src/art/drop.svg` unchanged.
- [ ] **Step 4:** Implement the shader. Join shapes with a smooth minimum. The disc and drop stay separate materials: the disc's rim stretches as a thin skin around the emerging drop, then retracts at the snap. Get the surface slope from the distance field and use it for gloss, orange edge light, inner glow and the flood's lens bend. Add the logo's grain. Dents offset the field only where gel exists.
- [ ] **Step 5:** Implement the renderer. Cap pixel ratio at 2 for `full` and 1.25 for `light`; use 24 and 10 beads. If the average of 45 frames exceeds 24 ms, reduce resolution by 20%, to a floor of 0.6.
- [ ] **Step 6:** Build `gel-lab.html` with one slider for `p`. Browser test: with time fixed and no dents, the canvas at `p = 0.18` is pixel-identical before and after visiting 0.9 and 0.02, and there are no console errors.
- [ ] **Step 7:** Look at screenshots at `p` = 0, 0.08, 0.115, 0.13, 0.14, 0.15, 0.17, 0.20 and 0.23. Tune until each reads as thick jelly: visible bulge, thin neck, clean snap, heavy landing, rounded lobes. Compare `p = 0` with the original logo.
- [ ] **Step 8:** Commit `feat: draw gel with touch ripple`.

### Task 4: Scroll control and opening

**Files:** Create `src/{main,scroll,story,heartbeat}.js`, `src/styles/{tokens,story}.css`, `tests/unit/heartbeat.test.js`, `tests/browser/scroll.spec.js`; modify `index.html`

**Interfaces:**
- Consumes: `sceneAt`, `logoFit`, `createGel`, `createRipple`
- Produces:
  - `startScroll({ element, onProgress(p) }): { refresh(), stop() }`
  - `createStory(root): { update(scene, p, view) }`. Writes `data-chapter` and `data-progress` (4 decimals) on `#story`.
  - `beatPoints({ width, height, seconds, strength, irregular }): [x, y][]`

- [ ] **Step 1: Write the failing tests.** Unit: the first and last heartbeat points span the full width; peak height grows with `strength`; `irregular: 0` gives equal spacing between beats. Browser: scrolling to 10 positions down and back gives the same `data-chapter` and text opacity at each; resizing from 1280 × 800 to 390 × 844 mid-Chapter 2 keeps `data-chapter="2"`; reloading mid-Chapter 3 shows Chapter 3; opening `/#help` puts the campaign in view; a touch drag starting on the canvas scrolls the page.
- [ ] **Step 2:** Add the logo SVG to `index.html`, keeping the source file's shapes, gradients and grain and leaving out its color tools. The canvas takes over the disc and drop after its first drawn frame, so there is no gap. The black heartbeat leaves the drop during 5–10% and becomes the progress line.
- [ ] **Step 3:** Set the wordmark font stack to `'Segoe UI Black', 'Noto Sans', sans-serif` at weight 900, with Noto Sans Black shipped. This uses an openly licensed match where Segoe UI is missing, instead of outlining Microsoft's font. Show the user both versions side by side.
- [ ] **Step 4:** Implement scrolling: a 1000vh story (700vh below 700 pixels wide), pinned, `scrub: true`, `ignoreMobileResize: true`. On a width change, restore the previous `p`. Pointer listeners are passive and the canvas uses `touch-action: pan-y`.
- [ ] **Step 5:** Add the always-visible "Help us launch" link to `#help`, at least 44 pixels tall.
- [ ] **Step 6:** Run both test commands. Expected: PASS. Commit `feat: connect story to scroll`.

### Task 5: Four story chapters and the ending

**Files:** Create `src/art/{aftermath,refills,dentist,athlete}.svg`, `tests/browser/story.spec.js`; modify `index.html`, `src/story.js`, `src/gel/shader.js`, `src/styles/story.css`, `src/main.js`

**Interfaces:** Consumes everything from Tasks 1 to 4. Produces sections `[data-chapter-copy="1"]` to `"5"`.

- [ ] **Step 1: Write the failing test:** at `p` = 0.33, 0.50, 0.66, 0.82 and 0.98 only the matching copy is visible, and it contains the headline below.

| | Headline | Supporting text | Main silhouette | Props |
|---|---|---|---|---|
| 1 The Aftermath | This is where people look away. | Someone's kid. Someone's teammate. Still here, barely. | Person slumped against a wall | Streetlight, backpack |
| 2 The Refills | First it stopped the pain. Then it stopped the sickness. | The refills ran out. The need didn't. | Person curled on the edge of a bed | Empty orange bottles, phone showing missed calls |
| 3 The Dentist | A toothache. A signature. 60 Vicodin. | Nobody in the room thought this was the beginning. | Patient in a dental chair | Lamp, prescription pad |
| 4 The Athlete | Before all of it, there was practice. | Good grades. Good knees. No warning signs. | Athlete in full stride | Track lines, sun disc |
| 5 Ending | It doesn't start on the street. It starts with one prescription. | ONE SPRAY • AT A TIME | NarcanNet mark re-forms | "Help us launch" button |

- [ ] **Step 2:** Draw the silhouettes in a 1000 × 1000 box, each recognizable in solid black at 200 pixels tall. Check that before styling.
- [ ] **Step 3:** Make the shader blend one silhouette's distance texture into the next using `morph`. Chapter 2 pulls the gel upward. Apply `distortion` to warp, color split and desaturation. Chapter 4 has none.
- [ ] **Step 4:** Keep copy off the silhouettes: beside them on wide screens, above them on phones.
- [ ] **Step 5:** Run the tests. Review screenshots of every chapter and the midpoint of every change, at 390 × 844 and 1440 × 900. Commit `feat: add reverse story chapters`.

### Task 6: Keep the Pulse campaign

**Files:** Create `src/settings.js`, `src/campaign.js`, `src/styles/campaign.css`, `public/share.png`, `tests/unit/campaign.test.js`; modify `index.html`, `src/main.js`

**Interfaces:** Produces:
- `settings = { donateUrl: null, nurseFormUrl: null, braceletFormUrl: null, amounts: [10, 25, 50], siteUrl: null }`
- `setupCampaign(root, settings, send = fetch): void`

- [ ] **Step 1: Write the failing tests:** with null settings, all three actions read "Opening soon," are disabled, and `send` is never called; only `https:` destinations are accepted; a double submit sends once; a rejected or non-2xx response keeps the typed values and shows "That didn't go through. Nothing was saved. Please try again."; success text appears only after a 2xx response; the bracelet form's only fields are `name` and `email`.
- [ ] **Step 2:** Add the sections in the spec's order: what NarcanNet is, how it will work, privacy, three ways to help, footer. Use this exact copy:
  - Campaign: "Keep the Pulse" / "Volunteers carry the Narcan. You keep the network awake."
  - Steps, labelled "Planned": "The bracelet notices dangerous changes in heart rate or oxygen." / "Our AI tries to reach the wearer." / "No answer? 911 and the two closest N.U.R.S.E. volunteers are alerted together." / "Then their sponsor and family."
  - Privacy: "We're designing the network around public and private keys, so only the right people can read an alert."
  - Bracelet: "They choose to wear it. You help make it possible."
  - Footer: "988 Suicide & Crisis Lifeline: call or text 988" / "SAMHSA National Helpline: 1-800-662-4357"
- [ ] **Step 3:** N.U.R.S.E. form fields: name, email, ZIP code (`^\d{5}$`), and "I can respond," "I can hand off my Narcan," or "Both." Forms send JSON by POST.
- [ ] **Step 4:** Donation: Monthly is selected first, One-time second; amounts $10, $25, $50 and Other. The choice is shown on the button. The link opens `donateUrl` unchanged, because each provider passes amounts differently.
- [ ] **Step 5:** Share button uses the device share sheet, or copies the link. Make the 1200 × 630 share image from the Task 3 splatter with "It starts with one prescription." Leave out address-dependent share tags until `siteUrl` is set.
- [ ] **Step 6:** Run `npm test`. Expected: PASS. Commit `feat: add launch campaign`.

### Task 7: Still version, phones and final checks

**Files:** Create `src/mode.js`, `tests/unit/mode.test.js`, `tests/browser/site.spec.js`, `README.md`; modify `src/main.js`, `index.html`, `src/styles/story.css`

**Interfaces:** Produces `chooseMode({ reducedMotion, webgl2, coarsePointer, width }): 'full' | 'light' | 'still'`

- [ ] **Step 1: Write the failing tests.** Unit: reduced motion or no WebGL2 gives `still`; a coarse pointer or width under 700 gives `light`; otherwise `full`. Browser: with reduced motion, with JavaScript off, and after a forced `webglcontextlost`, all five headlines and the emergency numbers are readable and the page is not pinned; there is no sideways scrolling at 320, 768, 1280 and 1920; every control is reachable by Tab with a visible focus ring; no request leaves the site's own address.
- [ ] **Step 2:** Make the still version the page's default HTML and CSS, showing each SVG silhouette beside its copy. The moving version turns on only after the gel is ready. Follow a reduced-motion change while the page is open.
- [ ] **Step 3:** Run `npm test`, `npm run test:browser` and `npm run build`. Expected: all pass and `dist/` is created.
- [ ] **Step 4:** Search the built site for the banned words in Global Constraints. Check text contrast at 4.5:1 or better, including text over gel.
- [ ] **Step 5:** In the Browser pane, scroll the built site down and up slowly, quickly and by jumping. Record frame times at desktop and phone sizes. Report that emulated phone speed is not proof of real phone speed.
- [ ] **Step 6:** Write `README.md`: how to run and build, what each setting does, and the spec's "Before public launch" list. Commit `feat: add still version and finish checks`.
