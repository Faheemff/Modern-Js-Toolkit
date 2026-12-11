/** Calculate a capped exponential delay with symmetric jitter.
 * @example backoff(3, { base: 200, jitter: 0.2 })
 */
export function backoff(
  attempt,
  { base = 100, factor = 2, max = 30000, jitter = 0, random = Math.random } = {},
) {
  if (
    !Number.isInteger(attempt) ||
    attempt < 0 ||
    !Number.isFinite(base) ||
    base < 0 ||
    !Number.isFinite(factor) ||
    factor < 1 ||
    !Number.isFinite(max) ||
    max < 0 ||
    !Number.isFinite(jitter) ||
    jitter < 0 ||
    jitter > 1 ||
    typeof random !== 'function'
  )
    throw new TypeError('backoff: invalid inputs');
  const raw = Math.min(max, base * factor ** attempt);
  return Math.max(0, Math.round(raw * (1 - jitter + random() * jitter * 2)));
}
