# NarcanNet launch site: design

Status: waiting for approval. Nothing is built.

Items marked **[my call]** are proposals you have not confirmed. Everything else comes from your messages or your logo file.

## Why this exists

NarcanNet will be a network of N.U.R.S.E. volunteers (Narcan Urgent Response System Educator) who carry Narcan and respond, or hand theirs to someone who can, when an overdose happens nearby. It is not running yet. The site must make people feel how ordinary the start of an addiction can be, then turn that feeling into help to launch the network.

## Goals

1. Give visitors an opening they remember: the logo's drop squeezes out of its disc and becomes the world of the site.
2. Tell one addiction story backward, controlled entirely by scrolling.
3. Explain the network in under a minute of reading.
4. Get visitors to do one of three things: donate, join the N.U.R.S.E. list, or join the bracelet waitlist.

## Not in this project

- The live network: alerts, location matching, the AI check-in, bracelet data, accounts, and public/private key security. That is a separate project with its own design.
- Selling bracelets or taking card details on our own pages.
- Teaching overdose response in place of proper training.

## What would make it a failure

- Anyone believes the network or bracelet protects them today.
- The story shames people who use drugs.
- The effect is beautiful, but visitors cannot find how to help.
- Invented statistics, testimonials, donor counts or partner logos.

## Approaches considered

| Approach | Trade-off | Result |
|---|---|---|
| A. Gel drawn by Three.js, shaped by scroll position, with a touch ripple | Rewinds exactly and uses the real logo shapes; the wobble needs hand-tuning | **You picked this** |
| B. Live fluid simulation | Very alive, but each frame depends on the last, so it cannot truly rewind; heavy on phones | Rejected |
| C. Pre-rendered 3D film | Most realistic, but a heavy download, slow to change, and cannot react to visitors | Rejected |

## Page structure

The page has two parts. The story is a pinned full-screen scene scrubbed by scrolling. The campaign below it scrolls normally, so the text and forms are easy to use. **[my call: your blueprint ended at the call to action; three separate asks need more room than its last 10%.]**

A small "Help us launch" button stays visible throughout and skips to the campaign. **[my call]**

### Part 1: the story (percentages are of the pinned scene)

| Scroll | What happens |
|---|---|
| 0–5% | Full logo on the dark grain background, heartbeat pulsing. The wordmark and tagline then slide back and fade. |
| 5–10% | The lime drop loosens and sinks to the bottom rim of the orange disc. |
| 10–15% | The rim bulges. The drop squeezes through, stretches to a thin neck, snaps off and falls. The disc's rim springs back. |
| 15–20% | The drop hits the bottom of the screen, flattens, and bursts into thick jelly lobes and beads that wobble and settle. |
| 20–25% | The jelly floods the screen. Its surface bends the view like a lens and opens onto Chapter 1. |
| 25–42% | **Chapter 1, The Aftermath.** Dark and heavy, with a slow warp and slight color split. The heartbeat line is weak and uneven. |
| 42–58% | **Chapter 2, The Refills.** Empty orange bottles, missed calls, isolation. The gel pulls upward like film rewinding. |
| 58–75% | **Chapter 3, The Dentist.** A toothache, the chair lamp, a prescription pad: 60 Vicodin. The clean lime glow returns. |
| 75–90% | **Chapter 4, The Athlete.** Bright, sharp, energetic. No distortion and no warning signs. |
| 90–100% | The heartbeat becomes strong and steady, and the gel gathers back into the NarcanNet mark. Line: "It doesn't start on the street. It starts with one prescription." |

The heartbeat line runs along the bottom as the progress bar through all four chapters.

### Part 2: the campaign (normal scrolling)

1. **What NarcanNet is.** The N.U.R.S.E. meaning spelled out, and what a volunteer agrees to: carry Narcan or keep it at home or in the car; respond when closest; or pass it to someone who can.
2. **How it will work.** A four-step diagram, labelled "Planned": the bracelet notices dangerous heart-rate or oxygen changes; the AI tries to reach the wearer; with no answer, 911 and the two closest N.U.R.S.E. volunteers are alerted; then the sponsor and family.
3. **Privacy.** One plain sentence saying the network is being designed around public/private key cryptography, so that only the right people can read an alert. No claim that it is secure today.
4. **Three ways to help.** Fund the launch (the main ask), become a N.U.R.S.E., sponsor someone.
5. **Footer.** "NarcanNet is not live. In an emergency, call 911." Also the 988 Lifeline and the SAMHSA helpline, 1-800-662-4357.

## The fundraising campaign [my call]

**Name:** Keep the Pulse.

**Message:** "Volunteers carry the Narcan. You keep the network awake."

**Why this angle:** most responders will be volunteers, so the money goes to the part nobody sees: servers, fixes, testing and support. The heartbeat line is already in the logo, and the story ends with it returning to strength, so the ask finishes the story.

