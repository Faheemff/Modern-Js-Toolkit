import { describe, it, expect, vi } from 'vitest';
import { wsReconnect } from '../../src/realtime/wsReconnect.js';
describe('wsReconnect', () => {
  it('connects and sends only when the socket is open', () => {
    class Socket {
      static last;
      constructor(url) {
        this.url = url;
        this.readyState = 0;
        Socket.last = this;
      }
      send(value) {
        this.sent = value;
      }
      close() {}
    }
    const client = wsReconnect('wss://example.test', { WebSocket: Socket });
    expect(client.send('x')).toBe(false);
    Socket.last.readyState = 1;
    expect(client.send('x')).toBe(true);
    expect(Socket.last.sent).toBe('x');
    client.close();
  });
  it('reconnects after close with the configured delay', () => {
    vi.useFakeTimers();
    class Socket {
      static instances = [];
      constructor() {
        Socket.instances.push(this);
      }
      close() {}
    }
    const client = wsReconnect('ws://test', { WebSocket: Socket, minDelay: 10, maxDelay: 10 });
    Socket.instances[0].onclose({});
    vi.advanceTimersByTime(10);
    expect(Socket.instances).toHaveLength(2);
    client.close();
    vi.useRealTimers();
  });
  it('rejects a missing WebSocket constructor', () =>
    expect(() => wsReconnect('ws://test', { WebSocket: null })).toThrow(TypeError));
});
