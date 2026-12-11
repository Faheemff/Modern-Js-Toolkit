/** Build a small required-field validator from type names or predicates.
 * @example schema({ name: 'string', active: 'boolean' }).parse(input)
 */
export function schema(shape) {
  if (!shape || typeof shape !== 'object' || Array.isArray(shape))
    throw new TypeError('schema: shape must be an object');
  return {
    parse(value) {
      if (!value || typeof value !== 'object' || Array.isArray(value))
        throw new TypeError('schema: value must be an object');
      for (const [key, rule] of Object.entries(shape)) {
        const item = value[key];
        const valid =
          typeof rule === 'function'
            ? rule(item)
            : rule === 'array'
              ? Array.isArray(item)
              : rule === 'object'
                ? item !== null && typeof item === 'object' && !Array.isArray(item)
                : typeof item === rule;
        if (!Object.hasOwn(value, key) || !valid)
          throw new TypeError('schema: invalid field ' + key);
      }
      return value;
    },
  };
}