- Monthly giving is offered first, because keeping a network running is a monthly cost. One-time giving sits beside it.
- Suggested amounts: $10, $25, $50, or any amount. We say what an amount pays for only when you have real costs.
- Early supporters are called Founding Donors. A goal or counter appears only when it can show real numbers.
- A share button and a share image built from the splatter, with the line "It starts with one prescription."

## Look and sound

- **Brand colors, exact:** `#FF4F00`, `#D54715`, `#DAF1CA`, `#0A0A0A`, and the `#1E1E1E` background from your blueprint. The wordmark stays as drawn in the logo file.
- **Type [my call]:** a distinctive display face for headlines and a highly readable text face, stored with the site. The wordmark's look must not depend on a visitor having Segoe UI, so its letters become outlines, if the font's license allows; otherwise a close licensed match, shown to you first.
- **Chapter art [my call]:** flat silhouettes in brand colors. Each chapter has one main silhouette formed by the gel, plus at most three simple props. No needles, no visible injury, no real person's likeness.
- **Words [my call]:** the person is never called a "junkie." Donors and families respond to a person, and shame keeps people from asking for help. Chapter 1 can still be raw.
- **Sound:** none.

## How the liquid must behave

- **Exact rewind.** One scroll value decides every shape, position, color and line of text. The same scroll position always gives the same scene, whichever way the visitor arrived. Jelly wobble is a fading wave measured from the moment of impact in scroll distance, not a running simulation.
- **Background motion.** The heartbeat and the slow warp may move on a clock. They never change where the story is.
- **Touch ripple.** The cursor or a finger dents the gel and it springs back. The ripple fades fully to nothing and never changes the story. It never blocks scrolling on a touch screen.
- **Real logo shapes.** In the logo's 1500 × 560 space, after its icon offset: disc center (280, 280), radius 150; drop bulb center (280, 308), radius 78; drop tip (280, 160). The gel scene must line up with the logo at 0% with no visible jump.
- **Material.** Thick, glossy and slightly see-through, with lime body, orange edge light and the logo's grain. It should read as jelly, not water or smoke.

## How it is built [my call]

- A static site: Three.js for the gel, GSAP ScrollTrigger for scroll control, Vite to package it. Any ordinary web host can serve it.
- The gel is one full-screen shader that blends simple distance shapes, which gives the bulge, neck, snap and splatter naturally.
- Chapter silhouettes are drawn as SVG and converted to distance textures, so the gel can flow from one into the next.
- Headlines, story text, buttons and forms are normal page text over the canvas, never pixels inside it.
- Separate parts: scroll timeline, gel renderer, touch ripple, chapter content, campaign forms, and one settings file for links and amounts.

## Forms and donations [my call]

- **Donate** opens a hosted donation page from a provider you choose. Card details never touch this site.
- **N.U.R.S.E. list** asks for name, email, ZIP code, and whether the person can respond, hand off Narcan, or both.
- **Bracelet waitlist** asks only for the sponsor's name and email. It asks nothing about the person they are worried about. The copy says that person must agree to wear the bracelet.
- Until you supply the donation link and a form destination, those buttons say "Opening soon." They never pretend that a signup or gift went through.
- No "tax-deductible" wording until you confirm the organization's status.

## Phones, accessibility and slow devices

- Phones get fewer splatter beads and a lower drawing resolution. Resolution drops automatically if frames run slow.
- Targets: about 60 frames per second on a recent laptop, and at least 30 on a mid-range phone.
- Visitors who turn off motion get still chapter scenes in normal scrolling, with all the same text.
- If 3D graphics are unavailable, the same still version appears.
- Keyboard use, visible focus, readable contrast and proper form labels throughout. No flashing.

## Before public launch (yours to settle)

1. A lawyer checks the name, since "Narcan" is another company's trademark, and the use of "nurse," which many states restrict. The site always writes N.U.R.S.E. with its meaning nearby. **[my call]**
2. Confirm the alert order. Your message put 911 after the volunteers and family. This design alerts 911 and the volunteers together. **[my call]**
3. Choose the donation provider, the form destination and the web address, and confirm nonprofit status.
4. Add a privacy notice before collecting any names or emails.

## Done means

- Scrolling down, up, quickly, and jumping to any point always shows the correct scene.
- The opening lines up with the logo, and the squeeze, snap and splatter read as jelly.
- The site works at 320, 768, 1280 and 1920 pixels wide, with motion off, and without 3D graphics.
- A visitor can reach all three ways to help from anywhere in the story.
- "Not live yet" and "call 911" appear beside the network explanation and beside the bracelet waitlist.

## Left to the builder

Exact fonts, easing and wobble values, silhouette drawing, final wording within the rules above, and spacing.
