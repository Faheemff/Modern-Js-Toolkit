import { describe, it, expect } from 'vitest';
import { queue } from '../../src/async/queue.js';
describe('queue', () => {
  it('runs tasks in order and resolves their results', async () => {
    const jobs = queue({ concurrency: 1 });
    const seen = [];
    const a = jobs.add(async () => {
      seen.push(1);
      return 'a';
    });
    const b = jobs.add(() => {
      seen.push(2);
      return 'b';
    });
    await expect(Promise.all([a, b])).resolves.toEqual(['a', 'b']);
    expect(seen).toEqual([1, 2]);
  });
  it('reports idle after work finishes', async () => {
    const jobs = queue();
    await jobs.add(() => 1);
    await expect(jobs.onIdle()).resolves.toBeUndefined();
  });
  it('rejects a non-function task', async () =>
    await expect(queue().add(null)).rejects.toThrow(TypeError));
});
