import { describe, it, expect, vi } from 'vitest';
import { isInViewport } from '../../src/dom/isInViewport.js';
describe('isInViewport', () => {
  it('detects an element overlapping the viewport', () => {
    vi.stubGlobal('window', { innerHeight: 100, innerWidth: 100 });
    expect(
      isInViewport({ getBoundingClientRect: () => ({ top: 90, bottom: 110, left: 0, right: 10 }) }),
    ).toBe(true);
    vi.unstubAllGlobals();
  });
  it('rejects an element below the viewport', () => {
    vi.stubGlobal('window', { innerHeight: 100, innerWidth: 100 });
    expect(
      isInViewport({
        getBoundingClientRect: () => ({ top: 101, bottom: 120, left: 0, right: 10 }),
      }),
    ).toBe(false);
    vi.unstubAllGlobals();
  });
  it('returns false for a missing element', () => expect(isInViewport(null)).toBe(false));
});
