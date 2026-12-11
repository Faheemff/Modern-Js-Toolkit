export type CircuitState = 'closed' | 'open' | 'half-open';
export function circuitBreaker(options?: {
  threshold?: number;
  resetTimeout?: number;
  now?: () => number;
}): {
  execute<T>(fn: () => T | Promise<T>): Promise<Awaited<T>>;
  readonly state: CircuitState;
  reset(): void;
};
