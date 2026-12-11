/** Share in-flight calls with the same arguments; settled calls are removed.
 * @example const loadUser = cacheAsync(fetchUser)
 */
export function cacheAsync(fn) {
  if (typeof fn !== 'function') throw new TypeError('cacheAsync: fn must be a function');
  const root = new Map();
  const done = Symbol('promise');
  return function (...args) {
    let node = root;
    for (const arg of args) {
      if (!node.has(arg)) node.set(arg, new Map());
      node = node.get(arg);
    }
    if (node.has(done)) return node.get(done);
    const pending = Promise.resolve().then(() => fn.apply(this, args));
    node.set(done, pending);
    pending.then(
      () => node.delete(done),
      () => node.delete(done),
    );
    return pending;
  };
}
