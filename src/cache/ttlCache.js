/** Store values until their time to live expires.
 * @example const cache = ttlCache({ ttl: 5000 })
 */
export function ttlCache({ ttl = 60000, now = Date.now } = {}) {
  if (!Number.isFinite(ttl) || ttl < 0 || typeof now !== 'function')
    throw new TypeError('ttlCache: invalid options');
  const entries = new Map();
  function entry(key) {
    const item = entries.get(key);
    if (item && item.expires <= now()) {
      entries.delete(key);
      return undefined;
    }
    return item;
  }
  return {
    get(key) {
      return entry(key)?.value;
    },
    has(key) {
      return entry(key) !== undefined;
    },
    set(key, value, duration = ttl) {
      if (!Number.isFinite(duration) || duration < 0)
        throw new TypeError('ttlCache: duration must be non-negative');
      entries.set(key, { value, expires: now() + duration });
      return this;
    },
    delete(key) {
      return entries.delete(key);
    },
    clear() {
      entries.clear();
    },
    get size() {
      for (const key of entries.keys()) entry(key);
      return entries.size;
    },
  };
}
