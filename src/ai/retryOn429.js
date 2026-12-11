import { sleep } from '../async/sleep.js';
/** Retry a request only when it returns HTTP 429, honoring Retry-After.
 * @example await retryOn429(() => fetch('/api'), { retries: 3 })
 */
export async function retryOn429(request, { retries = 3, delay = 500, signal } = {}) {
  if (typeof request !== 'function') throw new TypeError('retryOn429: request must be a function');
  if (!Number.isInteger(retries) || retries < 0 || !Number.isFinite(delay) || delay < 0)
    throw new TypeError('retryOn429: invalid retry options');
  for (let attempt = 0; ; attempt++) {
    if (signal?.aborted)
      throw Object.assign(new Error('Operation aborted'), { name: 'AbortError' });
    const response = await request({ attempt, signal });
    if (response?.status !== 429 || attempt >= retries) return response;
    const header = response.headers?.get?.('retry-after');
    const hasHeader = typeof header === 'string' && header.trim() !== '';
    const seconds = Number(header);
    let wait = delay * 2 ** attempt;
    if (hasHeader && Number.isFinite(seconds)) wait = seconds * 1000;
    else if (hasHeader) {
      const date = new Date(header).getTime();
      if (Number.isFinite(date)) wait = Math.max(0, date - Date.now());
    }
    await response.body?.cancel();
    await sleep(wait, { signal });
  }
}
