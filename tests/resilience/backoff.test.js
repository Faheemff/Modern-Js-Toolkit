import { describe, it, expect } from 'vitest';
import { backoff } from '../../src/resilience/backoff.js';
describe('backoff', () => {
  it('grows by the configured factor', () =>
    expect(backoff(2, { base: 100, factor: 2 })).toBe(400));
  it('caps the delay and applies deterministic jitter', () =>
    expect(backoff(5, { base: 100, max: 300, jitter: 0.5, random: () => 0 })).toBe(150));
  it('rejects invalid attempts', () => expect(() => backoff(-1)).toThrow(TypeError));
});
