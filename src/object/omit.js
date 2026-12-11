/** Copy an object without the selected own properties.
 * @example omit(user, ['password'])
 */
export function omit(obj, keys) {
  if (obj === null || typeof obj !== 'object') throw new TypeError('omit: obj must be an object');
  const blocked = new Set(keys);
  return Object.fromEntries(Object.entries(obj).filter(([key]) => !blocked.has(key)));
}
