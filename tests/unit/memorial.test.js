import { founderLabel, signFounder } from '../../src/founder.js';
import { memorialAt, NAMES } from '../../src/memorial.js';

test('ten names, John first', () => {
  expect(NAMES).toEqual([
    'John C. Pooh Bear', 'Jeff S.', 'Vince M.', 'Dave E.', 'Jason S.', 'Danny S.', 'Bear (the one and only)',
    'Billy B. & Nick B.', 'Billy lil cousin', 'JJ Coleman',
  ]);
});

test('no name shows at the start, every name at the end', () => {
  expect(memorialAt(0).names).toEqual(Array(10).fill(0));
  expect(memorialAt(1).names).toEqual(Array(10).fill(1));
});

test('halfway, the first names have arrived and the last have not', () => {
  const { names } = memorialAt(0.5);
  expect(names[0]).toBe(1);
  expect(names.at(-1)).toBe(0);
  names.slice(1).forEach((n, i) => expect(n).toBeLessThanOrEqual(names[i]));
});

test('the parts arrive in order: losses, names, the list goes on, the family', () => {
  expect(memorialAt(0.2).intro).toBe(1);
  expect(memorialAt(0.2).names[0]).toBe(0);
  expect(memorialAt(0.66).names.at(-1)).toBe(1);
  expect(memorialAt(0.66).more).toBe(0);
  expect(memorialAt(0.74).more).toBe(1);
  expect(memorialAt(0.78).family).toBe(0);
  expect(memorialAt(0.92).family).toBe(1);
});

test('the signature is a placeholder until the founder gives a name', () => {
  expect(founderLabel({ founderName: null })).toBe("NarcanNet's founder, Philadelphia");
  expect(founderLabel({ founderName: 'Sam Rivera' })).toBe('Sam Rivera');
});

test('the built page carries the name in every signature', () => {
  const html = '<span class="founder-name">NarcanNet&rsquo;s founder, Philadelphia</span> x <span class="founder-name">NarcanNet&rsquo;s founder, Philadelphia</span>';
  expect(signFounder(html, { founderName: null })).toBe(html);
  expect(signFounder(html, { founderName: 'Sam <R>' })).toBe('<span class="founder-name">Sam &lt;R&gt;</span> x <span class="founder-name">Sam &lt;R&gt;</span>');
});
