const LIFE = 1.6;
export const MAX_DENTS = 8;

/** Touch dents. The only gel state that lives between frames; it always fades to nothing. */
export function createRipple() {
  let pokes = [];
  return {
    poke(x, y, strength) {
      pokes = [...pokes, { x, y, strength, age: 0 }].slice(-MAX_DENTS);
    },
    step(seconds) {
      pokes = pokes.map(d => ({ ...d, age: d.age + seconds })).filter(d => d.age < LIFE - 1e-6);
    },
    dents() {
      return pokes.map(({ x, y, strength, age }) => ({
        x, y, age, amount: strength * Math.exp(-4 * age) * Math.cos(14 * age),
      }));
    },
  };
}
