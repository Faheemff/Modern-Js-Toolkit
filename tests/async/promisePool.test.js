import { describe, it, expect } from 'vitest';
import { promisePool } from '../../src/async/promisePool.js';
describe('promisePool', () => {
  it('keeps results in input order', async () =>
    await expect(promisePool([3, 1, 2], 2, async (n) => n * 2)).resolves.toEqual([6, 2, 4]));
  it('returns an empty result for empty input', async () =>
    await expect(promisePool([], 2)).resolves.toEqual([]));
  it('rejects a zero worker limit', () => expect(promisePool([1], 0)).rejects.toThrow(TypeError));
});
