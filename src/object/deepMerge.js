/** Merge enumerable object properties, recursively merging plain objects.
 * @example deepMerge(defaults, userOptions)
 */
export function deepMerge(target, source) {
  const targetProto =
    target && typeof target === 'object' ? Object.getPrototypeOf(target) : undefined;
  const sourceProto =
    source && typeof source === 'object' ? Object.getPrototypeOf(source) : undefined;
  const targetIsPlain = targetProto === Object.prototype || targetProto === null;
  const sourceIsPlain = sourceProto === Object.prototype || sourceProto === null;
  if (!targetIsPlain || !sourceIsPlain)
    throw new TypeError('deepMerge: inputs must be plain objects');
  const out = Object.create(Object.getPrototypeOf(target) === null ? null : Object.prototype);
  for (const key of Object.keys(target)) {
    if (!['__proto__', 'constructor', 'prototype'].includes(key)) out[key] = target[key];
  }
  for (const key of Object.keys(source)) {
    if (['__proto__', 'constructor', 'prototype'].includes(key)) continue;
    const a = out[key],
      b = source[key];
    const aProto = a && typeof a === 'object' ? Object.getPrototypeOf(a) : undefined;
    const bProto = b && typeof b === 'object' ? Object.getPrototypeOf(b) : undefined;
    const bothPlain =
      (aProto === Object.prototype || aProto === null) &&
      (bProto === Object.prototype || bProto === null);
    out[key] = bothPlain ? deepMerge(a, b) : b;
  }
  return out;
}
