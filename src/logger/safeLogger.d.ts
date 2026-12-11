export function safeLogger(sink?: Pick<Console, 'debug' | 'info' | 'warn' | 'error'>): {
  debug(...args: unknown[]): void;
  info(...args: unknown[]): void;
  warn(...args: unknown[]): void;
  error(...args: unknown[]): void;
};
