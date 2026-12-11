/** Read Server-Sent Events from a Response or readable stream.
 * @example for await (const event of streamSSE(response)) console.log(event.data)
 */
export async function* streamSSE(input, { signal } = {}) {
  const stream = input?.body ?? input;
  if (!stream || typeof stream.getReader !== 'function')
    throw new TypeError('streamSSE: expected a readable response');
  if (signal?.aborted) throw Object.assign(new Error('Operation aborted'), { name: 'AbortError' });
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let data = [];
  let event = '';
  let id;
  let retry;
  function consume(line) {
    if (line === '') {
      if (!data.length) {
        event = '';
        return null;
      }
      const result = {
        data: data.join('\n'),
        event: event || 'message',
        ...(id === undefined ? {} : { id }),
        ...(retry === undefined ? {} : { retry }),
      };
      data = [];
      event = '';
      return result;
    }
    if (line[0] === ':') return null;
    const colon = line.indexOf(':');
    const field = colon < 0 ? line : line.slice(0, colon);
    let value = colon < 0 ? '' : line.slice(colon + 1);
    if (value[0] === ' ') value = value.slice(1);
    if (field === 'data') data.push(value);
    else if (field === 'event') event = value;
    else if (field === 'id' && !value.includes('\0')) id = value;
    else if (field === 'retry' && /^\d+$/.test(value)) retry = Number(value);
    return null;
  }
  const cancel = () => reader.cancel();
  signal?.addEventListener('abort', cancel, { once: true });
  try {
    while (true) {
      if (signal?.aborted)
        throw Object.assign(new Error('Operation aborted'), { name: 'AbortError' });
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop();
      for (const line of lines) {
        const result = consume(line);
        if (result) yield result;
      }
    }
    buffer += decoder.decode();
    if (buffer) {
      const result = consume(buffer);
      if (result) yield result;
    }
    const last = consume('');
    if (last) yield last;
  } finally {
    signal?.removeEventListener('abort', cancel);
    reader.releaseLock();
  }
}
