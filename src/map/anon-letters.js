// The big letters of the ANON title, drawn on one square grid. A capital is 13 cells wide and 13 high, a lowercase letter
// stands 11 high (k, t and f 13), and every bar is 3 cells thick. One small letter goes in each cell.
export const ROWS = 13, GAP = 2, EQUALS_GAP = 6;

const legs = '###.......###', full = '#'.repeat(13), round = '.###########.', rounder = '..#########..', stem = '.....###.....';
const bowl = '.#######.', bar = '#########', sides = '###...###';
const rows = (...parts) => parts.flatMap(([row, times = 1]) => Array(times).fill(row));
/** A lowercase letter: 11 rows, with the two above it empty. */
const low = (...parts) => { const made = rows(...parts); return [...Array(ROWS - made.length).fill('.'.repeat(made[0].length)), ...made]; };

export const GLYPHS = {
  A: rows([rounder], [round], [full], [legs, 3], [full, 3], [legs, 4]),
  N: ['####......###', '#####.....###', '######....###', '#######...###', '###.####..###', '###.####..###', '###..####.###',
    '###..####.###', '###...#######', '###....######', '###.....#####', '###......####', '###......####'],
  O: rows([rounder], [round], [full], [legs, 7], [full], [round], [rounder]),
  Y: rows([legs, 4], [full], [round], [rounder], [stem, 6]),
  M: ['###.......###', '####.....####', '#####...#####', '######.######', '#############', '###.#####.###', '###..###..###', ...rows([legs, 6])],
  U: rows([legs, 10], [full], [round], [rounder]),
  S: ['..###########', '.############', full, '###..........', '###..........', '############.', full, '.############',
    '..........###', '..........###', full, '############.', '###########..'],
  e: low([bowl], [bar, 2], [sides], [bar, 3], ['###......'], [bar, 2], ['.########']),
  o: low([bowl], [bar, 2], [sides, 5], [bar, 2], [bowl]),
  r: low(['###.####'], ['########', 2], ['###.....', 8]),
  s: low(['.########'], [bar, 2], ['###......'], ['########.'], [bar], ['.########'], ['......###'], [bar, 2], ['########.']),
  u: low([sides, 8], [bar, 2], [bowl]),
  w: low(['###..###..###', 7], [full, 2], [round], ['..###...###..']),
  f: rows(['...#####'], ['..######', 2], ['..###...'], ['########', 3], ['..###...', 6]),
  k: rows(['###.......', 3], ['###....###'], ['###...####'], ['###..####.'], ['########..'], ['#######...'], ['########..'], ['###..####.'],
    ['###...####'], ['###....###', 2]),
  t: rows(['..###...', 2], ['########', 3], ['..###...', 5], ['..######', 2], ['...#####']),
  '\u2019': rows(['####', 3], ['.###'], ['###.'], ['....', 8]),
  '=': rows(['.........', 2], ['#########', 3], ['.........', 3], ['#########', 3], ['.........', 2]),
};

/** The cells of one letter as [column, row], read like text. */
export const glyphCells = char => GLYPHS[char].flatMap((row, y) => [...row].flatMap((c, x) => (c === '#' ? [[x, y]] : [])));
