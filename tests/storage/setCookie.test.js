import { describe, it, expect, vi } from 'vitest';
import { setCookie } from '../../src/storage/setCookie.js';
describe('setCookie', () => {
  it('writes an encoded cookie and attributes', () => {
    const doc = {};
    vi.stubGlobal('document', doc);
    expect(setCookie('a b', 'x y', { maxAge: 60, secure: true })).toBe(true);
    expect(doc.cookie).toContain('a%20b=x%20y');
    expect(doc.cookie).toContain('Max-Age=60');
    vi.unstubAllGlobals();
  });
  it('returns false outside a browser', () => {
    vi.stubGlobal('document', undefined);
    expect(setCookie('x', 'y')).toBe(false);
    vi.unstubAllGlobals();
  });
});
