/** Keep text under an approximate token budget using a character estimate.
 * @example truncateToTokens(prompt, 1000)
 */
export function truncateToTokens(text, maxTokens, { charsPerToken = 4, ellipsis = '…' } = {}) {
  if (typeof text !== 'string') throw new TypeError('truncateToTokens: text must be a string');
  if (
    !Number.isInteger(maxTokens) ||
    maxTokens < 0 ||
    !Number.isFinite(charsPerToken) ||
    charsPerToken < 1
  )
    throw new TypeError('truncateToTokens: invalid limit');
  if (Math.ceil(text.length / charsPerToken) <= maxTokens) return text;
  if (maxTokens === 0) return '';
  const maxChars = maxTokens * charsPerToken;
  return text.slice(0, Math.max(0, maxChars - ellipsis.length)).trimEnd() + ellipsis;
}
