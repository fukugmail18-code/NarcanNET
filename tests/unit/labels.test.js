import americas from '../../src/map/data/americas.json';
import places from '../../src/map/data/places-us.json';
import { mergePlaces, visibleLabels } from '../../src/map/labels.js';
import { fitMap } from '../../src/map/project.js';
import { centreOn } from '../../src/map/zoom.js';

const frame = { width: 640, height: 720 };
const map = fitMap(americas.projection.bounds, frame, { fit: 'cover', focus: [-96, 38] });
const view = { ...frame, rect: map.rect };
const all = mergePlaces(americas.cities, places);
const names = labels => labels.map(l => l.name);
const overlap = (a, b) => a.box[0] < b.box[2] && b.box[0] < a.box[2] && a.box[1] < b.box[3] && b.box[1] < a.box[3];

test('zoomed out: the big cities, not the towns', () => {
  const shown = names(visibleLabels(all, { k: 1, x: 0, y: 0 }, view, map.project));
  expect(shown).toContain('Philadelphia');
  expect(shown).toContain('New York');
  expect(shown).not.toContain('Camden');
});

test('zoomed in on Philadelphia: Camden shows, Philadelphia once', () => {
  const t = centreOn(map.project([-75.16, 39.95]), 30, view);
  const shown = names(visibleLabels(all, t, view, map.project));
  expect(shown).toContain('Camden');
  expect(shown.filter(n => n === 'Philadelphia')).toHaveLength(1);
});

test('no two labels overlap, at any zoom', () => {
  for (const k of [1, 3, 8, 16, 30, 64]) {
    const labels = visibleLabels(all, centreOn(map.project([-75.16, 39.95]), k, view), view, map.project);
    for (let i = 0; i < labels.length; i++) for (let j = i + 1; j < labels.length; j++) expect(overlap(labels[i], labels[j])).toBe(false);
  }
});
