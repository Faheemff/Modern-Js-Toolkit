export function groupBy<T>(
  arr: T[],
  key: keyof T | ((value: T, index: number) => PropertyKey),
): Record<string, T[]>;
