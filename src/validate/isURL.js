/** Check whether a string is an absolute HTTP or HTTPS URL.
 * @example isURL('https://example.com')
 */
export function isURL(value) {
  if (typeof value !== 'string') return false;
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) && Boolean(url.hostname);
  } catch {
    return false;
  }
}
