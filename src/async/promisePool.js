/** Run an array of tasks with a fixed number of workers.
 * @example await promisePool(urls, 3, fetchUrl)
 */
export async function promisePool(items, limit, mapper = (value) => value) {
  if (!Array.isArray(items)) throw new TypeError('promisePool: items must be an array');
  if (!Number.isInteger(limit) || limit < 1)
    throw new TypeError('promisePool: limit must be a positive integer');
  if (typeof mapper !== 'function') throw new TypeError('promisePool: mapper must be a function');
  const results = new Array(items.length);
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const i = next++;
      results[i] = await mapper(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}
