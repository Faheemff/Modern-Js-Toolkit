export function sortBy<T>(
  arr: T[],
  key: keyof T | ((value: T, index: number) => unknown),
  direction?: 'asc' | 'desc',
): T[];
