/** Return storage methods that safely fall back when storage is unavailable.
 * @example const store = safeLocalStorage(); store.set('theme', 'dark')
 */
export function safeLocalStorage(storage) {
  if (arguments.length === 0) {
    try {
      storage = globalThis.localStorage;
    } catch {
      storage = undefined;
    }
  }
  return {
    get(key, fallback = null) {
      try {
        const value = storage?.getItem(key);
        return value === null || value === undefined ? fallback : JSON.parse(value);
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      try {
        storage?.setItem(key, JSON.stringify(value));
        return Boolean(storage);
      } catch {
        return false;
      }
    },
    remove(key) {
      try {
        storage?.removeItem(key);
        return Boolean(storage);
      } catch {
        return false;
      }
    },
  };
}
