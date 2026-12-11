export function rateLimiter(options: { limit: number; interval: number }): {
  acquire(options?: { signal?: AbortSignal }): Promise<void>;
  readonly pending: number;
};
