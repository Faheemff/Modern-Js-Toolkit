/** Cache results by the identity or value of every argument.
 * @example const cached = memoize(expensiveLookup)
 */
export function memoize(fn) {
  if (typeof fn !== 'function') throw new TypeError('memoize: fn must be a function');
  const root = new Map(),
    done = Symbol('done');
  return function (...args) {
    let node = root;
    for (const arg of args) {
      if (!node.has(arg)) node.set(arg, new Map());
      node = node.get(arg);
    }
    if (node.has(done)) return node.get(done);
    const value = fn.apply(this, args);
    node.set(done, value);
    return value;
  };
}
