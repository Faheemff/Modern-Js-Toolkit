import { describe, it, expect, vi } from 'vitest';
import { fetchWithRetry } from '../../src/http/fetchWithRetry.js';
describe('fetchWithRetry', () => {
  it('retries a server error and returns the next response', async () => {
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValueOnce({ ok: false, status: 503 })
        .mockResolvedValue({ ok: true, status: 200 }),
    );
    await expect(fetchWithRetry('/x', { retries: 1, delay: 0 })).resolves.toMatchObject({
      status: 200,
    });
    expect(fetch).toHaveBeenCalledTimes(2);
    vi.unstubAllGlobals();
  });
  it('does not retry client errors', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404 }));
    await fetchWithRetry('/x', { retries: 3, delay: 0 });
    expect(fetch).toHaveBeenCalledOnce();
    vi.unstubAllGlobals();
  });
  it('rejects invalid retry counts', () =>
    expect(fetchWithRetry('/x', { retries: -1 })).rejects.toThrow(TypeError));
});
