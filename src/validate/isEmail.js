/** Check for a basic email address shape.
 * @example isEmail('person@example.com')
 */
export function isEmail(value) {
  return (
    typeof value === 'string' && value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  );
}
