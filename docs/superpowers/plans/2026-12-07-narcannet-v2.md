# NarcanNet site, version 2: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the green splatter with a fire-coloured fluid burst, sharpen the story's words, and add three sections: The Count, Why I started NarcanNet, and The Network maps.

**Architecture:** Each new section is a tall block with a sticky inner stage. Its own ScrollTrigger reports section progress 0..1 to a pure "state at progress" function, so all of it rewinds exactly. The fluid is a second WebGL canvas layered over the gel inside the story stage. It plays on a clock, and story progress decides when it bursts, drains and pauses. The maps are drawn on 2D canvases from map data built once by a script from public-domain sources.

**Tech Stack:** Existing: Vite 8, Three.js 0.187, GSAP 3.15 ScrollTrigger, Vitest 5 + jsdom, Playwright on msedge. New: `d3-geo` (projection only, ISC licence). Fluid code adapted from PavelDoGreat/WebGL-Fluid-Simulation (MIT).

**Spec:** `docs/2026-12-07-narcannet-v2-design.md`, on top of `docs/2026-12-06-narcannet-site-design.md`

## Global Constraints

- Brand colours exact: `#FF4F00`, `#D54715`, `#DAF1CA`, `#0A0A0A`, `#1E1E1E`. Splash fire colours: orange `#FF4F00`, rust `#D54715`, ember red `#8A1A08`, white-hot `#FFF4E0`. No green anywhere in the splash.
- Every number shown must match `src/data/overdose.js`, and every value there must cite a CDC source listed on the site.
- Never state as fact: "100,000 every year since 1999", or that the drop comes from not counting tranq. The founder's view appears only as a quote, marked as the founder's belief.
- The maps always carry: "Planned: how the network could grow. NarcanNet is not live yet."
- Scroll position alone decides the counter, the names, the word reveals and the map spread. Only the fluid, the heartbeat, the left map's shimmer and the touch ripple use a clock.
- Never block page scrolling. A plain mouse wheel or one finger over a map scrolls the page.
- Motion turned off, or no WebGL: the still version, with all the words, the full chart, all the names and the full spread shown.
- No outside service at run time. All map data and fonts are served by the site.
- The founder's name comes from `settings.founderName`. While it is `null`, the signature reads "NarcanNet's founder, Philadelphia".
- Downloads (fluid source, Natural Earth, Census Gazetteer) go into `vendor-src/` (git-ignored), never run from there. Only the derived files are committed.

## Review Focus

1. Reloading or pressing Back mid-splash (story progress 0.15 to 0.25) must show the fire burst, not an empty or green screen. Test in Task 2.
2. If the fluid's WebGL context can't be created (some phones allow only one), the old gel splatter must come back and the story must go on. Test in Task 2.
3. A mouse wheel or a one-finger drag over either map must scroll the page. Zooming needs Ctrl+wheel, a pinch, the buttons, or "Explore the map". Test in Task 7.
4. Resizing or rotating while zoomed in keeps the map inside its frame, with readable labels. Test in Task 7.
5. With motion off, The Count shows every year, Why I started shows every name, and the right map shows the full spread. Test in Task 8.

---

### Task 1: Verified death data

**Files:**
- Create: `src/data/overdose.js`
- Test: `tests/unit/overdose.test.js`

**Interfaces:**
- Produces: `DEATHS: Array<{ year: number, deaths: number, provisional: boolean }>` for 1999..2025 in order; `SOURCES: Array<{ label: string, url: string }>`; `totalDeaths(): number`.

- [ ] **Step 1: Look up each year's total drug overdose deaths (all intents, ICD-10 X40–X44, X60–X64, X85, Y10–Y14).** Use the web-fetch agent on the CDC NCHS data briefs: db428 for 1999–2020, the latest "Drug Overdose Deaths in the United States, 2003–2023" brief for 2021–2023, and the NCHS press release `https://www.cdc.gov/nchs/pressroom/releases/20260513.html` for 2024 and 2025 (provisional, predicted values). Write every figure and its URL into the ledger. Any year with no CDC source is a stop: rule on it, never estimate.
- [ ] **Step 2: Write the failing test**

