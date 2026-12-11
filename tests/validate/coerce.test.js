import { describe, it, expect } from 'vitest';
import { coerce } from '../../src/validate/coerce.js';
describe('coerce', () => {
  it('converts numeric and boolean strings', () => {
    expect(coerce('42', 'number')).toBe(42);
    expect(coerce('false', 'boolean')).toBe(false);
  });
  it('parses JSON and dates', () => {
    expect(coerce('{"ok":true}', 'json')).toEqual({ ok: true });
    expect(coerce('2024-01-01', 'date')).toBeInstanceOf(Date);
  });
  it('rejects invalid numbers and booleans', () => {
    expect(() => coerce('no', 'number')).toThrow(TypeError);
    expect(() => coerce('yes', 'boolean')).toThrow(TypeError);
  });
});
