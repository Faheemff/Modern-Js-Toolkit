/** Combine arrays by index, stopping at the shortest input.
 * @example zip(['a', 'b'], [1, 2])
 */
export function zip(...arrays) {
  if (arrays.some((arr) => !Array.isArray(arr))) throw new TypeError('zip: inputs must be arrays');
  const size = arrays.length ? Math.min(...arrays.map((arr) => arr.length)) : 0;
  return Array.from({ length: size }, (_, i) => arrays.map((arr) => arr[i]));
}
