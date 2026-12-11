import { describe, it, expect } from 'vitest';
import { isEqual } from '../../src/object/isEqual.js';
describe('isEqual', () => {
  it('compares nested structures', () => expect(isEqual({ a: [1, 2] }, { a: [1, 2] })).toBe(true));
  it('distinguishes different values', () => expect(isEqual({ a: 1 }, { a: 2 })).toBe(false));
  it('handles circular references', () => {
    const a = {};
    a.self = a;
    const b = {};
    b.self = b;
    expect(isEqual(a, b)).toBe(true);
  });
});
