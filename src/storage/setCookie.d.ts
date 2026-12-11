export function setCookie(
  name: string,
  value: string,
  options?: {
    path?: string;
    maxAge?: number;
    sameSite?: 'Strict' | 'Lax' | 'None';
    secure?: boolean;
  },
): boolean;
