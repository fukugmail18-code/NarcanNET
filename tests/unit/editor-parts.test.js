import { expect, test } from 'vitest';
import { atPath, describe as name, pathOf } from '../../src/editor/parts.js';

test('a path finds the same element again, even after letters are wrapped for painting', () => {
  document.body.innerHTML = '<main><p>one</p><p id="t">two <b>three</b></p></main>';
  const b = document.querySelector('b');
  const path = pathOf(b);
  const p = document.querySelector('#t');
  const span = document.createElement('span');
  span.className = 'se-x';
  span.textContent = 'two ';
  p.firstChild.replaceWith(span);
  expect(atPath(path)).toBe(b);
});

test('parts are named by their label, their words, or what they are', () => {
  document.body.innerHTML = '<button aria-label="Zoom in">+</button><h2>Why I started NarcanNet</h2><svg><circle id="halo"/><polyline class="done"/></svg>';
  expect(name(document.querySelector('button'))).toBe('Zoom in');
  expect(name(document.querySelector('h2'))).toBe('“Why I started NarcanNet”');
  expect(name(document.querySelector('circle'))).toBe('Circle: Halo');
  expect(name(document.querySelector('polyline'))).toBe('Line: Done');
});
