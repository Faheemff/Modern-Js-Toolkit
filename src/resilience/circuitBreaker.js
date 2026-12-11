/** Stop sending work to a dependency after repeated failures.
 * @example const breaker = circuitBreaker({ threshold: 5 }); breaker.execute(load)
 */
export function circuitBreaker({ threshold = 5, resetTimeout = 30000, now = Date.now } = {}) {
  if (
    !Number.isInteger(threshold) ||
    threshold < 1 ||
    !Number.isFinite(resetTimeout) ||
    resetTimeout < 0
  )
    throw new TypeError('circuitBreaker: invalid options');
  let failures = 0;
  let openedAt = 0;
  let halfOpen = false;
  function state() {
    if (failures < threshold) return 'closed';
    if (now() - openedAt >= resetTimeout) return 'half-open';
    return 'open';
  }
  return {
    async execute(fn) {
      if (typeof fn !== 'function') throw new TypeError('circuitBreaker: fn must be a function');
      const current = state();
      if (current === 'open' || (current === 'half-open' && halfOpen))
        throw new Error('circuitBreaker: circuit is open');
      if (current === 'half-open') halfOpen = true;
      try {
        const value = await fn();
        failures = 0;
        halfOpen = false;
        return value;
      } catch (error) {
        failures++;
        if (failures >= threshold) openedAt = now();
        halfOpen = false;
        throw error;
      }
    },
    get state() {
      return state();
    },
    reset() {
      failures = 0;
      openedAt = 0;
      halfOpen = false;
    },
  };
}
