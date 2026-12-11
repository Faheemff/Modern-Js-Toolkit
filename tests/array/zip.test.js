import { describe, it, expect } from 'vitest';
import { zip } from '../../src/array/zip.js';
describe('zip', () => {
  it('combines values at matching indexes', () =>
    expect(zip(['a', 'b'], [1, 2])).toEqual([
      ['a', 1],
      ['b', 2],
    ]));
  it('stops at the shortest array', () => expect(zip([1, 2], ['a'])).toEqual([[1, 'a']]));
  it('rejects non-array arguments', () => expect(() => zip([1], null)).toThrow(TypeError));
});
