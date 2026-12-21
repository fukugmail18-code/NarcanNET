/** Works the material sheets out away from the page, so nothing on it ever waits for them. */
import { dotsOf } from './materials.js';

addEventListener('message', ({ data: { id, tone, key } }) => {
  const dots = dotsOf(id, tone);
  postMessage({ key, dots }, [dots.buffer]);
});
