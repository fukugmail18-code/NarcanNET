export const BRAND = {
  orange: '#FF4F00',
  ember: '#D54715',
  lime: '#DAF1CA',
  ink: '#0A0A0A',
  ground: '#1E1E1E',
  flame: '#FFF4E0',
  drop: '#FF7A1F', // the falling drop: a hotter orange than the disc it falls from
};

const channels = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);

/** Brand colors as GLSL constants, e.g. ORANGE. */
export const colorConstants = Object.entries(BRAND)
  .map(([name, hex]) => `const vec3 ${name.toUpperCase()} = vec3(${channels(hex).map(c => c.toFixed(5)).join(', ')});`)
  .join('\n');