```js
import { DEATHS, SOURCES, totalDeaths } from '../../src/data/overdose.js';
test('covers 1999 to 2025 in order', () => {
  expect(DEATHS.map(d => d.year)).toEqual(Array.from({ length: 27 }, (_, i) => 1999 + i));
});
test('matches the CDC figures checked for the design', () => {
  const by = Object.fromEntries(DEATHS.map(d => [d.year, d]));
  expect(by[2021].deaths).toBe(106699);
  expect(by[2025]).toEqual({ year: 2025, deaths: 69973, provisional: true });
  expect(by[1999].deaths).toBeGreaterThan(16000);
  expect(by[1999].deaths).toBeLessThan(17500);
});
test('more than one million since 1999', () => { expect(totalDeaths()).toBeGreaterThan(1_000_000); });
test('every source is a cdc.gov https link', () => {
  for (const s of SOURCES) expect(s.url).toMatch(/^https:\/\/www\.cdc\.gov\//);
});
```

- [ ] **Step 3:** Run `npx vitest run tests/unit/overdose.test.js`. Expected: FAIL, the module does not exist.
- [ ] **Step 4:** Create `src/data/overdose.js` with the Step 1 figures. Mark 2024 and 2025 as `provisional: true`.
- [ ] **Step 5:** Run the same command. Expected: PASS.
- [ ] **Step 6: Commit** `feat: CDC overdose death figures 1999-2025`.

### Task 2: Fire splash

**Files:**
- Create: `vendor-src/fluid/script.js` (download, ignored), `src/fluid/sim.js`, `src/fluid/LICENSE`, `src/fluid/splash.js`
- Modify: `src/timeline.js`, `src/live.js`, `src/gel/renderer.js` (bead count), `index.html` (canvas `#fluid` after `#gel`), `src/styles/story.css`, `.gitignore`
- Test: `tests/unit/splash.test.js`, `tests/browser/splash.spec.js`

