// A few looks the founder asked for by name, kept even when the paint studio's saved edits say otherwise.
// Saved edits are written as inline !important styles, so a stylesheet cannot beat them; this runs after them.

const strip = (el, props) => {
  for (const prop of [...el.style]) if (props.some(p => prop === p || prop.startsWith(`${p}-`))) el.style.removeProperty(prop);
};
const paint = (els, colour) => els.forEach(el => el.style.setProperty('color', colour, 'important'));

/** Put back the fixed looks inside `root` (the document). */
export function keepFixedLooks(root = document) {
  // Ready2Respond: every letter one colour.
  const r2r = root.querySelector('.r2r-link');
  if (r2r) r2r.querySelectorAll('.se-x').forEach(el => strip(el, ['color', 'background']));
  // The closing words of the story: the black stencil slab, not the old painted box.
  const redo = root.querySelector('.ending h2.redo');
  if (redo) [redo, ...redo.querySelectorAll('.se-x')].forEach(el => strip(el, ['color', 'background']));
  // The NarcanNET name at the top left: a rounded pill of liquid glass (styles/liquid.css), not the painted grey box.
  root.querySelectorAll('.anon-brand, .anon-brand .se-x').forEach(el => strip(el, ['background']));
  // The founder's privacy letter: white brush letters.
  root.querySelectorAll('.anon-hand').forEach(el => paint([el, ...el.querySelectorAll('*')], '#FFFFFF'));
}
