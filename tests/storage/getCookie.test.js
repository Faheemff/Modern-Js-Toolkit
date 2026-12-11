import { describe, it, expect, vi } from 'vitest';
import { getCookie } from '../../src/storage/getCookie.js';
describe('getCookie', () => {
  it('decodes the matching cookie value', () => {
    vi.stubGlobal('document', { cookie: 'theme=dark%20blue; other=x' });
    expect(getCookie('theme')).toBe('dark blue');
    vi.unstubAllGlobals();
  });
  it('returns null when the cookie is absent', () => {
    vi.stubGlobal('document', { cookie: '' });
    expect(getCookie('missing')).toBe(null);
    vi.unstubAllGlobals();
  });
  it('is safe outside a browser', () => {
    vi.stubGlobal('document', undefined);
    expect(getCookie('x')).toBe(null);
    vi.unstubAllGlobals();
  });
});
