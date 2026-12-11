import { describe, it, expect } from 'vitest';
import { omit } from '../../src/object/omit.js';
describe('omit', () => {
  it('leaves unlisted keys in a new object', () =>
    expect(omit({ a: 1, b: 2 }, ['a'])).toEqual({ b: 2 }));
  it('copies all keys for an empty exclusion list', () =>
    expect(omit({ a: 1 }, [])).toEqual({ a: 1 }));
  it('rejects null input', () => expect(() => omit(null, [])).toThrow(TypeError));
});
