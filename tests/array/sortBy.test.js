import { describe, it, expect } from 'vitest';
import { sortBy } from '../../src/array/sortBy.js';
describe('sortBy', () => {
  it('sorts a copy by a property', () => {
    const input = [{ n: 2 }, { n: 1 }];
    expect(sortBy(input, 'n')).toEqual([{ n: 1 }, { n: 2 }]);
    expect(input[0].n).toBe(2);
  });
  it('sorts in descending order', () =>
    expect(sortBy([1, 3, 2], (x) => x, 'desc')).toEqual([3, 2, 1]));
  it('rejects an unknown direction', () =>
    expect(() => sortBy([], 'x', 'sideways')).toThrow(TypeError));
});
