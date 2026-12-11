/** Shorten text to a maximum length, including the suffix.
 * @example truncate('A long title', 8)
 */
export function truncate(value, length, suffix = '…') {
  const text = String(value ?? '');
  if (!Number.isInteger(length) || length < 0)
    throw new TypeError('truncate: length must be a non-negative integer');
  if (text.length <= length) return text;
  if (suffix.length >= length) return suffix.slice(0, length);
  return text.slice(0, length - suffix.length) + suffix;
}
