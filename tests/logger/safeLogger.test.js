import { describe, it, expect, vi } from 'vitest';
import { safeLogger } from '../../src/logger/safeLogger.js';
describe('safeLogger', () => {
  it('redacts nested secrets before forwarding', () => {
    const sink = { info: vi.fn() };
    const log = safeLogger(sink);
    log.info({ apiKey: 'private' });
    expect(sink.info).toHaveBeenCalledWith({ apiKey: '[REDACTED]' });
  });
  it('supports the standard log levels', () => {
    const sink = { warn: vi.fn(), error: vi.fn() };
    const log = safeLogger(sink);
    log.warn('x');
    log.error('y');
    expect(sink.warn).toHaveBeenCalledOnce();
    expect(sink.error).toHaveBeenCalledOnce();
  });
  it('does not mutate logged objects', () => {
    const sink = { info: vi.fn() },
      input = { token: 'x' };
    safeLogger(sink).info(input);
    expect(input.token).toBe('x');
  });
});
