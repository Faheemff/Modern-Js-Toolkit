import { describe, it, expect } from 'vitest';
import { redact } from '../../src/string/redact.js';
describe('redact', () => {
  it('redacts secret-looking keys without changing the input', () => {
    const value = { apiKey: 'abc', nested: { safe: 1 } };
    expect(redact(value)).toEqual({ apiKey: '[REDACTED]', nested: { safe: 1 } });
    expect(value.apiKey).toBe('abc');
  });
  it('masks bearer tokens in strings', () =>
    expect(redact('Authorization: Bearer abc.def')).toBe('Authorization: Bearer [REDACTED]'));
  it('marks circular references', () => {
    const value = {};
    value.self = value;
    expect(redact(value).self).toBe('[Circular]');
  });
});
