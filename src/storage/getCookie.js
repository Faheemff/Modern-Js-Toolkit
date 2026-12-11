/** Read and decode a cookie by name, or return null when it is absent.
 * @example getCookie('session')
 */
export function getCookie(name) {
  if (typeof document === 'undefined') return null;
  const pair = document.cookie
    .split('; ')
    .find((item) => item.startsWith(encodeURIComponent(name) + '='));
  return pair ? decodeURIComponent(pair.slice(pair.indexOf('=') + 1)) : null;
}
