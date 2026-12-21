# Handoff Spec: Responder Console ("Philly Block")

Source: the founder's brief (2026-12-08), the recording `20261208-0807-17.1539190.mp4` (an "Agent city" dashboard used as layout reference),
the NarcanNET logo banner (red brick mesh), and the map hero screenshot marked "Even size".
The reference is a layout and mood guide only. Build our own art, data and labels. Do not copy its city render, icons or copy.

> **Status:** concept. NarcanNet is not live. Every number on this console is demo data and must be labelled as such
> (same rule as the map: "Planned: how the network could grow").

> **Built 2026-12-08:** the block is a 3D scene (`src/console/city.js`), not a flat drawing. Streets light first, then the
> buildings rise from the ground as the section scrolls into view. Browsers without WebGL get `public/console-city.webp`.

## Overview

A dark control-room screen for a nurse responder. It has three zones:

1. **Left rail, top**: three square monitors.
   1. AI output, in the site's special fonts.
   2. Heart rate (BPM), with a moving digital trace.
   3. Oxygen (SpO₂), the same as the heart-rate monitor with its colours inverted.
2. **Left rail, below the monitors**: AI input box. Voice first, typing second.
3. **Right**: an isometric "Philly block" of red-brick rowhomes in place of the reference's glass towers. Below the block sit two panels:
   - **READY2RESPOND**: nurse check-in with a thumbprint, confirming they carry Narcan.
   - **Route**: a map with a car, the ETA, and turn-by-turn directions from the nurse to the overdose.

Who uses it: a nurse on call, possibly moving, possibly one-handed, under stress. That is why voice is the main input and the targets are big.

## Layout

12-column grid, `--gutter` outer padding, 16px gaps (`space-4`). Max width 1600px, matching the site.

```
┌───────────────┬──────────────────────────────────────────┐
│ [1] AI OUTPUT │                                          │
│   (square)    │        PHILLY BLOCK (isometric)          │
├───────┬───────┤   red-brick rowhomes, equal height,      │
│[2] BPM│[3]SpO₂│   packed tight, black outlines           │
├───────┴───────┤                                          │
│ AI INPUT      │                                          │
│ (voice first) ├────────────────────┬─────────────────────┤
│               │ READY2RESPOND      │ ROUTE + ETA         │
└───────────────┴────────────────────┴─────────────────────┘
   cols 1–4                cols 5–12 (block), 5–8 / 9–12 (panels)
```

- Left rail: 4 columns, min 340px, max 440px.
- Monitor 1: full rail width, `aspect-ratio: 1 / 1`.
- Monitors 2 and 3: half width each, `aspect-ratio: 1 / 1.15`.
- Block canvas: cols 5–12. Height is `min(62vh, 640px)`.
- Bottom panels: 50/50 split under the block. Height is 260px.

## Design Tokens Used

New tokens go in `src/styles/tokens.css`. Values for the new tokens were sampled from the logo banner.

| Token | Value | Usage |
|-------|-------|-------|
| `--brick` (new) | `#694343` | Rowhome brick face (sampled from banner mesh) |
| `--brick-dark` (new) | `#4E2928` | Shaded brick side, mortar gaps, recessed windows |
| `--brick-mesh` (new) | `#393940` | Panel background behind mesh texture (banner centre band) |
| `--outline` (new) | `#0A0A0A` (= `--ink`) | 2px black outline on every building edge |
| `--mint` (new) | `#89E0B5` | Heart trace, "ready" state, ok values (logo pulse line) |
| `--signal-blue` (new) | `#2A8DED` | Route line, car, SpO₂ trace (logo "NARCAN" blue) |
| `--orange` | `#FF4F00` | Alerts: overdose pin, "OD reported", record button |
| `--ember` | `#D54715` | Alert hover/pressed |
| `--ground` | `#1E1E1E` | Panel fill |
| `--ink` | `#0A0A0A` | Page background |
| `--lime` | `#DAF1CA` | Body text on dark |
| `--display` | Bricolage Grotesque 800 | Panel titles, big numbers |
| `--text` | Atkinson Hyperlegible | All body, labels, directions (legibility under stress) |
| `--stencil` / `--shade` / Truetypewriter PolyGlott | special fonts | AI output monitor only (see Components) |
| `space-2/4/6` | 8 / 16 / 24px | Inner gaps / grid gap / panel padding |
| `radius-panel` (new) | 18px | Panels (reference uses soft ~16–20px corners) |

