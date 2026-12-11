import { describe, it, expect } from 'vitest';
import { assertEnv } from '../../src/validate/assertEnv.js';
describe('assertEnv', () => {
  it('returns a configured value', () =>
    expect(assertEnv('KEY', { KEY: 'secret' })).toBe('secret'));
  it('rejects missing and blank values', () => {
    expect(() => assertEnv('KEY', {})).toThrow('missing KEY');
    expect(() => assertEnv('KEY', { KEY: '  ' })).toThrow('missing KEY');
  });
  it('rejects an empty name', () => expect(() => assertEnv('', {})).toThrow(TypeError));
});
