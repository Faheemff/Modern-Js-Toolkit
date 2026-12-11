export interface SSEEvent {
  data: string;
  event: string;
  id?: string;
  retry?: number;
}
export function streamSSE(
  input: Response | ReadableStream<Uint8Array>,
  options?: { signal?: AbortSignal },
): AsyncGenerator<SSEEvent>;
