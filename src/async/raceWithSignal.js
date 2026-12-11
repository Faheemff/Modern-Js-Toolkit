/** Race a value or promise against an AbortSignal.
 * @example await raceWithSignal(fetch(url), signal)
 */
export function raceWithSignal(value, signal) {
  if (!signal) return Promise.resolve(value);
  if (signal.aborted)
    return Promise.reject(Object.assign(new Error('Operation aborted'), { name: 'AbortError' }));
  return new Promise((resolve, reject) => {
    const abort = () => {
      signal.removeEventListener('abort', abort);
      reject(Object.assign(new Error('Operation aborted'), { name: 'AbortError' }));
    };
    signal.addEventListener('abort', abort, { once: true });
    Promise.resolve(value).then(
      (result) => {
        signal.removeEventListener('abort', abort);
        resolve(result);
      },
      (error) => {
        signal.removeEventListener('abort', abort);
        reject(error);
      },
    );
  });
}
