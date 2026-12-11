import { describe, it, expect } from 'vitest';
import { circuitBreaker } from '../../src/resilience/circuitBreaker.js';
describe('circuitBreaker', () => {
  it('opens after the failure threshold', async () => {
    const breaker = circuitBreaker({ threshold: 1 });
    await expect(
      breaker.execute(() => {
        throw Error('down');
      }),
    ).rejects.toThrow('down');
    await expect(breaker.execute(() => 1)).rejects.toThrow('circuit is open');
  });
  it('allows a probe after the reset time', async () => {
    let now = 0;
    const breaker = circuitBreaker({ threshold: 1, resetTimeout: 10, now: () => now });
    await breaker
      .execute(() => {
        throw Error('down');
      })
      .catch(() => {});
    now = 10;
    await expect(breaker.execute(() => 'ok')).resolves.toBe('ok');
    expect(breaker.state).toBe('closed');
  });
  it('can be reset manually', async () => {
    const breaker = circuitBreaker({ threshold: 1 });
    await breaker
      .execute(() => {
        throw Error('down');
      })
      .catch(() => {});
    breaker.reset();
    expect(breaker.state).toBe('closed');
  });
});
