export interface EventEmitter {
  on<T extends unknown[]>(name: string, handler: (...args: T) => void): () => void;
  once<T extends unknown[]>(name: string, handler: (...args: T) => void): () => void;
  off(name: string, handler: (...args: any[]) => void): boolean;
  emit(name: string, ...args: unknown[]): boolean;
  listenerCount(name: string): number;
}
export function eventEmitter(): EventEmitter;
