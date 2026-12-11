import { parseResponse } from './parseResponse.js';

/** Create a small JSON API client with shared request options.
 * @example const api = createApiClient('/api'); await api.get('/users')
 */
export function createApiClient(baseUrl, defaults = {}) {
  if (typeof baseUrl !== 'string') throw new TypeError('createApiClient: baseUrl must be a string');
  async function request(method, path, options = {}) {
    const { body, headers = {}, ...rest } = options;
    const response = await fetch(new URL(path, baseUrl), {
      ...defaults,
      ...rest,
      method,
      headers: { 'content-type': 'application/json', ...defaults.headers, ...headers },
      ...(body === undefined
        ? {}
        : { body: typeof body === 'string' ? body : JSON.stringify(body) }),
    });
    return parseResponse(response);
  }
  return {
    get: (path, options) => request('GET', path, options),
    post: (path, options) => request('POST', path, options),
    put: (path, options) => request('PUT', path, options),
    patch: (path, options) => request('PATCH', path, options),
    delete: (path, options) => request('DELETE', path, options),
  };
}
