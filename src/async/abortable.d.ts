export function abortable<T>(
  task: (signal?: AbortSignal) => T | Promise<T>,
  options?: { signal?: AbortSignal },
): Promise<Awaited<T>>;
