export function timeout<T>(
  value: T | Promise<T> | ((signal?: AbortSignal) => T | Promise<T>),
  ms: number,
  options?: { signal?: AbortSignal },
): Promise<Awaited<T>>;
