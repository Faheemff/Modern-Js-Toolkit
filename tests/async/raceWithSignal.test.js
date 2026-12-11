import { describe, it, expect } from 'vitest';
import { raceWithSignal } from '../../src/async/raceWithSignal.js';
describe('raceWithSignal', () => {
  it('returns a fulfilled value', async () =>
    await expect(raceWithSignal(Promise.resolve(3), new AbortController().signal)).resolves.toBe(
      3,
    ));
  it('rejects when aborted', async () => {
    const c = new AbortController();
    c.abort();
    await expect(raceWithSignal(new Promise(() => {}), c.signal)).rejects.toMatchObject({
      name: 'AbortError',
    });
  });
  it('preserves the original rejection', async () =>
    await expect(
      raceWithSignal(Promise.reject(Error('fail')), new AbortController().signal),
    ).rejects.toThrow('fail'));
});
