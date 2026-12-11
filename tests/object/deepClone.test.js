import { describe, it, expect } from 'vitest';
import { deepClone } from '../../src/object/deepClone.js';
describe('deepClone', () => {
  it('copies nested values and dates', () => {
    const input = { a: [1], date: new Date(0) };
    const copy = deepClone(input);
    expect(copy).toEqual(input);
    expect(copy).not.toBe(input);
    expect(copy.date).not.toBe(input.date);
  });
  it('preserves circular references', () => {
    const input = {};
    input.self = input;
    expect(deepClone(input).self).toBeDefined();
    const copy = deepClone(input);
    expect(copy.self).toBe(copy);
  });
  it('clones maps and sets', () => {
    const copy = deepClone({ map: new Map([['a', { n: 1 }]]), set: new Set([1]) });
    expect(copy.map.get('a')).toEqual({ n: 1 });
    expect(copy.set.has(1)).toBe(true);
  });
});
