/** Return a redacted copy of nested data and common token strings.
 * @example redact({ apiKey: 'secret-value' })
 */
export function redact(
  value,
  { replacement = '[REDACTED]', keys = /api[-_]?key|authorization|secret|token|password/i } = {},
) {
  const seen = new WeakMap();
  function clean(item) {
    if (typeof item === 'string')
      return item
        .replace(/\bBearer\s+[A-Za-z0-9._~+/-]+=*/gi, 'Bearer ' + replacement)
        .replace(/\bsk-[A-Za-z0-9_-]{8,}\b/g, replacement);
    if (!item || typeof item !== 'object') return item;
    if (seen.has(item)) return '[Circular]';
    const out = Array.isArray(item) ? [] : {};
    seen.set(item, out);
    for (const [key, entry] of Object.entries(item))
      out[key] = keys.test(key) ? replacement : clean(entry);
    return out;
  }
  return clean(value);
}
