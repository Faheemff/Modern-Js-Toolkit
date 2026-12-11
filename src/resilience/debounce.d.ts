export interface Debounced<F extends (...args: any[]) => any> {
  (...args: Parameters<F>): ReturnType<F> | undefined;
  cancel(): void;
  flush(): ReturnType<F> | undefined;
}
export function debounce<F extends (...args: any[]) => any>(fn: F, wait?: number): Debounced<F>;
