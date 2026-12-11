import { describe, it, expect } from 'vitest';
import { chunkText } from '../../src/ai/chunkText.js';
describe('chunkText', () => {
  it('splits on word boundaries when possible', () =>
    expect(chunkText('one two three four', 9)).toEqual(['one two', 'three', 'four']));
  it('splits long words and keeps chunks within the limit', () =>
    expect(chunkText('abcdefgh', 3)).toEqual(['abc', 'def', 'gh']));
  it('rejects overlap equal to the chunk size', () =>
    expect(() => chunkText('text', 4, { overlap: 4 })).toThrow(TypeError));
});
