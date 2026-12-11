/** Expire a cookie at the supplied path.
 * @example removeCookie('session')
 */
export function removeCookie(name, path = '/') {
  if (typeof document === 'undefined') return false;
  document.cookie = encodeURIComponent(name) + '=; Path=' + path + '; Max-Age=0';
  return true;
}
