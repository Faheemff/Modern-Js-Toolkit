import { describe, it, expect, vi } from 'vitest';
import { onClickOutside } from '../../src/dom/onClickOutside.js';
describe('onClickOutside', () => {
  it('calls the handler for an outside pointer event and removes the listener', () => {
    const handler = vi.fn(),
      inside = {};
    const addEventListener = vi.fn((_, fn) => {
        inside.listener = fn;
      }),
      removeEventListener = vi.fn();
    vi.stubGlobal('document', { addEventListener, removeEventListener });
    const element = { contains: () => false };
    const off = onClickOutside(element, handler);
    inside.listener({ target: {} });
    expect(handler).toHaveBeenCalledOnce();
    off();
    expect(removeEventListener).toHaveBeenCalledOnce();
    vi.unstubAllGlobals();
  });
  it('returns a no-op cleanup without a document', () => {
    vi.stubGlobal('document', undefined);
    expect(onClickOutside({}, () => {})).toBeTypeOf('function');
    vi.unstubAllGlobals();
  });
});