Panel surface: `--ground` at 92% opacity, a 1px `rgb(255 255 255 / .06)` border, and the banner's mesh as a texture.
The mesh can reuse `materialLayers({ material: 'mesh', strength: 35, scale: 12 })` from `src/editor/materials.js`.
Move that helper out of `editor/` first, because the editor is dev-only and is not shipped in the build.

## Components

| Component | Variant | Props | Notes |
|-----------|---------|-------|-------|
| `PhillyBlock` | canvas/SVG isometric | `rows`, `cols`, `pins[]` | Replaces the reference towers. **Equal height** rowhomes (2–3 storeys, one height token), packed with 0–2px gaps, in blocks along streets. Faces are `--brick`, sides `--brick-dark`, and every edge has a 2px `--outline`. Add window grids, cornices and stoops. Streets keep the glowing grid lines, but in `--orange` at 40% instead of purple. Pins: nurse (mint dot) and overdose (orange pulse). |
| `AiOutputMonitor` | square | `messages[]`, `font` | Streams AI replies. Font: Truetypewriter PolyGlott for body. The headline line uses `--stencil` or `--shade`. Text ≥ 18px. |
| `VitalMonitor` | `bpm` | `value`, `trace[]`, `status` | Big number (`--display`, 64px) plus "BPM". The ECG trace scrolls right-to-left. Mint on `--ground`. |
| `VitalMonitor` | `spo2` (inverse) | same | Same component, colours inverted: mint panel fill, `--ink` trace and numbers. Unit "SpO₂ %". The trace is a pleth wave, not an ECG spike. |
| `AiInput` | voice-first | `listening`, `transcript` | Large mic button (72px, `--orange`) with a live waveform. "Type instead" opens a text field. Send is on the right. |
| `ReadyCheckIn` | READY2RESPOND | `state`, `onVerify` | Thumbprint pad (120px). States: idle, alerted, scanning, verified, failed. Copy: "Hold thumb to confirm you have Narcan". |
| `RoutePanel` | map | `from`, `to`, `eta`, `steps[]` | Mini street map. Car icon moves along a `--signal-blue` route. ETA chip ("4 min · 0.9 mi") and the next turn in big type, with the step list below. |
| `StatChip` | small | `label`, `value`, `tone` | Reuse for "Live", "Demo data", and "Ready". |

## States and Interactions

| Element | State | Behavior |
|---------|-------|----------|
| ReadyCheckIn | Idle | Grey pad. Label "On call. Not alerted." |
| ReadyCheckIn | Alerted | Orange ring pulses at 1.2s. Heading "OD reported 0.6 mi away". Vibrate (if allowed). Map pin pulses. |
| ReadyCheckIn | Scanning | Press and hold for 1s. The ring fills clockwise. Release early to cancel. |
| ReadyCheckIn | Verified | Mint ring and check. "READY2RESPOND: Narcan confirmed". RoutePanel unlocks. |
| ReadyCheckIn | Failed | Shake 300ms. "Not read. Try again or tap *Confirm without print*." Always offer the fallback, because gloves and wet hands fail. |
| AiInput mic | Hover | `--ember` background. |
| AiInput mic | Listening | Live waveform. The button shows a stop square. `aria-pressed="true"`. |
| AiInput mic | Denied | The mic is crossed out. "Mic blocked. Type instead." Focus moves to the text field. |
| VitalMonitor | Out of range | BPM < 50 or > 120, or SpO₂ < 90: the number turns `--orange` and the label shows "Low"/"High". Colour is never the only signal. |
| VitalMonitor | No signal | Flat dashed line and "No reading". The number shows "--". |
| RoutePanel | Before verify | Blurred with the label "Confirm READY2RESPOND to see route". |
| RoutePanel | En route | The car moves. ETA counts down. The next turn is highlighted. |
| PhillyBlock | Hover pin | Tooltip card (reference style: dark glass, small icon, two lines). |
| Panel ↗ button | Click | Expands the panel to a full-screen sheet. Esc closes it. |

## Responsive Behavior

