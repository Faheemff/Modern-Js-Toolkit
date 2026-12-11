import { describe, it, expect } from 'vitest';
import { buildQuery } from '../../src/http/buildQuery.js';
describe('buildQuery', () => {
  it('encodes values and repeats array keys', () =>
    expect(buildQuery({ q: 'hello world', tag: ['a', 'b'] })).toBe('q=hello+world&tag=a&tag=b'));
  it('skips nullish values', () => expect(buildQuery({ q: null, page: 2 })).toBe('page=2'));
  it('rejects array input', () => expect(() => buildQuery([])).toThrow(TypeError));
});
