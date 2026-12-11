import { redact } from '../string/redact.js';
/** Wrap a logger and redact secrets before forwarding messages.
 * @example const log = safeLogger(); log.info('response', body)
 */
export function safeLogger(sink = globalThis.console) {
  const wrap =
    (level) =>
    (...args) =>
      sink?.[level]?.(...args.map((value) => redact(value)));
  return { debug: wrap('debug'), info: wrap('info'), warn: wrap('warn'), error: wrap('error') };
}
