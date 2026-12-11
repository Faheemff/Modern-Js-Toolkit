import { describe, it, expect } from 'vitest';
import { promptTemplate } from '../../src/ai/promptTemplate.js';
describe('promptTemplate', () => {
  it('fills simple and nested values', () =>
    expect(promptTemplate('Hi {{user.name}}', { user: { name: 'Ada' } })).toBe('Hi Ada'));
  it('converts null values to empty text', () =>
    expect(promptTemplate('{{value}}', { value: null })).toBe(''));
  it('throws for a missing placeholder', () =>
    expect(() => promptTemplate('{{name}}', {})).toThrow('missing value'));
});
