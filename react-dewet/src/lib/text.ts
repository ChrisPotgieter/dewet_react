/**
 * Splits a slide title into lines. Real newlines (Enter in the admin) are the normal case;
 * a typed "\n" (backslash + n) is also accepted so older entries keep working.
 */
export function titleLines(title: string): string[] {
  return title
    .split(/\\n|\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

/**
 * Finds `accent` inside `title` (case-insensitive, last occurrence) so it can be shown in red.
 * Returns the text before, the matched text and the text after; with no match, the whole title
 * comes back as `before`.
 */
export function splitAccent(title: string, accent?: string): { before: string; match: string; after: string } {
  const needle = accent?.trim();
  const index = needle ? title.toLowerCase().lastIndexOf(needle.toLowerCase()) : -1;
  if (!needle || index < 0) return { before: title, match: "", after: "" };
  return {
    before: title.slice(0, index),
    match: title.slice(index, index + needle.length),
    after: title.slice(index + needle.length),
  };
}

/**
 * Splits a one-line title after its "&" into a white and a red part,
 * e.g. "Cinematographer & Camera Operator" -> ["Cinematographer &", "Camera Operator"].
 */
export function splitAtAmpersand(text: string): [string, string] {
  const index = text.indexOf("&");
  if (index < 0) return [text.trim(), ""];
  return [text.slice(0, index + 1).trim(), text.slice(index + 1).trim()];
}
