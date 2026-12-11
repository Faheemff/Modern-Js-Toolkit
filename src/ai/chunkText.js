/** Split text into size-limited chunks with optional overlap.
 * @example chunkText(document, 1200, { overlap: 100 })
 */

export function chunkText(text, maxChars, { overlap = 0 } = {}) {
  if (typeof text !== 'string') throw new TypeError('chunkText: text must be a string');
  if (
    !Number.isInteger(maxChars) ||
    maxChars < 1 ||
    !Number.isInteger(overlap) ||
    overlap < 0 ||
    overlap >= maxChars
  )
    throw new TypeError('chunkText: invalid chunk size or overlap');
  const chunks = [];
  let start = 0;
  while (start < text.length) {
    let end = Math.min(start + maxChars, text.length);
    if (end < text.length) {
      const boundary = text.lastIndexOf(' ', end);
      if (boundary > start) end = boundary;
    }
    const part = text.slice(start, end).trim();
    if (part) chunks.push(part);
    if (end >= text.length) break;
    start = Math.max(start + 1, end - overlap);
    while (text[start] === ' ') start++;
  }
  return chunks;
}
