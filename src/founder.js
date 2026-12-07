// Who signs the founder's words. A placeholder until settings.founderName is set.

export const FOUNDER_PLACEHOLDER = "NarcanNet's founder, Philadelphia";

export const founderLabel = settings => settings.founderName ?? FOUNDER_PLACEHOLDER;

const escapeHtml = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Put the founder's name into every signature in the page's HTML, so it is there without script. */
export function signFounder(html, settings) {
  if (settings.founderName == null) return html;
  const name = escapeHtml(settings.founderName);
  return html.replace(/(<span class="founder-name">)[^<]*(<\/span>)/g, (_, open, close) => open + name + close);
}
