import { describe, it, expect, vi } from 'vitest';
import { ttlCache } from '../../src/cache/ttlCache.js';
describe('ttlCache', () => {
  it('returns values before their ttl expires', () => {
    vi.useFakeTimers();
    const cache = ttlCache({ ttl: 100 });
    cache.set('a', 1);
    vi.advanceTimersByTime(99);
    expect(cache.get('a')).toBe(1);
    vi.useRealTimers();
  });
  it('removes expired entries on read', () => {
    vi.useFakeTimers();
    const cache = ttlCache({ ttl: 10 });
    cache.set('a', 1);
    vi.advanceTimersByTime(11);
    expect(cache.get('a')).toBeUndefined();
    expect(cache.size).toBe(0);
    vi.useRealTimers();
  });
  it('rejects a negative ttl', () => expect(() => ttlCache({ ttl: -1 })).toThrow(TypeError));
});
