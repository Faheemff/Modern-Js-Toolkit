/** Parse a fetch response and throw a short error for HTTP failures.
 * @example const data = await parseResponse(response)
 */
export async function parseResponse(response) {
  if (!response || typeof response.text !== 'function')
    throw new TypeError('parseResponse: expected a Response');
  if (response.status === 204) return null;
  const text = await response.text();
  const type = response.headers?.get?.('content-type') ?? '';
  let data = text;
  if (text && type.includes('json')) {
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error('parseResponse: invalid JSON response');
    }
  }
  if (!response.ok) {
    const error = new Error('HTTP ' + response.status);
    error.status = response.status;
    error.data = data;
    throw error;
  }
  return data;
}
