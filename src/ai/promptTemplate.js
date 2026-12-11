/** Replace named double-brace placeholders and reject missing values.
 * @example promptTemplate('Hello {{name}}', { name: 'Ada' })
 */
export function promptTemplate(template, values) {
  if (typeof template !== 'string' || values === null || typeof values !== 'object')
    throw new TypeError('promptTemplate: invalid inputs');
  return template.replace(/\{\{\s*([\w.-]+)\s*\}\}/g, (_, key) => {
    const parts = key.split('.');
    let value = values;
    for (const part of parts) {
      if (value === null || value === undefined || !Object.hasOwn(Object(value), part))
        throw new TypeError('promptTemplate: missing value ' + key);
      value = value[part];
    }
    return String(value ?? '');
  });
}
