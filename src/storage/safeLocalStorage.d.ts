export interface SafeStorage {
  get<T = unknown>(key: string): T | null;
  get<T>(key: string, fallback: T): T;
  set(key: string, value: unknown): boolean;
  remove(key: string): boolean;
}
export function safeLocalStorage(storage?: Storage): SafeStorage;
