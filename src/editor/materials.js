// Backgrounds for the paint studio: two colours laid out by a split (solid, two-tone, centre band, spotlight),
// with a material on top (mesh, brushed metal, fabric weave...). Pure: state in, CSS `background` value out.

export const SPLITS = [
  ['solid', 'Solid'],
  ['two-tone', 'Two-tone split'],
  ['center', 'Center band'],
  ['spot', 'Spotlight'],
];

export const MATERIALS = [
  ['none', 'None'],
  ['mesh', 'Perforated mesh'],
  ['brushed', 'Brushed metal'],
  ['carbon', 'Carbon fibre'],
  ['weave', 'Fabric weave'],
  ['denim', 'Denim twill'],
  ['diamond', 'Diamond plate'],
  ['stripes', 'Pinstripe'],
  ['grain', 'Grain'],
  ['glass', 'Liquid glass'],
];

/** Metal finishes: two colours and brushed metal over a soft diagonal. */
export const METALS = [
  ['Chrome', '#E8EDF3', '#8A93A0'],
  ['Gold', '#FFE36A', '#B8860B'],
  ['Copper', '#F0915A', '#8A3A1A'],
  ['Gunmetal', '#6B717B', '#2C3038'],
  ['Rose gold', '#FFD6CC', '#B76E79'],
  ['Steel', '#D0D4D8', '#7A7F86'],
];

/** Ready-made colour pairs for the two background colours. */
export const PAIRS = [
  ['#1E1E28', '#3A3A48'], ['#1A3A6A', '#1EC8E0'], ['#1E1E1E', '#E8102A'], ['#FFFFFF', '#F0F0F0'],
  ['#333333', '#FF7A00'], ['#111111', '#FFFFFF'], ['#3A6A4A', '#F0F070'], ['#4A3070', '#F080E0'],
];

export const ANGLES = [0, 30, 45, 60, 90, 120, 135, 150];

export const DEFAULT_BG = {
  c1: '#1A1A7A', c2: '#1E1E28', split: 'solid', angle: 90, position: 50, size: 30, soft: 10,
  material: 'none', strength: 50, scale: 12, dot: 30,
};

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, Number.isFinite(+v) ? +v : lo));
const rgba = (rgb, a) => `rgb(${rgb} / ${Math.round(clamp(a, 0, 1) * 1000) / 1000})`;

/** The colour layout, as one CSS image. */
export function splitLayer({ c1, c2, split, angle, position, size, soft }) {
  const p = clamp(position, 0, 100), s = clamp(size, 0, 100), e = clamp(soft, 0, 100) / 2;
  if (split === 'two-tone') return `linear-gradient(${angle}deg, ${c1} ${clamp(p - e, 0, 100)}%, ${c2} ${clamp(p + e, 0, 100)}%)`;
  if (split === 'center') {
    const a = clamp(p - s / 2, 0, 100), b = clamp(p + s / 2, 0, 100);
    return `linear-gradient(${angle}deg, ${c1} ${clamp(a - e, 0, 100)}%, ${c2} ${a}%, ${c2} ${b}%, ${c1} ${clamp(b + e, 0, 100)}%)`;
  }
  if (split === 'spot') return `radial-gradient(circle at ${p}% 50%, ${c2} ${s}%, ${c1} ${clamp(s + e * 2, 0, 100)}%)`;
  return `linear-gradient(${c1}, ${c1})`;
}

/** The material on top, as [image, size] pairs; empty for none. */
export function materialLayers({ material, strength, scale, dot = 30 }) {
  const a = clamp(strength, 0, 100) / 100, t = Math.round(clamp(scale, 2, 200));
  const px = n => `${Math.max(1, Math.round(n))}px`;
  switch (material) {
    // Clear liquid glass: light along the top, a soft glow inside the bottom. The pane's colour should be see-through.
    case 'glass': return [[`linear-gradient(180deg, ${rgba('255 255 255', 0.1 + a * 0.12)} 0%, ${rgba('255 255 255', 0.04)} 26%, transparent 70%, ${rgba('255 255 255', 0.03 + a * 0.06)} 100%)`, 'auto']];
    case 'mesh': return [[`radial-gradient(circle, ${rgba('0 0 0', a)} ${clamp(dot, 1, 90)}%, transparent ${clamp(dot, 1, 90) + 4}%)`, `${px(t)} ${px(t)}`]];
    case 'brushed': return [[`repeating-linear-gradient(90deg, ${rgba('255 255 255', a * 0.35)} 0 1px, ${rgba('0 0 0', a * 0.25)} 1px 2px, transparent 2px 3px)`, 'auto']];
    case 'carbon': return [
      [`linear-gradient(45deg, ${rgba('0 0 0', a)} 25%, transparent 25% 75%, ${rgba('0 0 0', a)} 75%)`, `${px(t)} ${px(t)}`],
      [`linear-gradient(45deg, ${rgba('255 255 255', a * 0.18)} 25%, transparent 25% 75%, ${rgba('255 255 255', a * 0.18)} 75%)`, `${px(t)} ${px(t)}`],
    ];
    case 'weave': return [
      [`repeating-linear-gradient(0deg, ${rgba('255 255 255', a * 0.22)} 0 ${px(t / 4)}, transparent ${px(t / 4)} ${px(t / 2)})`, 'auto'],
      [`repeating-linear-gradient(90deg, ${rgba('0 0 0', a * 0.3)} 0 ${px(t / 4)}, transparent ${px(t / 4)} ${px(t / 2)})`, 'auto'],
    ];
    case 'denim': return [
      [`repeating-linear-gradient(45deg, ${rgba('255 255 255', a * 0.25)} 0 1px, transparent 1px ${px(t / 3)})`, 'auto'],
      [`repeating-linear-gradient(-45deg, ${rgba('0 0 0', a * 0.3)} 0 1px, transparent 1px ${px(t / 2)})`, 'auto'],
    ];
    case 'diamond': return [
      [`linear-gradient(135deg, ${rgba('255 255 255', a * 0.4)} 25%, transparent 25%)`, `${px(t)} ${px(t / 2)}`],
      [`linear-gradient(225deg, ${rgba('0 0 0', a * 0.4)} 25%, transparent 25%)`, `${px(t)} ${px(t / 2)}`],
    ];
    case 'stripes': return [[`repeating-linear-gradient(90deg, ${rgba('255 255 255', a * 0.35)} 0 1px, transparent 1px ${px(t)})`, 'auto']];
    case 'grain': {
      const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${(1.2 / Math.max(1, t / 8)).toFixed(3)}' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 ${a.toFixed(2)} 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>`;
      return [[`url("data:image/svg+xml,${svg.replace(/</g, '%3C').replace(/>/g, '%3E').replace(/"/g, "'")}")`, '160px 160px']];
    }
    default: return [];
  }
}

/** CSS `background-image` and `background-size` values for a background state. */
export function backgroundCss(state) {
  const s = { ...DEFAULT_BG, ...state };
  const layers = [...materialLayers(s), [splitLayer(s), 'auto']];
  return { image: layers.map(l => l[0]).join(', '), size: layers.map(l => l[1]).join(', ') };
}
