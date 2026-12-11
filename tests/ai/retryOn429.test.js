import { describe, it, expect, vi } from 'vitest';
import { retryOn429 } from '../../src/ai/retryOn429.js';
describe('retryOn429', () => {
  it('waits for Retry-After and retries a 429', async () => {
    vi.useFakeTimers();
    const request = vi
      .fn()
      .mockResolvedValueOnce(new Response('', { status: 429, headers: { 'retry-after': '2' } }))
      .mockResolvedValue(new Response('ok'));
    const result = retryOn429(request, { retries: 1 });
    await vi.runAllTimersAsync();
    await expect(result).resolves.toMatchObject({ status: 200 });
    expect(request).toHaveBeenCalledTimes(2);
    vi.useRealTimers();
  });
  it('returns other statuses without retrying', async () => {
    const request = vi.fn().mockResolvedValue(new Response('no', { status: 503 }));
    await retryOn429(request);
    expect(request).toHaveBeenCalledOnce();
  });
  it('rejects invalid retry counts', () =>
    expect(retryOn429(() => null, { retries: -1 })).rejects.toThrow(TypeError));
});
