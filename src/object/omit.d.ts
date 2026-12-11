export function omit<T extends object, K extends keyof T>(obj: T, keys: readonly K[]): Omit<T, K>;
