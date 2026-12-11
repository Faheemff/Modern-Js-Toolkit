import { describe, it, expect, vi } from 'vitest';
import { debounce } from '../../src/resilience/debounce.js';
describe('debounce', () => {
  it('waits until calls stop', () => {
    vi.useFakeTimers();
    const fn = vi.fn();
    const later = debounce(fn, 10);
    later(1);
    later(2);
    vi.advanceTimersByTime(10);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith(2);
    vi.useRealTimers();
  });
  it('can flush a pending call', () => {
    vi.useFakeTimers();
    const fn = vi.fn((x) => x);
    const later = debounce(fn, 20);
    later(3);
    expect(later.flush()).toBe(3);
    expect(fn).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });
  it('rejects invalid wait values', () => expect(() => debounce(() => {}, -1)).toThrow(TypeError));
});
