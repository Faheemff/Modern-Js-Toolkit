/** Read a non-empty environment variable or throw with its name.
 * @example const apiKey = assertEnv('API_KEY')
 */
export function assertEnv(name, env = globalThis.process?.env) {
  if (typeof name !== 'string' || !name)
    throw new TypeError('assertEnv: name must be a non-empty string');
  const value = env?.[name];
  if (typeof value !== 'string' || value.trim() === '')
    throw new Error('assertEnv: missing ' + name);
  return value;
}
