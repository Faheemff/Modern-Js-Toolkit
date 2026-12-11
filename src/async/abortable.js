/** Run a task with a signal and reject promptly when it is aborted.
 * @example await abortable(signal => fetch(url, { signal }), { signal })
 */
export function abortable(task, { signal } = {}) {
  if (typeof task !== 'function') throw new TypeError('abortable: task must be a function');
  if (signal?.aborted)
    return Promise.reject(Object.assign(new Error('Operation aborted'), { name: 'AbortError' }));
  return new Promise((resolve, reject) => {
    let settled = false;
    const finish = (fn, value) => {
      if (settled) return;
      settled = true;
      signal?.removeEventListener('abort', onAbort);
      fn(value);
    };
    const onAbort = () =>
      finish(reject, Object.assign(new Error('Operation aborted'), { name: 'AbortError' }));
    signal?.addEventListener('abort', onAbort, { once: true });
    Promise.resolve()
      .then(() => task(signal))
      .then(
        (value) => finish(resolve, value),
        (error) => finish(reject, error),
      );
  });
}
