import { describe, it, expect } from 'vitest';
import { pick } from '../../src/object/pick.js';
describe('pick', () => {
  it('copies requested own keys', () =>
    expect(pick({ a: 1, b: 2 }, ['b', 'missing'])).toEqual({ b: 2 }));
  it('returns an empty object when no keys match', () => expect(pick({ a: 1 }, [])).toEqual({}));
  it('rejects null input', () => expect(() => pick(null, ['a'])).toThrow(TypeError));
});
