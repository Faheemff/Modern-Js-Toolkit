import { describe, it, expect, vi } from 'vitest';
import { copyToClipboard } from '../../src/dom/copyToClipboard.js';
describe('copyToClipboard', () => {
  it('uses the browser clipboard API', async () => {
    vi.stubGlobal('navigator', { clipboard: { writeText: vi.fn().mockResolvedValue(undefined) } });
    await copyToClipboard('hello');
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith('hello');
    vi.unstubAllGlobals();
  });
  it('reports when no browser clipboard is available', async () => {
    vi.stubGlobal('navigator', undefined);
    vi.stubGlobal('document', undefined);
    await expect(copyToClipboard('x')).rejects.toThrow('clipboard is not available');
    vi.unstubAllGlobals();
  });
});
