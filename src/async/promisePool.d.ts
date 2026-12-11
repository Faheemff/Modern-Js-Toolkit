export function promisePool<T, R>(
  items: T[],
  limit: number,
  mapper?: (item: T, index: number) => R | Promise<R>,
): Promise<Awaited<R>[]>;
