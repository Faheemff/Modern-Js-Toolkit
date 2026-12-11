import { describe, it, expect } from 'vitest';
import { slugify } from '../../src/string/slugify.js';
describe('slugify', () => {
  it('normalizes punctuation and spaces', () =>
    expect(slugify('Hello, World!')).toBe('hello-world'));
  it('removes accents', () => expect(slugify('Crème brûlée')).toBe('creme-brulee'));
  it('returns empty text for null', () => expect(slugify(null)).toBe(''));
});
