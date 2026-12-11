import { describe, it, expect } from 'vitest';
import { streamSSE } from '../../src/ai/streamSSE.js';
describe('streamSSE', () => {
  it('handles split lines, CRLF, and multiline data', async () => {
    const chunks = ['event: upd\r\ndata: first\r', '\ndata: second\r\n\r\nid: 4\ndata: done\n\n'];
    const stream = new ReadableStream({
      start(controller) {
        for (const chunk of chunks) controller.enqueue(new TextEncoder().encode(chunk));
        controller.close();
      },
    });
    const events = [];
    for await (const event of streamSSE(stream)) events.push(event);
    expect(events).toEqual([
      { event: 'upd', data: 'first\nsecond' },
      { event: 'message', data: 'done', id: '4' },
    ]);
  });
  it('ignores comments and dispatches the final event at eof', async () => {
    const stream = new ReadableStream({
      start(c) {
        c.enqueue(new TextEncoder().encode(': ping\ndata: last'));
        c.close();
      },
    });
    const events = [];
    for await (const event of streamSSE(stream)) events.push(event);
    expect(events[0].data).toBe('last');
  });
  it('rejects input without a reader', async () => {
    await expect(streamSSE({}).next()).rejects.toThrow(TypeError);
  });
});
