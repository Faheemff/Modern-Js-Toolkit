export function set<T extends object>(
  obj: T,
  path: string | readonly (string | number)[],
  value: unknown,
): T;
