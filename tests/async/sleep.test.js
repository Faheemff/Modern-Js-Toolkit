import { describe, it, expect, vi } from 'vitest';
import { sleep } from '../../src/async/sleep.js';
describe('sleep', () => {
  it('resolves after the requested delay', async () => {
    vi.useFakeTimers();
    const done = sleep(20);
    vi.advanceTimersByTime(20);
    await expect(done).resolves.toBeUndefined();
    vi.useRealTimers();
  });
  it('rejects invalid delays', () => expect(() => sleep(-1)).toThrow(TypeError));
  it('rejects when the signal is already aborted', async () => {
    const c = new AbortController();
    c.abort();
    await expect(sleep(1, { signal: c.signal })).rejects.toMatchObject({ name: 'AbortError' });
  });
});
