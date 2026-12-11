export function coerce(value: unknown, type: 'string'): string;
export function coerce(value: unknown, type: 'number'): number;
export function coerce(value: unknown, type: 'boolean'): boolean;
export function coerce(value: unknown, type: 'json'): unknown;
export function coerce(value: unknown, type: 'date'): Date;
