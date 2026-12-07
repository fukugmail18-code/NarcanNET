# NarcanNet site, version 2: design

Status: waiting for approval. Builds on `docs/2026-12-06-narcannet-site-design.md`; everything there still holds unless this document changes it.

Items marked **[my call]** are proposals you have not confirmed. Everything else comes from your messages.

## Why this change

The first version tells one invented story. Version 2 tells yours: a Philadelphia graduating class, a brother, a family. It shows the size of the loss with real numbers, and it shows NarcanNet as a network that starts in Philly and spreads. The opening splash must look like an explosion that makes a new world, not a cheap green splatter.

## Your decisions so far

- **Splash:** the drop falls with the scroll; at impact it bursts into a fluid simulation in the style of WebGL Fluid Simulation (Pavel Dobryakov, MIT licence, credited in the footer). Scrolling back above the impact drains it; scrolling down again replays it. The cursor or a finger stirs it.
- **Splash colours:** fire. Brand orange `#FF4F00`, rust `#D54715`, deep ember red, and white-hot centres. No green.
- **Death count:** real CDC numbers, plus your view, clearly labelled as yours.
- **Your story:** first person, signed with your name.
- **The map:** two copies of the Americas side by side. The right copy shows the network starting in Philadelphia and spreading, in orange, and can be zoomed to see towns and cities.

## Facts the site will use (CDC, checked 2026-12-07)

- 1999: about 16,800 overdose deaths. More than 100,000 a year in 2021, 2022 and 2023. Peak about 111,000 in the 12 months ending June 2023.
- 2024: about 81,300. 2025: 69,973 (provisional), down about 14%.
- More than 1 million overdose deaths since 1999.
- Why every count is a minimum: xylazine ("tranq") has no medical code of its own; testing for it is not routine and happens only when a medical examiner asks for it; some Pennsylvania counties under-report which drugs were involved.
- Purdue Pharma, maker of OxyContin, pleaded guilty to federal charges in 2007 and again in 2020.

The site will not say "100,000 every year since 1999", or that the drop comes from not counting tranq, as facts. Your view on the drop appears as a quote from you, in your words, marked as your belief. **[my call: draft below; you edit it.]**

> "They say fewer people are dying. I don't believe it. I've watched what tranq does, and I've seen how deaths get counted. Until every death is counted, I won't call this progress." (founder's name)

Each year's figure is re-checked against the CDC tables during the build, and the sources are listed on the site.

## Page order

1. **Opening:** the logo, then the drop sinks and squeezes through, as now. At impact, the fire burst.
2. **Story chapters 1 to 4:** reverse order, as now: aftermath, refills, dentist, athlete. New, sharper words with motion.
3. **The Count (new):** a scroll-driven chart of deaths each year from 1999 to 2025. As you scroll, the years fill in and a counter climbs past one million. It ends on 2025, your quote, and "Every number here is a minimum."
4. **Why I started NarcanNet (new):** your story in the first person. The names appear one at a time: John. Jeff. Vince. Dave. Jason. Danny. Bear. Billy. Then "And the list goes on." **[my call]**
5. **The Network (new):** the two maps.
6. Then the campaign, unchanged: what NarcanNet is, how it will work, three ways to help, footer.

## The words **[my call: drafts; final wording during the build, inside these rules]**

Tone: short, hard sentences. Facts and your own experience, never shame for the people who died.

- **Chapter 1, The Aftermath:** "The call comes at 2 a.m. You already know."
- **Chapter 2, The Refills:** "One bottle became two. Two became the street."
- **Chapter 3, The Dentist:** "Seventeen. A toothache. Sixty Vicodin, no questions asked." Then, in your voice: "Doctors and dentists handed OxyContin and extra-strength Vicodin to kids in high school. I was one of them."
- **Chapter 4, The Athlete:** "Strong. Fast. Seventeen. Nobody saw it coming, least of all him."
- **Closing line (kept):** "It doesn't start on the street. It starts with one prescription."
- **Why I started:** "I lost three of my four best friends. I lost about 40% of my graduating class. I lost my brother John and my little cousin." Then the names. Then your parents: "My mom found John. She had a heart attack on the spot, and another six months later. My dad had his first stroke six months after John died, and three more after it. The last one took him three years ago. One overdose took my whole family down with it. Countless families have the same story." **[my call: include it; cut it if you'd rather]**

Motion for the words **[my call]**: key lines are revealed word by word as you scroll; numbers count up; the names appear one at a time, each fading in and staying. All of it is driven by the scroll, so it rewinds exactly. With motion turned off, all the text simply shows.

## The splash in detail

- The gel drop, squeeze and fall from 0 to 15% stay as they are. The green gel splatter from 15 to 25% is removed.
- At impact (15%), the fluid simulation fires 10 to 14 large splats from the impact point, with radii several times the original demo's, in the fire colours, plus bloom. It should read as an explosion that floods the screen.
- From 15 to 25% the fluid fills the screen and slowly darkens; Chapter 1 emerges through it.
- Scrolling back above 15% drains the fluid within about half a second; crossing 15% downward fires it again. Above 25% the simulation pauses, to save power.
- Phones: lower simulation resolution, fewer splats, no bloom. Motion off or no 3D graphics: the still version, as now.
- **[my call]** The fluid code is adapted into the site's own module, not loaded from another site, with the MIT licence kept.

## The maps in detail

- **Look:** rebuilt from public-domain map data (Natural Earth, US Census), not copied from the video: land drawn as a fine grid of glowing dots, with thin network lines between cities. Blue-white on near-black, like your reference, and sharp at any size.
- **Left map, "The Americas":** the clean network look, softly moving.
- **Right map, "NarcanNet":** starts dark with one orange node on Philadelphia. As you scroll, orange lines spread: first the East Coast (New York, Baltimore, Boston, DC and others), then the West Coast (LA, San Francisco, Seattle, Portland and others), then a sparse spread through the middle (Chicago, Detroit, Denver and others). **[my call: city order]**
- **Zoom:** on the right map only, with a mouse wheel, pinch, or + and − buttons; arrow keys and buttons for keyboard use. Big cities are labelled first, smaller towns appear as you zoom in. It works offline, with no outside map service.
- Labelled "Planned: how the network could grow. NarcanNet is not live yet." It never suggests the network exists today.
- Phones: the maps stack instead of sitting side by side.

## Not in this change

The campaign sections, the forms, the live network, and chapter art beyond copy changes.

## Before public launch (added to the list)

- **[my call]** Ask the families of Jeff, Vince, Dave, Jason, Danny, Bear and Billy before their names go public.
- A lawyer reads the dentist and doctor lines and your quote on the death count.

## Done means

- The splash has no green, reads as a big fire explosion, replays when you scroll back and down, and runs at 30 fps or better on this PC's graphics.
- Every number on the site matches a CDC source listed on the site.
- The Count, the names and the map spread rewind exactly with the scroll.
- The right map zooms to town level with a mouse, a finger and a keyboard.
- All existing tests still pass, and new tests cover the counter, the names, the map spread, and the splash replay.
