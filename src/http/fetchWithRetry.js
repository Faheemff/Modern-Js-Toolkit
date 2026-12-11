/** Retry a fetch request after network errors or server responses.
 * @example await fetchWithRetry('/api/items', { retries: 2 })
 */
export async function fetchWithRetry(
  input,
  { retries = 2, delay = 100, factor = 2, signal, ...options } = {},
) {
  if (!Number.isInteger(retries) || retries < 0)
    throw new TypeError('fetchWithRetry: retries must be a non-negative integer');
  if (!Number.isFinite(delay) || delay < 0 || !Number.isFinite(factor) || factor < 1)
    throw new TypeError('fetchWithRetry: invalid backoff options');
  for (let attempt = 0; ; attempt++) {
    if (signal?.aborted)
      throw Object.assign(new Error('Operation aborted'), { name: 'AbortError' });
    try {
      const response = await fetch(input, { ...options, signal });
      if (response.ok || attempt >= retries || (response.status < 500 && response.status !== 429))
        return response;
    } catch (err) {
      if (attempt >= retries || signal?.aborted || err?.name === 'AbortError') throw err;
    }
    await new Promise((resolve, reject) => {
      const timer = setTimeout(done, delay * factor ** attempt);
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
}
