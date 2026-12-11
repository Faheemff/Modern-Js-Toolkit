import { describe, it, expect, vi } from 'vitest';
import { throttle } from '../../src/resilience/throttle.js';
describe('throttle', () => {
  it('runs immediately and limits repeat calls', () => {
    vi.useFakeTimers();
    const fn = vi.fn();
    const limited = throttle(fn, 10);
    limited(1);
    limited(2);
    expect(fn).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(10);
    expect(fn).toHaveBeenCalledTimes(2);
    vi.useRealTimers();
  });
  it('can cancel a pending trailing call', () => {
    vi.useFakeTimers();
    const fn = vi.fn();
    const limited = throttle(fn, 10);
    limited();
    limited('trailing');
    limited.cancel();
    vi.advanceTimersByTime(10);
    expect(fn).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });
  it('rejects invalid wait values', () => expect(() => throttle(() => {}, -1)).toThrow(TypeError));
});
