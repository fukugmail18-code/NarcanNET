import { startTour } from '../../src/tour.js';

const storyRoot = () => {
  const root = document.createElement('section');
  for (let i = 1; i <= 5; i++) root.insertAdjacentHTML('beforeend', `<article data-chapter-copy="${i}"><p>a few words to read here</p></article>`);
  return root;
};

test('leaving the story mid-show (a link down the page) ends the show instead of pulling the reader back', () => {
  let p = 0.05;
  const scrolls = [];
  window.scrollTo = arg => scrolls.push(arg);
  const tour = startTour(storyRoot(), { progress: () => p, yAt: x => x * 1000 });
  let now = 1000;
  // Play the show until a page is being held for reading.
  let reading = null;
  for (let i = 0; i < 4000 && !reading; i++) { now += 16; reading = tour.step(now); p = scrolls.length ? scrolls.at(-1).top / 1000 : p; }
  expect(reading).toBeTruthy();
  // The reader jumps to the sign-up forms below the story.
  p = 1;
  scrolls.length = 0;
  const shown = [];
  for (let i = 0; i < 3000; i++) { now += 16; shown.push(tour.step(now)); }
  expect(scrolls).toEqual([]);
  expect(shown.every(r => !r)).toBe(true);
  tour.stop();
});
