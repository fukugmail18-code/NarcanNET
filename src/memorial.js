// Why I started NarcanNet: what shows at each point of the section. Pure in progress, so rewinding is exact.
import { span } from './timeline.js';

/** Some of the people the founder lost, John first. */
export const NAMES = [
  'John C. Pooh Bear', 'Jeff S.', 'Vince M.', 'Dave E.', 'Jason S.', 'Danny S.', 'Bear (the one and only)',
  'Billy B. & Nick B.', 'Billy lil cousin', 'JJ Coleman',
];

const NAMES_FROM = 0.25, SLICE = 0.04;

/** Opacity 0..1 of each part at section progress 0..1. Each name fades in over its own slice and stays. */
export function memorialAt(progress) {
  return {
    intro: span(progress, 0, 0.2),
    names: NAMES.map((_, i) => span(progress, NAMES_FROM + i * SLICE, NAMES_FROM + (i + 1) * SLICE)),
    more: span(progress, 0.68, 0.74),
    family: span(progress, 0.78, 0.92),
  };
}
