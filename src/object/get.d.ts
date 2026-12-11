export function get<T = unknown>(
  obj: unknown,
  path: string | readonly (string | number)[],
  fallback?: T,
): unknown | T;
