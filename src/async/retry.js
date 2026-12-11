import { backoff } from '../resilience/backoff.js';
import { sleep } from './sleep.js';
/** Retry a task with exponential backoff, jitter, and cancellation.
 * @example await retry(load, { retries: 2, signal })
 */
export async function retry(
  fn,
  {
    retries = 3,
    delay = 100,
    factor = 2,
    maxDelay = 30000,
    jitter = 0.2,
    random = Math.random,
    signal,
  } = {},
) {
  if (typeof fn !== 'function') throw new TypeError('retry: fn must be a function');
  if (!Number.isInteger(retries) || retries < 0)
    throw new TypeError('retry: retries must be a non-negative integer');
  if (
    !Number.isFinite(delay) ||
    delay < 0 ||
    !Number.isFinite(factor) ||
    factor < 1 ||
    !Number.isFinite(maxDelay) ||
    maxDelay < 0
  )
    throw new TypeError('retry: invalid backoff options');
  for (let attempt = 0; ; attempt++) {
    if (signal?.aborted)
      throw Object.assign(new Error('Operation aborted'), { name: 'AbortError' });
    try {
      return await fn({ attempt, signal });
    } catch (error) {
      if (attempt >= retries || signal?.aborted) throw error;
      await sleep(backoff(attempt, { base: delay, factor, max: maxDelay, jitter, random }), {
        signal,
      });
    }
  }
}
