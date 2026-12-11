import { describe, it, expect, vi } from 'vitest';
import { createApiClient } from '../../src/http/createApiClient.js';
describe('createApiClient', () => {
  it('sends a JSON request and parses its response', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        status: 200,
        ok: true,
        headers: { get: () => 'application/json' },
        text: async () => '{"id":1}',
      }),
    );
    const api = createApiClient('https://example.com/api/');
    await expect(api.get('users')).resolves.toEqual({ id: 1 });
    expect(fetch).toHaveBeenCalledWith(
      new URL('users', 'https://example.com/api/'),
      expect.objectContaining({ method: 'GET' }),
    );
    vi.unstubAllGlobals();
  });
  it('rejects an invalid base URL type', () =>
    expect(() => createApiClient(null)).toThrow(TypeError));
});
