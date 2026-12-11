import { describe, it, expect } from 'vitest';
import { lruCache } from '../../src/cache/lruCache.js';
describe('lruCache', () => {
  it('evicts the least recently used value', () => {
    const cache = lruCache(2);
    cache.set('a', 1).set('b', 2);
    cache.get('a');
    cache.set('c', 3);
    expect(cache.has('b')).toBe(false);
    expect(cache.get('a')).toBe(1);
  });
  it('updates an existing key without growing', () => {
    const cache = lruCache(1);
    cache.set('a', 1).set('a', 2);
    expect(cache.size).toBe(1);
    expect(cache.get('a')).toBe(2);
  });
  it('rejects zero capacity', () => expect(() => lruCache(0)).toThrow(TypeError));
});
