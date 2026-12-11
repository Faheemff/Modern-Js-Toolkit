/** Keep the most recently used values up to a fixed capacity.
 * @example const cache = lruCache(100)
 */
export function lruCache(capacity = 100) {
  if (!Number.isInteger(capacity) || capacity < 1)
    throw new TypeError('lruCache: capacity must be a positive integer');
  const entries = new Map();
  return {
    get(key) {
      if (!entries.has(key)) return undefined;
      const value = entries.get(key);
      entries.delete(key);
      entries.set(key, value);
      return value;
    },
    has(key) {
      return entries.has(key);
    },
    set(key, value) {
      entries.delete(key);
      entries.set(key, value);
      if (entries.size > capacity) entries.delete(entries.keys().next().value);
      return this;
    },
    delete(key) {
      return entries.delete(key);
    },
    clear() {
      entries.clear();
    },
    get size() {
      return entries.size;
    },
  };
}
