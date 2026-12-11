import { describe, it, expect, vi } from 'vitest';
import { timeout } from '../../src/async/timeout.js';
describe('timeout', () => {
  it('passes through a promise result', async () =>
    await expect(timeout(Promise.resolve(4), 100)).resolves.toBe(4));
  it('rejects when the timer expires', async () => {
    vi.useFakeTimers();
    const result = timeout(new Promise(() => {}), 5);
    vi.advanceTimersByTime(5);
    await expect(result).rejects.toThrow('Operation timed out');
    vi.useRealTimers();
  });
  it('rejects invalid durations', () =>
    expect(() => timeout(Promise.resolve(), -1)).toThrow(TypeError));
});
