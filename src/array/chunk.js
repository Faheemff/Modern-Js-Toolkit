/** Split an array into consecutive groups of a fixed size.
 * @example chunk([1, 2, 3], 2)
 */
export function chunk(arr, size) {
  if (!Array.isArray(arr)) throw new TypeError('chunk: arr must be an array');
  if (!Number.isInteger(size) || size < 1)
    throw new TypeError('chunk: size must be a positive integer');
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}
