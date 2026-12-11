export function maskSecret(
  value: unknown,
  options?: { visibleStart?: number; visibleEnd?: number; mask?: string },
): string;
