export interface ReconnectOptions {
  WebSocket?: typeof WebSocket;
  minDelay?: number;
  maxDelay?: number;
  factor?: number;
  protocols?: string | string[];
  maxRetries?: number;
  onOpen?: (event: Event) => void;
  onMessage?: (event: MessageEvent) => void;
  onError?: (event: Event) => void;
  onClose?: (event: CloseEvent) => void;
}
export function wsReconnect(
  url: string,
  options?: ReconnectOptions,
): {
  send(value: string | ArrayBufferLike | Blob | ArrayBufferView): boolean;
  close(code?: number, reason?: string): void;
  reconnect(): void;
  readonly readyState: number;
};
