import { describe, it, expect } from 'vitest';
import { camelCase } from '../../src/string/camelCase.js';
describe('camelCase', () => {
  it('converts spaces and punctuation', () =>
    expect(camelCase('hello-world test')).toBe('helloWorldTest'));
  it('splits an existing camel word', () => expect(camelCase('helloWorld')).toBe('helloWorld'));
  it('handles empty input', () => expect(camelCase('')).toBe(''));
});
