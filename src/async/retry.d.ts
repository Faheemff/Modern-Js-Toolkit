export function retry<T>(
  fn: (context: { attempt: number; signal?: AbortSignal }) => T | Promise<T>,
  options?: {
    retries?: number;
    delay?: number;
    factor?: number;
    maxDelay?: number;
    jitter?: number;
    random?: () => number;
    signal?: AbortSignal;
  },
): Promise<T>;
