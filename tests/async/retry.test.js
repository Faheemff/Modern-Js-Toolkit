import { describe, it, expect, vi } from 'vitest';
import { retry } from '../../src/async/retry.js';
describe('retry', () => {
  it('retries with fake timers and returns a later result', async () => {
    vi.useFakeTimers();
    const fn = vi.fn().mockRejectedValueOnce(Error('temporary')).mockResolvedValue('ok');
    const result = retry(fn, { retries: 1, delay: 10, jitter: 0 });
    await vi.runAllTimersAsync();
    await expect(result).resolves.toBe('ok');
    expect(fn).toHaveBeenCalledTimes(2);
    vi.useRealTimers();
  });
  it('throws after the retry count is exhausted', async () =>
    await expect(retry(() => Promise.reject(Error('failed')), { retries: 0 })).rejects.toThrow(
      'failed',
    ));
  it('rejects invalid retry counts', () =>
    expect(retry(() => 1, { retries: -1 })).rejects.toThrow(TypeError));
});
