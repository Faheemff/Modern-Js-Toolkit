import { describe, it, expect } from 'vitest';
import { groupBy } from '../../src/array/groupBy.js';
describe('groupBy', () => {
  it('groups values by property', () =>
    expect(groupBy([{ n: 'a' }, { n: 'b' }, { n: 'a' }], 'n')).toEqual({
      a: [{ n: 'a' }, { n: 'a' }],
      b: [{ n: 'b' }],
    }));
  it('returns an empty object for empty input', () =>
    expect(Object.keys(groupBy([], 'id'))).toEqual([]));
  it('rejects non-array input', () => expect(() => groupBy({}, 'id')).toThrow(TypeError));
});
