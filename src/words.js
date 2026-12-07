// Lines that arrive one word at a time as you scroll. Pure in progress, so rewinding is exact.

const clamp01 = n => Math.min(1, Math.max(0, n));

/** Opacity 0..1 for each of `count` words at reveal progress 0..1. Each word fades over 1/count, in order. */
export const wordsShown = (progress, count) =>
  Array.from({ length: count }, (_, i) => clamp01(progress * count - i));

/**
 * Wrap each word of `element` in <span class="word">, keeping the spaces as text, so the line still reads
 * as one string. Safe to call again: words already wrapped are returned as they are.
 */
export function splitWords(element) {
  const done = element.querySelectorAll('.word');
  if (done.length) return [...done];
  const texts = [];
  const walker = element.ownerDocument.createTreeWalker(element, 4 /* NodeFilter.SHOW_TEXT */);
  while (walker.nextNode()) texts.push(walker.currentNode);
  for (const text of texts) {
    const parts = text.data.split(/(\s+)/).filter(Boolean);
    const pieces = parts.map(part => {
      if (/^\s+$/.test(part)) return element.ownerDocument.createTextNode(part);
      const word = element.ownerDocument.createElement('span');
      word.className = 'word';
      word.textContent = part;
      return word;
    });
    text.replaceWith(...pieces);
  }
  return [...element.querySelectorAll('.word')];
}
