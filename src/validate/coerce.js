/** Convert a string or primitive to a supported runtime type.
 * @example coerce('42', 'number')
 */
export function coerce(value, type) {
  if (type === 'string') return String(value);
  if (type === 'number') {
    const result = Number(value);
    if (!Number.isFinite(result)) throw new TypeError('coerce: invalid number');
    return result;
  }
  if (type === 'boolean') {
    if (value === true || value === 'true' || value === '1' || value === 1) return true;
    if (value === false || value === 'false' || value === '0' || value === 0) return false;
    throw new TypeError('coerce: invalid boolean');
  }
  if (type === 'json') {
    try {
      return JSON.parse(String(value));
    } catch {
      throw new TypeError('coerce: invalid JSON');
    }
  }
  if (type === 'date') {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) throw new TypeError('coerce: invalid date');
    return date;
  }
  throw new TypeError('coerce: unsupported type');
}
