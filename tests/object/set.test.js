import { describe, it, expect } from 'vitest';
import { set } from '../../src/object/set.js';
describe('set', () => {
  it('creates intermediate objects and arrays', () => {
    const obj = {};
    set(obj, 'items[0].name', 'Ada');
    expect(obj).toEqual({ items: [{ name: 'Ada' }] });
  });
  it('returns the original object', () => {
    const obj = {};
    expect(set(obj, 'a', 1)).toBe(obj);
  });
  it('rejects prototype-pollution paths', () =>
    expect(() => set({}, '__proto__.polluted', true)).toThrow(TypeError));
});
