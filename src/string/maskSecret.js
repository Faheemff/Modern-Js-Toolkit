/** Keep a short prefix and suffix visible while masking the middle.
 * @example maskSecret('sk_example_secret')
 */
export function maskSecret(value, { visibleStart = 2, visibleEnd = 2, mask = '*' } = {}) {
  const text = String(value ?? '');
  if (
    !Number.isInteger(visibleStart) ||
    visibleStart < 0 ||
    !Number.isInteger(visibleEnd) ||
    visibleEnd < 0 ||
    !mask
  )
    throw new TypeError('maskSecret: invalid options');
  if (text.length <= visibleStart + visibleEnd) return mask.repeat(text.length);
  const suffix = visibleEnd ? text.slice(-visibleEnd) : '';
  return (
    text.slice(0, visibleStart) +
    mask.repeat(Math.max(4, text.length - visibleStart - visibleEnd)) +
    suffix
  );
}