| Breakpoint | Changes |
|------------|---------|
| Desktop (>1024px) | Layout as drawn. |
| Tablet (768–1024px) | The left rail becomes the top row: AI output, BPM and SpO₂ side by side. The block takes full width. Panels stay 50/50. The input is pinned at the bottom. |
| Mobile (<768px) | Single column, ordered by urgency: **ReadyCheckIn → Route → Vitals → AI output → Block**. AiInput is a sticky bottom bar with the mic centred. The block drops to a static image (no canvas) to save battery. Respect the music button's corner. |

## Edge Cases

- **No alert:** ReadyCheckIn is idle and the route is hidden. The block shows nurses only.
- **Two nurses alerted:** both show on the block. The first verified gets the route; others see "Covered by another responder".
- **Long AI text:** the monitor scrolls inside with fade masks top and bottom. Never truncate medical instructions.
- **Long street names / other languages:** wrap them. The next-turn line can be at most 2 lines, with smaller text after that.
- **Slow connection:** vitals and ETA show "updated 12s ago" when stale for more than 10s. Skeleton bars while the first load is pending.
- **No GPS:** "Location off. Turn on location to get directions." plus a button to open the phone's map app.
- **No WebAuthn / no fingerprint sensor:** fall back to a PIN or a "Confirm I have Narcan" hold button.
- **Demo mode:** a permanent "Demo data" chip on every panel.

## Animation / Motion

| Element | Trigger | Animation | Duration | Easing |
|---------|---------|-----------|----------|--------|
| ECG trace | Always | Scrolls left. Spike every 60/BPM s | continuous | linear |
| SpO₂ pleth | Always | Smooth wave, same speed | continuous | linear |
| Big numbers | Value change | Digit roll (odometer) | 400ms | `cubic-bezier(.2,.8,.2,1)` |
| Alert ring | Alerted | Scale 1 to 1.08, opacity pulse | 1200ms loop | ease-in-out |
| Thumb ring | Hold | Stroke fill 0–100% | 1000ms | linear |
| Car | En route | Moves along the path | live | linear |
| Street glow | Always | Light dashes run along streets | 3s loop | linear |
| Panel open | ↗ click | Grow from panel rect (FLIP) | 280ms | ease-out |

**prefers-reduced-motion:** traces freeze to the last frame with the number still updating. Pulses become a static ring. The car jumps between steps. Street glow is off.

## Accessibility Notes

- **Focus order:** ReadyCheckIn → Route → AiInput → AI output → BPM → SpO₂ → block pins. When alerted, focus moves to ReadyCheckIn.
- **Roles:**
  - ReadyCheckIn is `role="button"` with `aria-describedby` for the hold instruction.
  - The vitals use `role="img"` with a live text alternative ("Heart rate 72 BPM, normal").
  - The AI output is `aria-live="polite"`. The alert banner is `role="alert"`.
- **Keyboard:**
  - Space or Enter held for 1s equals a thumb hold.
  - M toggles the mic.
  - Esc closes expanded panels.
- **Screen readers:** announce "Overdose reported, 0.6 miles", "Narcan confirmed", and each next turn.
- **Contrast:**
  - Brick-red is decorative only. Never put text on `--brick` without a `--ground` plate.
  - Mint on `--ground` and ink on mint both pass AA. Check orange text at ≥ 18px bold.
- **Touch:** targets ≥ 48px. Thumb pad ≥ 120px.

## Open Questions (for founder)

1. Is the thumbprint real biometric verification (WebAuthn/passkey on the nurse's phone) or a visual confirm in this concept? Real biometrics never leave the device. We only get a yes/no.
2. Where do BPM and SpO₂ come from: a wearable on the patient, the nurse's own watch, or demo only?
3. Map provider for real directions (Mapbox / Google / OSM) and the cost of live routing.
4. Does the console live on the public site as a demo, or in a separate app for nurses?
5. ~~"Even size" note~~ Answered 2026-12-08: once YMOUS drops, the tagline comes up beside ANON, nearly its size: ANON = A Network Of Nurse's (`measure` in `src/map/anon-title.js`). On phones it goes underneath, on two lines. Every letter is built of small teal and white ones, and "Pause letters" stops them. "and short for anonymous" is already gone.
