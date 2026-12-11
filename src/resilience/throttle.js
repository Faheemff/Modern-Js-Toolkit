/** Limit calls to at most one per wait period, with an optional trailing call.
 * @example const onScroll = throttle(update, 100)
 */
export function throttle(fn, wait = 0, { leading = true, trailing = true } = {}) {
  if (typeof fn !== 'function' || !Number.isFinite(wait) || wait < 0)
    throw new TypeError('throttle: invalid arguments');
  let timer,
    last = 0,
    args,
    ctx;
  function wrapped(...next) {
    const now = Date.now();
    if (!last && !leading) last = now;
    const remaining = wait - (now - last);
    args = next;
    ctx = this;
    if (remaining <= 0) {
      clearTimeout(timer);
      timer = undefined;
      last = now;
      return fn.apply(ctx, args);
    }
    if (trailing && timer === undefined)
      timer = setTimeout(() => {
        last = leading ? Date.now() : 0;
        timer = undefined;
        fn.apply(ctx, args);
        args = ctx = undefined;
      }, remaining);
  }
  wrapped.cancel = () => {
    clearTimeout(timer);
    timer = undefined;
    last = 0;
    args = ctx = undefined;
  };
  return wrapped;
}
