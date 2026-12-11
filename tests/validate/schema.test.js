import { describe, it, expect } from 'vitest';
import { schema } from '../../src/validate/schema.js';
describe('schema', () => {
  it('accepts a value matching field types', () => {
    const value = { name: 'Ada', count: 2 };
    expect(schema({ name: 'string', count: (v) => Number.isInteger(v) }).parse(value)).toBe(value);
  });
  it('rejects a missing required field', () =>
    expect(() => schema({ name: 'string' }).parse({})).toThrow('invalid field name'));
  it('rejects non-object input', () =>
    expect(() => schema({ name: 'string' }).parse(null)).toThrow(TypeError));
});
