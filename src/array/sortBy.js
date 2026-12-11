/** Sort a copy of an array by a property or selector.
 * @example sortBy(users, 'name')
 */
export function sortBy(arr, key, direction = 'asc') {
  if (!Array.isArray(arr)) throw new TypeError('sortBy: arr must be an array');
  if (!['asc', 'desc'].includes(direction))
    throw new TypeError('sortBy: direction must be asc or desc');
  const get = typeof key === 'function' ? key : (item) => item?.[key];
  const sign = direction === 'asc' ? 1 : -1;
  return arr
    .map((value, index) => ({ value, index, sort: get(value, index) }))
    .sort((a, b) => {
      if (a.sort < b.sort) return -sign;
      if (a.sort > b.sort) return sign;
      return a.index - b.index;
    })
    .map((x) => x.value);
}
