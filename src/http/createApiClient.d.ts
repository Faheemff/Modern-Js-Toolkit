export interface ApiOptions extends Omit<RequestInit, 'body' | 'method'> {
  body?: unknown;
}
export function createApiClient(
  baseUrl: string,
  defaults?: RequestInit,
): {
  get(path: string, options?: ApiOptions): Promise<unknown>;
  post(path: string, options?: ApiOptions): Promise<unknown>;
  put(path: string, options?: ApiOptions): Promise<unknown>;
  patch(path: string, options?: ApiOptions): Promise<unknown>;
  delete(path: string, options?: ApiOptions): Promise<unknown>;
};
