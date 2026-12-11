/** Return the first item for each distinct value or selected key.
 * @example unique([1, 1, 2])
 */
export function unique(arr, key = (value) => value) {
  if (!Array.isArray(arr)) throw new TypeError('unique: arr must be an array');
  const seen = new Set();
  return arr.filter((value, index) => {
    const k = key(value, index);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}
