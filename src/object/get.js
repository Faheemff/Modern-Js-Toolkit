/** Read a nested value using a dot path or an array of path segments.
 * @example get(user, 'profile.name', 'Unknown')
 */
export function get(obj, path, fallback) {
  const parts = Array.isArray(path)
    ? path
    : String(path)
        .replace(/\[(\d+)\]/g, '.$1')
        .split('.')
        .filter(Boolean);
  let value = obj;
  for (const part of parts) {
    if (value === null || value === undefined || !Object.hasOwn(Object(value), part))
      return fallback;
    value = value[part];
  }
  return value;
}
