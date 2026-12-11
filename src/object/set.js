/** Set a nested value in place and return the original object.
 * @example set(settings, 'theme.color', 'blue')
 */
export function set(obj, path, value) {
  const parts = Array.isArray(path)
    ? path.map(String)
    : String(path)
        .replace(/\[(\d+)\]/g, '.$1')
        .split('.')
        .filter(Boolean);
  if (!obj || typeof obj !== 'object') throw new TypeError('set: obj must be an object');
  if (parts.some((key) => ['__proto__', 'constructor', 'prototype'].includes(key)))
    throw new TypeError('set: unsafe path');
  let node = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    const key = parts[i];
    if (!node[key] || typeof node[key] !== 'object')
      node[key] = /^\d+$/.test(parts[i + 1]) ? [] : {};
    node = node[key];
  }
  if (parts.length) node[parts.at(-1)] = value;
  return obj;
}
