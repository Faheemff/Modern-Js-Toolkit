import { describe, it, expect, vi } from 'vitest';
import { pubsub } from '../../src/realtime/pubsub.js';
describe('pubsub', () => {
  it('publishes values to topic subscribers', () => {
    const bus = pubsub();
    const fn = vi.fn();
    bus.subscribe('updates', fn);
    bus.publish('updates', { id: 1 });
    expect(fn).toHaveBeenCalledWith({ id: 1 });
  });
  it('keeps topics separate', () => {
    const bus = pubsub();
    const fn = vi.fn();
    bus.subscribe('a', fn);
    bus.publish('b', 1);
    expect(fn).not.toHaveBeenCalled();
  });
  it('returns an unsubscribe function', () => {
    const bus = pubsub();
    const fn = vi.fn();
    const off = bus.subscribe('x', fn);
    off();
    bus.publish('x', 1);
    expect(fn).not.toHaveBeenCalled();
  });
});
