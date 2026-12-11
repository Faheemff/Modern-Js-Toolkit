import { describe, it, expect } from 'vitest';
import { chunk } from '../../src/array/chunk.js';
describe('chunk', () => {
  it('splits values into groups', () => expect(chunk([1, 2, 3], 2)).toEqual([[1, 2], [3]]));
  it('returns no groups for empty input', () => expect(chunk([], 2)).toEqual([]));
  it('rejects a zero size', () => expect(() => chunk([1], 0)).toThrow(TypeError));
});
