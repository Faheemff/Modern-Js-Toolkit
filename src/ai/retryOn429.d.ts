export function retryOn429<T extends Response>(
  request: (context: { attempt: number; signal?: AbortSignal }) => T | Promise<T>,
  options?: { retries?: number; delay?: number; signal?: AbortSignal },
): Promise<T>;
