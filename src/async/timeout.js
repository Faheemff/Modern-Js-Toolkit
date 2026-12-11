/** Reject when a promise or promise factory takes too long.
 * @example await timeout(fetch('/api'), 1000)
 */
export function timeout(value, ms, { signal } = {}) {
  if (!Number.isFinite(ms) || ms < 0)
    throw new TypeError('timeout: ms must be a non-negative number');
  if (signal?.aborted)
    return Promise.reject(Object.assign(new Error('Operation aborted'), { name: 'AbortError' }));
  return new Promise((resolve, reject) => {
    let settled = false;
    const timer = setTimeout(() => finish(reject, new Error('Operation timed out')), ms);
    function finish(fn, result) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      signal?.removeEventListener('abort', abort);
      fn(result);
    }
    function abort() {
      finish(reject, Object.assign(new Error('Operation aborted'), { name: 'AbortError' }));
    }
    signal?.addEventListener('abort', abort, { once: true });
    Promise.resolve()
      .then(() => (typeof value === 'function' ? value(signal) : value))
      .then(
        (v) => finish(resolve, v),
        (e) => finish(reject, e),
      );
  });
}
