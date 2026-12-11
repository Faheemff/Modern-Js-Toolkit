/** Build a query string, repeating keys for array values.
 * @example buildQuery({ tag: ['a', 'b'], page: 2 })
 */
export function buildQuery(params) {
  if (!params || typeof params !== 'object' || Array.isArray(params))
    throw new TypeError('buildQuery: params must be an object');
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === null || value === undefined) continue;
    const values = Array.isArray(value) ? value : [value];
    for (const item of values)
      query.append(key, typeof item === 'object' ? JSON.stringify(item) : String(item));
  }
  return query.toString();
}
