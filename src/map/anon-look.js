// The colours of the ANON title's big letters. Each is built of small letters in two colours, and `share` is how many
// of every hundred take the first one. The site's own choices are in anon-look.json. On the dev server the founder
// changes them in the ANON editor (src/editor/anon-editor.js). Pure, so the dev server can use it too.

/** Every big letter, in order: ANONYMOUS, the equals sign, the initials of "A Network Of Nurse's", then its other letters. */
export const LETTERS = [...'ANONYMOUS', '=', ...'ANON', ...'etwork', 'f', ...'urse\u2019s'];
export const EQUALS = 9, INITIALS = 10, REST = 14;
/** The initial that starts each of the other letters' words. */
const STARTS = [...Array(6).fill(INITIALS + 1), INITIALS + 2, ...Array(6).fill(INITIALS + 3)];
/** Teal and white, half and half. The map's button and notice use the same teal (--teal in sections.css). */
export const INK = { one: '#3DEBC4', two: '#FFFFFF', share: 50 };

const color = (v, or) => (/^#[0-9a-f]{6}$/i.test(v) ? v.toUpperCase() : or);

/** Any saved look, made whole and safe: one { one, two, share } per big letter, gaps filled with the defaults.
 * A letter of the phrase with nothing saved takes the colours of its word's initial. */
export function cleanAnonLook(look) {
  return {
    letters: LETTERS.map((_, i) => {
      const l = look?.letters?.[i] ?? look?.letters?.[STARTS[i - REST]];
      return {
        one: color(l?.one, INK.one), two: color(l?.two, INK.two),
        share: Number.isFinite(l?.share) ? Math.round(Math.min(100, Math.max(0, l.share))) : INK.share,
      };
    }),
  };
}

/** The colour of a big letter's nth small letter. Spread evenly, and a bigger share only ever adds to a smaller one. */
export const inkAt = ({ one, two, share }, n) => ((n * 0.6180339887) % 1 < share / 100 ? one : two);
