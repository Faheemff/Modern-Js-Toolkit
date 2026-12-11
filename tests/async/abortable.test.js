import { describe, it, expect } from 'vitest';
import { abortable } from '../../src/async/abortable.js';
describe('abortable', () => {
  it('passes its signal to a task', async () => {
    const c = new AbortController();
    await expect(abortable((signal) => signal === c.signal, { signal: c.signal })).resolves.toBe(
      true,
    );
  });
  it('rejects when the signal aborts during work', async () => {
    const c = new AbortController();
    const result = abortable(() => new Promise(() => {}), { signal: c.signal });
    c.abort();
    await expect(result).rejects.toMatchObject({ name: 'AbortError' });
  });
  it('requires a task function', () => expect(() => abortable(null)).toThrow(TypeError));
});
