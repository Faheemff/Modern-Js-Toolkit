/** Group array items by a property name or key selector.
 * @example groupBy(users, 'role')
 */
export function groupBy(arr, key) {
  if (!Array.isArray(arr)) throw new TypeError('groupBy: arr must be an array');
  const getKey = typeof key === 'function' ? key : (item) => item?.[key];
  return arr.reduce((groups, item, index) => {
    const k = String(getKey(item, index));
    (groups[k] ??= []).push(item);
    return groups;
  }, Object.create(null));
}
