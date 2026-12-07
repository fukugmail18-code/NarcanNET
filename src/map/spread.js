// How the planned network could grow from Philadelphia. Pure in progress, so rewinding is exact.
import { span } from '../timeline.js';

// [name, state, lon, lat, region]. States are kept so same-named cities are never mixed up.
const CITIES = [
  ['Philadelphia', 'PA', -75.165, 39.953, 'east'],
  ['Camden', 'NJ', -75.12, 39.926, 'east'], ['Wilmington', 'DE', -75.547, 39.746, 'east'],
  ['Trenton', 'NJ', -74.743, 40.217, 'east'], ['New York', 'NY', -73.982, 40.752, 'east'],
  ['Newark', 'NJ', -74.172, 40.736, 'east'], ['Baltimore', 'MD', -76.612, 39.29, 'east'],
  ['Washington', 'DC', -77.037, 38.907, 'east'], ['Boston', 'MA', -71.058, 42.36, 'east'],
  ['Providence', 'RI', -71.413, 41.824, 'east'], ['Hartford', 'CT', -72.685, 41.764, 'east'],
  ['Pittsburgh', 'PA', -79.996, 40.441, 'east'], ['Richmond', 'VA', -77.436, 37.541, 'east'],
  ['Norfolk', 'VA', -76.285, 36.851, 'east'], ['Charlotte', 'NC', -80.843, 35.227, 'east'],
  ['Atlanta', 'GA', -84.388, 33.749, 'east'], ['Jacksonville', 'FL', -81.656, 30.332, 'east'],
  ['Orlando', 'FL', -81.379, 28.538, 'east'], ['Tampa', 'FL', -82.458, 27.951, 'east'],
  ['Miami', 'FL', -80.192, 25.762, 'east'],
  ['Los Angeles', 'CA', -118.244, 34.052, 'west'], ['San Diego', 'CA', -117.161, 32.716, 'west'],
  ['San Francisco', 'CA', -122.419, 37.775, 'west'], ['Oakland', 'CA', -122.271, 37.804, 'west'],
  ['Sacramento', 'CA', -121.494, 38.582, 'west'], ['Portland', 'OR', -122.676, 45.523, 'west'],
  ['Seattle', 'WA', -122.332, 47.606, 'west'], ['Las Vegas', 'NV', -115.14, 36.17, 'west'],
  ['Phoenix', 'AZ', -112.074, 33.448, 'west'],
  ['Chicago', 'IL', -87.63, 41.878, 'middle'], ['Detroit', 'MI', -83.046, 42.331, 'middle'],
  ['Columbus', 'OH', -82.999, 39.961, 'middle'], ['Cleveland', 'OH', -81.694, 41.499, 'middle'],
  ['Cincinnati', 'OH', -84.512, 39.103, 'middle'], ['Louisville', 'KY', -85.759, 38.253, 'middle'],
  ['Nashville', 'TN', -86.781, 36.163, 'middle'], ['St. Louis', 'MO', -90.199, 38.627, 'middle'],
  ['Indianapolis', 'IN', -86.158, 39.768, 'middle'], ['Kansas City', 'MO', -94.578, 39.1, 'middle'],
  ['Minneapolis', 'MN', -93.265, 44.978, 'middle'], ['Denver', 'CO', -104.99, 39.739, 'middle'],
  ['Albuquerque', 'NM', -106.65, 35.084, 'middle'], ['Dallas', 'TX', -96.797, 32.777, 'middle'],
  ['Houston', 'TX', -95.369, 29.76, 'middle'],
];

/** The cities in the order they join. */
export const SPREAD = CITIES.map(([name]) => name);

/** Where each city is, its state and its region. */
export const SITES = Object.fromEntries(CITIES.map(([name, state, lon, lat, region]) => [name, { state, at: [lon, lat], region }]));

const FIRST = 0.02, FROM = 0.08, TO = 0.85, FADE = 0.008, DRAW = 0.03;

// Distance on the map, near enough at city scale: longitude shrinks with latitude.
const distance = ([x1, y1], [x2, y2]) => Math.hypot((x1 - x2) * Math.cos(((y1 + y2) / 2) * Math.PI / 180), y1 - y2);

/** When each city lights: Philadelphia first, the rest evenly through FROM..TO. */
const LIGHTS = SPREAD.map((_, i) => (i === 0 ? FIRST : FROM + ((i - 1) / (SPREAD.length - 2)) * (TO - FROM)));

// Each city links to the nearest city already lit; East Coast cities also to the second nearest.
const LINKS = SPREAD.slice(1).flatMap((name, j) => {
  const i = j + 1, here = SITES[name].at;
  const earlier = SPREAD.slice(0, i).sort((a, b) => distance(SITES[a].at, here) - distance(SITES[b].at, here));
  return earlier.slice(0, SITES[name].region === 'east' ? 2 : 1).map(from => ({ from, to: name, at: LIGHTS[i] }));
});

/** What is lit at section progress 0..1: each city's `on` 0..1, and how far each link is drawn 0..1. */
export function spreadAt(progress) {
  return {
    nodes: SPREAD.map((name, i) => ({
      name, at: SITES[name].at, region: SITES[name].region,
      on: i === 0 ? span(progress, 0, FIRST) : span(progress, LIGHTS[i], LIGHTS[i] + FADE),
    })),
    links: LINKS.map(({ from, to, at }) => ({ from, to, drawn: span(progress, at - DRAW, at) })),
  };
}
