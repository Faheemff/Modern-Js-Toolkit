/** Create a FIFO task queue with a concurrency limit.
 * @example const jobs = queue({ concurrency: 2 }); jobs.add(() => load())
 */
export function queue({ concurrency = 1 } = {}) {
  if (!Number.isInteger(concurrency) || concurrency < 1)
    throw new TypeError('queue: concurrency must be a positive integer');
  const pending = [];
  let running = 0;
  let idleWaiters = [];
  function drain() {
    while (running < concurrency && pending.length) {
      const job = pending.shift();
      running++;
      Promise.resolve()
        .then(job.task)
        .then(job.resolve, job.reject)
        .finally(() => {
          running--;
          drain();
          if (!running && !pending.length) {
            for (const resolve of idleWaiters) resolve();
            idleWaiters = [];
          }
        });
    }
  }
  return {
    add(task) {
      if (typeof task !== 'function')
        return Promise.reject(new TypeError('queue: task must be a function'));
      return new Promise((resolve, reject) => {
        pending.push({ task, resolve, reject });
        drain();
      });
    },
    onIdle() {
      return !running && !pending.length
        ? Promise.resolve()
        : new Promise((resolve) => idleWaiters.push(resolve));
    },
    get size() {
      return pending.length + running;
    },
  };
}
