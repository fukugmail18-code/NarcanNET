/**
 * The colours of the wall behind everything. Each is: the glowing line, the hot light where a panel ends, the panel's
 * own colour, the sheen under the light, the darkest ground, and the outline boxes on the page take from it.
 */
export const WALLS = {
  copper: { name: 'Copper brown', line: '#e2814f', hot: '#ffbe90', fill: '#4a2413', sheen: '#1d3358', base: '#070302', rim: '#9a6240' },
  amber: { name: 'Orange', line: '#ff9a3c', hot: '#ffe0ac', fill: '#5c2d06', sheen: '#4a1c10', base: '#080401', rim: '#b8742c' },
  red: { name: 'Red', line: '#ff5a46', hot: '#ffc2ae', fill: '#4c0f0c', sheen: '#3a1030', base: '#080202', rim: '#a5453a' },
  purple: { name: 'Purple', line: '#b389ff', hot: '#ecdcff', fill: '#2c1750', sheen: '#123a5c', base: '#050308', rim: '#7d63b0' },
  blue: { name: 'Blue', line: '#5aa2ff', hot: '#d2e8ff', fill: '#0e2c5e', sheen: '#0d4a55', base: '#020409', rim: '#4a78b4' },
  lightblue: { name: 'Light blue', line: '#9fdcff', hot: '#f2fbff', fill: '#1f4d66', sheen: '#25406e', base: '#03070a', rim: '#6da7c4' },
  navy: { name: 'Navy', line: '#7d98d8', hot: '#dfe6ff', fill: '#101d44', sheen: '#1a2f6a', base: '#020308', rim: '#4f659c' },
  green: { name: 'Green', line: '#62d98a', hot: '#d8ffe4', fill: '#0d3a23', sheen: '#0c3b4a', base: '#020604', rim: '#4b9468' },
  black: { name: 'Black', line: '#8d9096', hot: '#e6e8ec', fill: '#17181b', sheen: '#1b2028', base: '#020202', rim: '#5d6066' },
  white: { name: 'White', line: '#ffffff', hot: '#ffffff', fill: '#6a6d74', sheen: '#7b8698', base: '#23252a', rim: '#c3c6cd' },
};
