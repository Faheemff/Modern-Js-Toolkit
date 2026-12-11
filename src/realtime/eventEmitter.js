/** Create a small event emitter with unsubscribe functions.
 * @example const events = eventEmitter(); events.on('ready', onReady)
 */
export function eventEmitter() {
  const listeners = new Map();
  function off(name, handler) {
    const set = listeners.get(name);
    if (!set) return false;
    const removed = set.delete(handler);
    if (!set.size) listeners.delete(name);
    return removed;
  }
  return {
    on(name, handler) {
      if (typeof handler !== 'function')
        throw new TypeError('eventEmitter: handler must be a function');
      if (!listeners.has(name)) listeners.set(name, new Set());
      listeners.get(name).add(handler);
      return () => off(name, handler);
    },
    once(name, handler) {
      let unsubscribe;
      const wrapped = (...args) => {
        unsubscribe();
        handler(...args);
      };
      unsubscribe = this.on(name, wrapped);
      return unsubscribe;
    },
    off,
    emit(name, ...args) {
      for (const handler of [...(listeners.get(name) ?? [])]) handler(...args);
      return Boolean(listeners.get(name)?.size);
    },
    listenerCount(name) {
      return listeners.get(name)?.size ?? 0;
    },
  };
}
