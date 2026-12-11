export function backoff(
  attempt: number,
  options?: {
    base?: number;
    factor?: number;
    max?: number;
    jitter?: number;
    random?: () => number;
  },
): number;
