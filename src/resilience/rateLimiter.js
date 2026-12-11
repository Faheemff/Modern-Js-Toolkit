import { sleep as wait } from '../async/sleep.js';
/** Enforce a rolling request limit, waiting when the window is full.
 * @example const limit = rateLimiter({ limit: 5, interval: 1000 })
 */
export function rateLimiter({ limit, interval } = {}) {
  if (!Number.isInteger(limit) || limit < 1 || !Number.isFinite(interval) || interval < 1)
    throw new TypeError('rateLimiter: invalid options');
  const calls = [];
  return {
    async acquire({ signal } = {}) {
      while (true) {
        const now = Date.now();
        while (calls.length && calls[0] <= now - interval) calls.shift();
        if (calls.length < limit) {
          calls.push(now);
          return;
        }
        await wait(Math.max(1, calls[0] + interval - now), { signal });
      }
    },
    get pending() {
      return calls.length;
    },
  };
}
