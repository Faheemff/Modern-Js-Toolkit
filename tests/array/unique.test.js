import { describe, it, expect } from 'vitest';
import { unique } from '../../src/array/unique.js';
describe('unique', () => {
  it('keeps the first copy of each value', () => expect(unique([1, 1, 2])).toEqual([1, 2]));
  it('supports a selected key', () =>
    expect(unique([{ id: 1 }, { id: 1 }, { id: 2 }], (x) => x.id)).toHaveLength(2));
  it('rejects non-array input', () => expect(() => unique(null)).toThrow(TypeError));
});
