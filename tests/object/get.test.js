import { describe, it, expect } from 'vitest';
import { get } from '../../src/object/get.js';
describe('get', () => {
  it('reads nested properties and array indexes', () =>
    expect(get({ a: [{ b: 3 }] }, 'a[0].b')).toBe(3));
  it('returns the fallback for a missing path', () =>
    expect(get({}, 'a.b', 'fallback')).toBe('fallback'));
  it('preserves explicit undefined values', () =>
    expect(get({ a: undefined }, 'a', 'fallback')).toBeUndefined());
});
