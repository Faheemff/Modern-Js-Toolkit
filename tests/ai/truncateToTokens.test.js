import { describe, it, expect } from 'vitest';
import { truncateToTokens } from '../../src/ai/truncateToTokens.js';
describe('truncateToTokens', () => {
  it('keeps text that fits the approximate budget', () =>
    expect(truncateToTokens('short', 4)).toBe('short'));
  it('adds an ellipsis when it truncates', () =>
    expect(truncateToTokens('abcdefghij', 2)).toBe('abcdefg…'));
  it('rejects a negative token limit', () =>
    expect(() => truncateToTokens('text', -1)).toThrow(TypeError));
});
