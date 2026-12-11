export interface TaskQueue {
  add<T>(task: () => T | Promise<T>): Promise<Awaited<T>>;
  onIdle(): Promise<void>;
  readonly size: number;
}
export function queue(options?: { concurrency?: number }): TaskQueue;
