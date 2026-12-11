import { describe, it, expect, vi } from 'vitest';
import { eventEmitter } from '../../src/realtime/eventEmitter.js';
describe('eventEmitter', () => {
  it('notifies listeners and returns an unsubscribe function', () => {
    const events = eventEmitter();
    const fn = vi.fn();
    const off = events.on('ready', fn);
    events.emit('ready', 1);
    expect(fn).toHaveBeenCalledWith(1);
    off();
    expect(events.listenerCount('ready')).toBe(0);
  });
  it('runs once listeners only once', () => {
    const events = eventEmitter();
    const fn = vi.fn();
    events.once('done', fn);
    events.emit('done');
    events.emit('done');
    expect(fn).toHaveBeenCalledOnce();
  });
  it('rejects non-function listeners', () =>
    expect(() => eventEmitter().on('x', null)).toThrow(TypeError));
});
