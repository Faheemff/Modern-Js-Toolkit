export interface Throttled<F extends (...args: any[]) => any> {
  (...args: Parameters<F>): ReturnType<F> | undefined;
  cancel(): void;
}
export function throttle<F extends (...args: any[]) => any>(
  fn: F,
  wait?: number,
  options?: { leading?: boolean; trailing?: boolean },
): Throttled<F>;