**Interfaces:**
- Consumes: `sceneAt(p)`, `gelAt(p, view, beads)` (impact point = the drop's position at `fall = 1`).
- Produces:
  - `splashAt(p) -> { opacity: number, veil: number, running: boolean }`, pure, in `src/fluid/splash.js`. `opacity` is 0 below 0.15, 1 from 0.15 to 0.23, falling to 0 at 0.26. `veil` (the opaque `#1E1E1E` backdrop behind the dye) rises 0 to 1 from 0.17 to 0.20, and is 1 until the fade. `running` is true for 0.15 ≤ p < 0.27.
  - `burstPlan({ x, y }, view, count) -> Array<{ x, y, dx, dy, radius, color: [r,g,b] }>`, deterministic with no `Math.random`. It fans out upward and sideways from the impact point. Count: 14 at 'full' quality, 8 at 'light'. Radius is 0.6 to 1.2 times the shorter side of the view. Colours cycle through the four fire colours, and the white-hot one is used only for the 3 centre splats.
  - `createFluid(canvas, { quality }) -> Promise<{ burst(plan), stir(x, y, dx, dy), step(seconds), clear(), resize(view), dispose() }>`. It rejects if WebGL2 (or WebGL1 with half-float linear) is unavailable. It keeps the source's advection, curl, vorticity, divergence, pressure, gradient-subtract, display-with-shading and bloom passes. The UI, dat.gui, sunrays, capture and random splats are cut. `TRANSPARENT: true`, `SIM_RESOLUTION` 128 (full) or 64 (light), `DYE_RESOLUTION` 1024 or 512, `BLOOM` on full only, `CURL` 30, `DENSITY_DISSIPATION` 0.6, `PRESSURE` 0.8.
- The flow in `live.js`: crossing p = 0.15 downward, or starting at p in [0.15, 0.26), calls `clear()` and then `burst(burstPlan(...))`. Below 0.15 the canvas opacity is 0, and after 0.5 s `clear()` runs. `step()` runs only while `running` is true. Pointer moves call `stir()` while `opacity > 0`. The stage sets `data-splash="idle|burst|drained"` and `data-bursts=<count>`.
- When the fluid is live, `renderer.js` draws 0 beads. If `createFluid` rejects, beads draw as before.

- [ ] **Step 1: Download** `https://raw.githubusercontent.com/PavelDoGreat/WebGL-Fluid-Simulation/master/script.js` and `LICENSE` into `vendor-src/fluid/`, and add `vendor-src/` to `.gitignore`. Read both files completely.
- [ ] **Step 2: Write failing unit tests:** `splashAt(0.149).opacity === 0`; `splashAt(0.16).opacity === 1 && splashAt(0.16).running`; `splashAt(0.20).veil === 1`; `splashAt(0.26).opacity === 0`; `splashAt(0.30).running === false`. `burstPlan({x:500,y:800},{width:1000,height:800},14)` has length 14, gives the same output twice, and every colour is one of the four fire colours. No colour has green above red: `color[1] <= color[0]`.
- [ ] **Step 3:** Run `npx vitest run tests/unit/splash.test.js`. Expected: FAIL, module missing.
- [ ] **Step 4:** Implement `src/fluid/splash.js`, then run the tests. Expected: PASS.
- [ ] **Step 5: Write failing browser tests** in `tests/browser/splash.spec.js`:
  - `bursts on the way down and again after scrolling back`: go to 0.12, 0.17, 0.10, 0.17. `data-bursts` goes 0, 1, 1, 2, and `data-splash` is `burst` at each 0.17.
  - `has no green while it fills the screen`: at 0.17, 0.20 and 0.23, take a screenshot of the stage. Pixels with `g > r + 24 && g > 90` are under 0.5%.
  - `reload mid-splash shows the burst`: go to 0.19, reload, wait for `html.gel-ready`. `data-splash` is `burst`.
  - `falls back to the gel splatter when the fluid cannot start`: open `/?fluid=off`, a test-only switch read in `live.js` that makes `createFluid` reject. At 0.17, `html.gel-ready` is still set and `data-splash` is `idle`.
- [ ] **Step 6:** Run `npx playwright test tests/browser/splash.spec.js`. Expected: FAIL.
- [ ] **Step 7:** Implement `src/fluid/sim.js` by adapting the downloaded source as listed above, with the MIT licence text in `src/fluid/LICENSE` and a header comment naming the author. Wire it into `live.js` and `renderer.js`. Add `#fluid` (position absolute over `#gel`, `pointer-events: none`, `aria-hidden`).
- [ ] **Step 8:** Run the splash tests, then the full `npm test` and `npx playwright test`. Expected: all PASS. Screenshot 0.16, 0.18, 0.22 and 0.25 in the Browser pane, and confirm the burst fills the screen and reads as fire.
- [ ] **Step 9: Commit** `feat: fire fluid burst replaces the gel splatter`.

### Task 3: Sharper story words with scroll-driven reveal

**Files:**
- Create: `src/words.js`
- Modify: `index.html` (chapters 1 to 4), `src/story.js`, `src/styles/story.css`, `tests/browser/story.spec.js` (new headlines)
- Test: `tests/unit/words.test.js`

**Interfaces:**
- Produces: `splitWords(element) -> HTMLElement[]`, which wraps each word of `element` in `<span class="word">` and keeps the text readable by screen readers as one string. `wordsShown(progress, count) -> number[]` gives each word's opacity from 0 to 1, with words appearing in order across progress 0..1, each fading over 1/count. Later tasks use both.
- The copy, exact: Chapter 1, h2 "The call comes at 2 a.m. You already know.", p "Someone's son. Someone's teammate. Gone before the ambulance." Chapter 2, h2 "One bottle became two. Two became the street.", p "The refills ran out. The need didn't." Chapter 3, h2 "Seventeen. A toothache. Sixty Vicodin, no questions asked.", p (founder's voice, in a `<blockquote>`) "Doctors and dentists handed OxyContin and extra-strength Vicodin to kids in high school. I was one of them." Chapter 4, h2 "Strong. Fast. Seventeen. Nobody saw it coming, least of all him.", p "Good grades. Good knees. No warning signs." The `when` labels stay as they are.
- In `story.js`, each chapter's h2 words reveal across the first 40% of that chapter's shown range.

- [ ] **Step 1: Write failing tests.** `wordsShown(0, 4)` is `[0,0,0,0]`; `wordsShown(1, 4)` is `[1,1,1,1]`; `wordsShown(0.5, 4)` gives words 0 and 1 at 1 and words 2 and 3 at 0; the output is non-decreasing across words for any progress. `splitWords` on `<h2>A b c</h2>` gives 3 spans, and the h2's `textContent` is still `A b c`.
- [ ] **Step 2:** Run `npx vitest run tests/unit/words.test.js`. Expected: FAIL.
- [ ] **Step 3:** Implement `src/words.js`. Update the copy in `index.html` and the `CHAPTERS` table in `story.spec.js`, and hook the reveal into `story.js`. `release()` removes the word opacities.
- [ ] **Step 4:** Run `npm test && npx playwright test tests/browser/story.spec.js`. Expected: PASS.
- [ ] **Step 5: Commit** `feat: new chapter words, revealed word by word`.

### Task 4: The Count

**Files:**
- Create: `src/count.js`, `src/sections.js`, `src/styles/sections.css`
- Modify: `index.html` (a `<section id="count">` after `#story`), `src/live.js` (start and stop sections with the moving version), `src/main.js`
- Test: `tests/unit/count.test.js`, `tests/browser/sections.spec.js`

**Interfaces:**
- Consumes: `DEATHS`, `SOURCES`, `totalDeaths()` (Task 1); `splitWords`, `wordsShown` (Task 3).
- Produces:
  - `countAt(progress, deaths) -> { years: number, running: number, growth: number[] }`. Over progress 0..0.8, `years` goes from 0 to 27 (bars fully drawn). `running` is the total of the fully shown years plus the share of the current year. `growth[i]` is year i's bar fill from 0 to 1. From 0.8 to 1, everything is full and the closing words show.
  - `startSection(element, onProgress) -> { stop() }` in `src/sections.js`. It is a ScrollTrigger over the section from top-top to bottom-bottom and is reused by Tasks 5 and 7.
- Markup: an h2 "The Count"; an accessible `<table>` holding every year (visually hidden in the moving version, shown in the still version); an `<svg>` bar chart drawn from `DEATHS` with provisional years hatched; and a counter `<p class="tally">` showing `running` formatted `en-US`, with the label "Americans dead of overdoses since 1999". The closing block: "2025: 69,973. They call it progress."; the founder quote from the design, attributed through `settings.founderName`; "Every number here is a minimum." and the three reasons from the design; a sources list from `SOURCES`.
- The section is 320vh tall with a sticky stage of 100vh.

- [ ] **Step 1: Write failing unit tests.** `countAt(0, DEATHS).running === 0`; `countAt(0.8, DEATHS).running === totalDeaths()`; `countAt(1, DEATHS).years === 27`; `running` is non-decreasing over 101 evenly spaced progress values; `countAt(0.4, DEATHS)` equals itself on a second call.
- [ ] **Step 2: Write failing browser tests.** At section progress 0.9, `.tally` text equals `totalDeaths().toLocaleString('en-US')` and the quote is visible. Scroll 0.9, then 0.2, then 0.9, and the tally is identical both times at 0.9. The table has 27 data rows.
- [ ] **Step 3:** Run both. Expected: FAIL.
- [ ] **Step 4:** Implement it. The counter scrambles its last digits only while scrolling is moving, and settles to the exact value at rest.
- [ ] **Step 5:** Run `npm test && npx playwright test`. Expected: PASS. Screenshot it at 1440, 390 and 844×390.
- [ ] **Step 6: Commit** `feat: The Count, deaths 1999-2025`.

### Task 5: Why I started NarcanNet

**Files:**
- Create: `src/memorial.js`
- Modify: `index.html` (`<section id="why">` after `#count`), `src/settings.js` (`founderName: null`), `src/campaign.js` or a small `src/founder.js` that fills `.founder-name`, `src/styles/sections.css`
- Test: `tests/unit/memorial.test.js`, `tests/browser/sections.spec.js`

**Interfaces:**
- Consumes: `startSection`, `wordsShown`.
- Produces: `NAMES = ['John', 'Jeff', 'Vince', 'Dave', 'Jason', 'Danny', 'Bear', 'Billy']`; `memorialAt(progress) -> { intro: number, names: number[], more: number, family: number }`. `intro` (the three loss sentences) rises over 0 to 0.2. Each name fades in over its own 0.05 slice between 0.25 and 0.65 and stays. `more` ("And the list goes on.") rises over 0.68 to 0.74. `family` (the parents passage) rises over 0.78 to 0.92.
- The copy is exact from the design's "Why I started" bullet. Signature: `— <span class="founder-name">` with `settings.founderName ?? "NarcanNet's founder, Philadelphia"`.
- The section is 360vh tall with a sticky stage. Names are set large in the display face, and John's is set first and alone.

- [ ] **Step 1: Write failing tests.** `memorialAt(0).names` is all 0; `memorialAt(1).names` is all 1; `memorialAt(0.5).names` has its first entries at 1 and its last at 0, non-increasing; `NAMES.length === 8`; the signature falls back to the placeholder when `founderName` is null, and uses the name when it is set.
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement it.
- [ ] **Step 4:** Run `npm test && npx playwright test`. Expected: PASS. In the browser, at section progress 0.5, some names show and some don't. Going to 1, then back to 0.5, shows the same set.
- [ ] **Step 5: Commit** `feat: founder story and memorial names`.

### Task 6: Map data

**Files:**
- Create: `scripts/build-map-data.mjs`, `src/map/data/americas.json`, `src/map/data/places-us.json`, `src/map/data/SOURCES.md`
- Modify: `package.json` (`"map:data": "node scripts/build-map-data.mjs"`, dependency `d3-geo`)
- Test: `tests/unit/map-data.test.js`

**Interfaces:**
- Produces:
  - `americas.json`: `{ projection: { type: 'mercator', center: [-80, 10], bounds: [[-170, -56], [-30, 72]] }, dots: number[] /* flat lon,lat pairs on a 0.6° land grid */, coast: number[][][] /* simplified lon,lat rings, Natural Earth 50m land */, states: number[][][] /* US + Canada + Mexico admin-1 lines, 50m */, cities: Array<{ name, lon, lat, rank }> /* Natural Earth 10m populated places in the bounds; rank = scalerank */ }`.
  - `places-us.json`: `Array<[name, lon, lat]>` of US Census Gazetteer incorporated places (`LSAD` city, town, borough, village), loaded lazily at deep zoom.
- Sources: Natural Earth 50m land, 50m admin-1 lines and 10m populated places (public domain) from `https://github.com/nvkelso/natural-earth-vector` (geojson folder), and the Census Gazetteer `https://www2.census.gov/geo/docs/maps-data/data/gazetteer/2024_Gazetteer/2024_Gaz_place_national.zip`. Raw downloads go to `vendor-src/map/`, and the script reads them by path.

- [ ] **Step 1: Download** the four raw files into `vendor-src/map/`. Note their sizes in the ledger.
- [ ] **Step 2: Write failing tests.** `americas.json` cities include Philadelphia within 0.2° of (-75.16, 39.95); `dots.length / 2` is between 8,000 and 40,000; every dot is inside the bounds; `places-us.json` includes `Camden` in NJ within 0.2° of (-75.11, 39.94); file sizes are under 1.5 MB and 1.2 MB.
- [ ] **Step 3:** Run. Expected: FAIL.
- [ ] **Step 4:** Write the script: point-in-polygon land test on the grid; coastline simplified to 0.05°; coordinates rounded to 3 decimals. Run `npm run map:data`.
- [ ] **Step 5:** Run the tests. Expected: PASS.
- [ ] **Step 6: Commit** `feat: Americas map data from Natural Earth and Census` (data files, script and SOURCES.md, without `vendor-src`).

### Task 7: The Network maps

**Files:**
- Create: `src/map/spread.js`, `src/map/zoom.js`, `src/map/labels.js`, `src/map/draw.js`, `src/map/network.js`
- Modify: `index.html` (`<section id="network">` after `#why`), `src/styles/sections.css`, `src/live.js`
- Test: `tests/unit/spread.test.js`, `tests/unit/zoom.test.js`, `tests/unit/labels.test.js`, `tests/browser/network.spec.js`

**Interfaces:**
- Consumes: `americas.json`, `places-us.json`, `startSection`, `d3-geo` `geoMercator`.
- Produces:
  - `SPREAD`, an ordered list of city names, exact. **Philadelphia**. East: Camden, Wilmington, Trenton, New York, Newark, Baltimore, Washington, Boston, Providence, Hartford, Pittsburgh, Richmond, Norfolk, Charlotte, Atlanta, Jacksonville, Orlando, Tampa, Miami. West: Los Angeles, San Diego, San Francisco, Oakland, Sacramento, Portland, Seattle, Las Vegas, Phoenix. Middle: Chicago, Detroit, Columbus, Cleveland, Cincinnati, Louisville, Nashville, St. Louis, Indianapolis, Kansas City, Minneapolis, Denver, Albuquerque, Dallas, Houston.
  - `spreadAt(progress) -> { nodes: Array<{ name, on: number }>, links: Array<{ from, to, drawn: number }> }`. Philadelphia is on at 0.02. The others light up in order over 0.08 to 0.85. Each node links to its nearest already-lit node and, for East nodes, also its second-nearest. A link draws over the 0.03 before its node lights.
  - `zoomBy(t, factor, [cx, cy], view) -> t` and `panBy(t, dx, dy, view) -> t`, where `t = { k, x, y }` and `k` is clamped to 1..64. `clampView(t, view)` keeps the map covering the frame.
  - `visibleLabels(cities, t, view, project) -> Array<{ name, x, y, size }>`, by zoom tier: rank ≤ 2 from k ≥ 1, ≤ 5 from k ≥ 3, ≤ 8 from k ≥ 8, all Natural Earth places from k ≥ 16, Census places from k ≥ 24. Labels are greedy collision-free in rank order, and Philadelphia always shows.
  - `startNetwork(section, { live }) -> { stop() }`.
- Look: background `#0A0A0A`; land dots blue-white `rgba(200,220,255,a)`, brighter along the coasts; the left map's network lines thin and white, linking the 60 biggest cities to their 3 nearest, with a slow time-based shimmer. The right map uses the same land in dim blue-grey, and the spread lines and nodes in `#FF4F00` with an additive glow and a white-hot core on Philadelphia. Each map has a title: left "The Americas", right "NarcanNet, from Philadelphia". The notice line sits under both.
- Interaction on the right map only: Ctrl or ⌘ + wheel zooms; a two-finger pinch zooms (`touch-action: pan-y` on the canvas); a plain wheel and a one-finger drag scroll the page. "+", "−" and "Reset" buttons. "Explore the map" toggles explore mode, where the wheel zooms, dragging pans and arrow keys pan; Esc or the button leaves it. Every control is reachable by keyboard and has an accessible name.
- Layout: side by side from 900px up; stacked below that, right map second. The section is 300vh with a sticky stage, and the spread is scrubbed by section progress.

- [ ] **Step 1: Write failing unit tests.**
  - `spreadAt(0)` has every node at 0. `spreadAt(0.03)` has only Philadelphia on. `spreadAt(1)` has every node at 1 with `SPREAD.length` nodes. Identical inputs give identical outputs.
  - `zoomBy({k:1,x:0,y:0}, 0.5, …).k === 1`; `zoomBy` to 100 gives `k === 64`; the point under the cursor stays fixed when zooming. After `clampView`, the map's edges never come inside the frame.
  - At k = 1, labels include Philadelphia and New York and exclude Camden. At k = 30, centred on Philadelphia, labels include Camden. No two returned labels overlap.
- [ ] **Step 2: Write failing browser tests** in `network.spec.js`:
  - `plain wheel over the map scrolls the page`: `scrollY` increases and the map's `data-zoom` stays `1`.
  - `ctrl+wheel and the + button zoom`: `data-zoom` > 1.
  - `explore mode pans with arrow keys and leaves on Escape`.
  - `zoomed map stays in frame after resize`: zoom to 8, resize from 1440×900 to 390×844, and `data-zoom` ≥ 1, with the canvas's drawn bounds still covering the frame (read via `data-view`).
  - `spread rewinds`: at 0.5, then 1, then 0.5, the `data-lit` count is the same both times at 0.5.
  - `no outside requests`: every request made during the test goes to the page's own origin.
- [ ] **Step 3:** Run. Expected: FAIL.
- [ ] **Step 4:** Implement it. Redraw only when the progress, zoom or size changes; the left map's shimmer runs at 30 fps and pauses when off screen.
- [ ] **Step 5:** Run `npm test && npx playwright test`. Expected: PASS. Screenshots at 1440, 390 and 844×390: right map at the end of the spread, and zoomed to Philadelphia at k = 30.
- [ ] **Step 6: Commit** `feat: The Network maps with spread from Philadelphia and zoom`.

### Task 8: Still version, credits, README, final checks

**Files:**
- Modify: `src/styles/sections.css`, `index.html` (footer credits), `README.md`
- Test: `tests/browser/sections.spec.js`

**Interfaces:**
- Consumes: everything above.

- [ ] **Step 1: Write failing browser tests.** With `reducedMotion: 'reduce'`, all 27 bars are full, `.tally` shows the total, all 8 names are visible, and the right map's `data-lit` equals `SPREAD.length`. The same applies with WebGL blocked, using the existing technique in `review.spec.js`. The footer has credits naming Pavel Dobryakov (MIT), Natural Earth, the US Census Bureau and the CDC.
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement the still layouts (no sticky, everything shown) and the footer credits. In the README: the `founderName` setting, `npm run map:data`, and the new pre-launch items (ask the families before their names go public; a lawyer reads the dentist and doctor lines and the founder quote; re-check CDC numbers before launch).
- [ ] **Step 4:** Run `npm test`, `npx playwright test` and `npm run build`. Expected: all pass, and the build succeeds. In the built site, measure fps through the splash and the maps at 1920×1080. Expected: 30 fps or better.
- [ ] **Step 5: Commit** `feat: still version and credits for the new sections`.
