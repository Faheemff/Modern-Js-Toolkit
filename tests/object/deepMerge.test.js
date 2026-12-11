import { describe, it, expect } from 'vitest';
import { deepMerge } from '../../src/object/deepMerge.js';
describe('deepMerge', () => {
  it('merges nested plain objects without changing the target', () => {
    const a = { x: { a: 1 } };
    expect(deepMerge(a, { x: { b: 2 } })).toEqual({ x: { a: 1, b: 2 } });
    expect(a.x).toEqual({ a: 1 });
  });
  it('replaces arrays', () => expect(deepMerge({ a: [1] }, { a: [2] })).toEqual({ a: [2] }));
  it('rejects primitive inputs', () => expect(() => deepMerge({}, null)).toThrow(TypeError));
});
