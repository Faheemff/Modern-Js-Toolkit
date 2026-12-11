export function raceWithSignal<T>(
  value: T | PromiseLike<T>,
  signal?: AbortSignal,
): Promise<Awaited<T>>;
