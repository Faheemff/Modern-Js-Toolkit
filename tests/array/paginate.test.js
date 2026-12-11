import { describe, it, expect } from 'vitest';
import { paginate } from '../../src/array/paginate.js';
describe('paginate', () => {
  it('returns the requested page and totals', () =>
    expect(paginate([1, 2, 3, 4, 5], 2, 2)).toEqual({
      items: [3, 4],
      page: 2,
      pageSize: 2,
      totalItems: 5,
      totalPages: 3,
    }));
  it('returns an empty page beyond the end', () => expect(paginate([], 1, 10).items).toEqual([]));
  it('rejects a zero page size', () => expect(() => paginate([], 1, 0)).toThrow(TypeError));
});
