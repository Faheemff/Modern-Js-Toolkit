import { describe, it, expect } from 'vitest';
import { maskSecret } from '../../src/string/maskSecret.js';
describe('maskSecret', () => {
  it('leaves the selected edges visible', () =>
    expect(maskSecret('secret-value')).toBe('se********ue'));
  it('masks short secrets completely', () => expect(maskSecret('abc')).toBe('***'));
  it('supports a zero-length suffix', () =>
    expect(maskSecret('secret', { visibleStart: 1, visibleEnd: 0 })).toBe('s*****'));
});
