import { describe, it, expect } from 'vitest';
import { isURL } from '../../src/validate/isURL.js';
describe('isURL', () => {
  it('accepts an HTTPS URL', () => expect(isURL('https://example.com/path')).toBe(true));
  it('rejects relative paths', () => expect(isURL('/about')).toBe(false));
  it('rejects non-string input', () => expect(isURL(null)).toBe(false));
});
