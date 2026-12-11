/** Wait for a duration, or reject when the signal is aborted.
 * @example await sleep(100)
 */
export function sleep(ms, { signal } = {}) {
  if (!Number.isFinite(ms) || ms < 0)
    throw new TypeError('sleep: ms must be a non-negative number');
  if (signal?.aborted)
    return Promise.reject(Object.assign(new Error('Operation aborted'), { name: 'AbortError' }));
  return new Promise((resolve, reject) => {
    const timer = setTimeout(done, ms);
    function done() {
      signal?.removeEventListener('abort', abort);
      resolve();
    }
    function abort() {
      clearTimeout(timer);
      signal.removeEventListener('abort', abort);
      reject(Object.assign(new Error('Operation aborted'), { name: 'AbortError' }));
    }
    signal?.addEventListener('abort', abort, { once: true });
  });
}
