import { describe, it, expect, vi } from 'vitest';
import { rateLimiter } from '../../src/resilience/rateLimiter.js';
describe('rateLimiter', () => {
  it('allows the configured burst', async () => {
    const limit = rateLimiter({ limit: 2, interval: 100 });
    await limit.acquire();
    await limit.acquire();
    expect(limit.pending).toBe(2);
  });
  it('waits for a slot to expire', async () => {
    vi.useFakeTimers();
    const limit = rateLimiter({ limit: 1, interval: 100 });
    await limit.acquire();
    const next = limit.acquire();
    await vi.advanceTimersByTimeAsync(100);
    await expect(next).resolves.toBeUndefined();
    vi.useRealTimers();
  });
  it('rejects an invalid limit', () =>
    expect(() => rateLimiter({ limit: 0, interval: 100 })).toThrow(TypeError));
});
