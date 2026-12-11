export interface TTLCache<K, V> {
  get(key: K): V | undefined;
  has(key: K): boolean;
  set(key: K, value: V, ttl?: number): this;
  delete(key: K): boolean;
  clear(): void;
  readonly size: number;
}
export function ttlCache<K = unknown, V = unknown>(options?: {
  ttl?: number;
  now?: () => number;
}): TTLCache<K, V>;
