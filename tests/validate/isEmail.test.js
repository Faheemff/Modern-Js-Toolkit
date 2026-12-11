import { describe, it, expect } from 'vitest';
import { isEmail } from '../../src/validate/isEmail.js';
describe('isEmail', () => {
  it('accepts a basic email address', () => expect(isEmail('a.b@example.com')).toBe(true));
  it('rejects missing domains', () => expect(isEmail('person@localhost')).toBe(false));
  it('rejects non-string input', () => expect(isEmail(null)).toBe(false));
});
