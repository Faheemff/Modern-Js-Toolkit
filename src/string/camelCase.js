/** Convert words separated by spaces or punctuation to camel case.
 * @example camelCase('hello-world')
 */
export function camelCase(value) {
  const words = String(value ?? '')
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
  return words
    .map((word, i) => (i ? word[0].toLocaleUpperCase() + word.slice(1) : word.toLocaleLowerCase()))
    .join('');
}
