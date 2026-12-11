import { describe, it, expect } from 'vitest';
import { parseResponse } from '../../src/http/parseResponse.js';
describe('parseResponse', () => {
  it('parses JSON success bodies', async () =>
    await expect(
      parseResponse({
        status: 200,
        ok: true,
        headers: { get: () => 'application/json' },
        text: async () => '{"ok":true}',
      }),
    ).resolves.toEqual({ ok: true }));
  it('returns null for a no-content response', async () =>
    await expect(parseResponse({ status: 204, ok: true, text: async () => '' })).resolves.toBe(
      null,
    ));
  it('throws an error with status for HTTP failures', async () =>
    await expect(
      parseResponse({
        status: 404,
        ok: false,
        headers: { get: () => 'text/plain' },
        text: async () => 'missing',
      }),
    ).rejects.toMatchObject({ message: 'HTTP 404', status: 404 }));
});
