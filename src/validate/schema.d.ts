export function schema<T extends Record<string, string | ((value: unknown) => boolean)>>(
  shape: T,
): { parse<V extends object>(value: V): V };
