/** Set a cookie with optional path, max-age, and same-site attributes.
 * @example setCookie('theme', 'dark', { maxAge: 86400 })
 */
export function setCookie(
  name,
  value,
  { path = '/', maxAge, sameSite = 'Lax', secure = false } = {},
) {
  if (typeof document === 'undefined') return false;
  let cookie =
    encodeURIComponent(name) +
    '=' +
    encodeURIComponent(value) +
    '; Path=' +
    path +
    '; SameSite=' +
    sameSite;
  if (maxAge !== undefined) cookie += '; Max-Age=' + Math.trunc(maxAge);
  if (secure) cookie += '; Secure';
  document.cookie = cookie;
  return true;
}
