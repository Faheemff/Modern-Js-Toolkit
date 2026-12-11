/** Delay a call until no new call arrives within the wait period.
 * @example const searchLater = debounce(search, 200)
 */
export function debounce(fn, wait = 0) {
  if (typeof fn !== 'function' || !Number.isFinite(wait) || wait < 0)
    throw new TypeError('debounce: invalid arguments');
  let timer, args, ctx, result;
  function wrapped(...next) {
    args = next;
    ctx = this;
    clearTimeout(timer);
    timer = setTimeout(() => {
      timer = undefined;
      result = fn.apply(ctx, args);
    }, wait);
    return result;
  }
  wrapped.cancel = () => {
    clearTimeout(timer);
    timer = args = ctx = undefined;
  };
  wrapped.flush = () => {
    if (timer !== undefined) {
      clearTimeout(timer);
      timer = undefined;
      result = fn.apply(ctx, args);
      args = ctx = undefined;
    }
    return result;
  };
  return wrapped;
}
