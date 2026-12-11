import { describe, it, expect, vi } from 'vitest';
import { cacheAsync } from '../../src/cache/cacheAsync.js';
describe('cacheAsync', () => {
  it('shares simultaneous work for the same arguments', async () => {
    let resolve;
    const fn = vi.fn(
      () =>
        new Promise((r) => {
          resolve = r;
        }),
    );
    const cached = cacheAsync(fn);
    const one = cached('id');
    const two = cached('id');
    await Promise.resolve();
    expect(fn).toHaveBeenCalledOnce();
    resolve(3);
    await expect(Promise.all([one, two])).resolves.toEqual([3, 3]);
  });
  it('runs the function again after a prior call settles', async () => {
    const fn = vi.fn(async (x) => x);
    const cached = cacheAsync(fn);
    await cached(1);
    await cached(1);
    expect(fn).toHaveBeenCalledTimes(2);
  });
  it('rejects non-function input', () => expect(() => cacheAsync(null)).toThrow(TypeError));
});
