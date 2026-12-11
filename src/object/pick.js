/** Copy only the selected own properties from an object.
 * @example pick(user, ['id', 'name'])
 */
export function pick(obj, keys) {
  if (obj === null || typeof obj !== 'object') throw new TypeError('pick: obj must be an object');
  return Object.fromEntries(
    [...keys].filter((key) => Object.hasOwn(obj, key)).map((key) => [key, obj[key]]),
  );
}
