import { describe, it, expect, vi } from 'vitest';
import { removeCookie } from '../../src/storage/removeCookie.js';
describe('removeCookie', () => {
  it('expires a cookie at its path', () => {
    const doc = {};
    vi.stubGlobal('document', doc);
    expect(removeCookie('session', '/app')).toBe(true);
    expect(doc.cookie).toContain('Max-Age=0');
    expect(doc.cookie).toContain('Path=/app');
    vi.unstubAllGlobals();
  });
  it('returns false outside a browser', () => {
    vi.stubGlobal('document', undefined);
    expect(removeCookie('x')).toBe(false);
    vi.unstubAllGlobals();
  });
});
