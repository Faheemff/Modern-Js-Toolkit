import { describe, it, expect, vi } from 'vitest';
import { memoize } from '../../src/cache/memoize.js';
describe('memoize', () => {
  it('reuses the result for the same arguments', () => {
    const fn = vi.fn((x) => x * 2);
    const cached = memoize(fn);
    expect(cached(2)).toBe(4);
    expect(cached(2)).toBe(4);
    expect(fn).toHaveBeenCalledTimes(1);
  });
  it('uses object identity as part of the key', () => {
    const cached = memoize(() => Math.random());
    expect(cached({})).not.toBe(cached({}));
  });
  it('rejects non-function input', () => expect(() => memoize(null)).toThrow(TypeError));
});
