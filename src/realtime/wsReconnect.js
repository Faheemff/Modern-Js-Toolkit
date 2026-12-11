/** Maintain a reconnecting WebSocket connection with capped backoff.
 * @example const socket = wsReconnect(url, { onMessage: handleMessage })
 */
export function wsReconnect(
  url,
  {
    WebSocket: Socket = globalThis.WebSocket,
    minDelay = 250,
    maxDelay = 10000,
    factor = 2,
    protocols,
    maxRetries = Infinity,
    onOpen,
    onMessage,
    onError,
    onClose,
  } = {},
) {
  if (typeof url !== 'string' || typeof Socket !== 'function')
    throw new TypeError('wsReconnect: a URL and WebSocket constructor are required');
  if (
    !Number.isFinite(minDelay) ||
    minDelay < 0 ||
    !Number.isFinite(maxDelay) ||
    maxDelay < minDelay ||
    !Number.isFinite(factor) ||
    factor < 1 ||
    (maxRetries !== Infinity && (!Number.isInteger(maxRetries) || maxRetries < 0))
  )
    throw new TypeError('wsReconnect: invalid reconnect options');
  let socket;
  let timer;
  let attempts = 0;
  let closed = false;
  function connect() {
    if (closed) return;
    socket = new Socket(url, protocols);
    socket.onopen = (event) => {
      attempts = 0;
      onOpen?.(event);
    };
    socket.onmessage = (event) => onMessage?.(event);
    socket.onerror = (event) => onError?.(event);
    socket.onclose = (event) => {
      onClose?.(event);
      if (closed || attempts >= maxRetries) return;
      const wait = Math.min(maxDelay, minDelay * factor ** attempts++);
      timer = setTimeout(connect, wait);
    };
  }
  connect();
  return {
    send(value) {
      if (socket?.readyState !== 1) return false;
      socket.send(value);
      return true;
    },
    close(code, reason) {
      closed = true;
      clearTimeout(timer);
      socket?.close(code, reason);
    },
    reconnect() {
      clearTimeout(timer);
      connect();
    },
    get readyState() {
      return socket?.readyState ?? 3;
    },
  };
}
