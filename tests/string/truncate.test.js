import { describe, it, expect } from 'vitest';
import { truncate } from '../../src/string/truncate.js';
describe('truncate', () => {
  it('adds the suffix within the requested length', () =>
    expect(truncate('long title', 7)).toBe('long t…'));
  it('leaves short text alone', () => expect(truncate('short', 8)).toBe('short'));
  it('rejects negative lengths', () => expect(() => truncate('text', -1)).toThrow(TypeError));
});
