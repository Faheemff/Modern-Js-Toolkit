export interface LRUCache<K, V> {
  get(key: K): V | undefined;
  has(key: K): boolean;
  set(key: K, value: V): this;
  delete(key: K): boolean;
  clear(): void;
  readonly size: number;
}
export function lruCache<K = unknown, V = unknown>(capacity?: number): LRUCache<K, V>;
