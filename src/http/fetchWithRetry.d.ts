export function fetchWithRetry(
  input: RequestInfo | URL,
  options?: RequestInit & { retries?: number; delay?: number; factor?: number },
): Promise<Response>;
