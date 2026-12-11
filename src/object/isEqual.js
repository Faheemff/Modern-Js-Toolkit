/** Compare values recursively, including arrays, maps, and sets.
 * @example isEqual({ a: 1 }, { a: 1 })
 */
export function isEqual(a, b, seen = new WeakMap()) {
  if (Object.is(a, b)) return true;
  if (
    a === null ||
    b === null ||
    typeof a !== 'object' ||
    typeof b !== 'object' ||
    Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)
  )
    return false;
  if (seen.get(a) === b) return true;
  seen.set(a, b);
  if (a instanceof Date) return a.getTime() === b.getTime();
  if (a instanceof RegExp) return a.source === b.source && a.flags === b.flags;
  if (a instanceof Map)
    return a.size === b.size && [...a].every(([k, v]) => b.has(k) && isEqual(v, b.get(k), seen));
  if (a instanceof Set) return a.size === b.size && [...a].every((v) => b.has(v));
  const ka = Reflect.ownKeys(a),
    kb = Reflect.ownKeys(b);
  return (
    ka.length === kb.length && ka.every((k) => Object.hasOwn(b, k) && isEqual(a[k], b[k], seen))
  );
}
