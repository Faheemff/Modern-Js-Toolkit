/** Call a handler when a pointer event lands outside an element.
 * @example const off = onClickOutside(panel, close)
 */
export function onClickOutside(element, handler) {
  if (!element || typeof handler !== 'function' || typeof document === 'undefined') return () => {};
  function onPointer(event) {
    if (!element.contains(event.target)) handler(event);
  }
  document.addEventListener('pointerdown', onPointer);
  return () => document.removeEventListener('pointerdown', onPointer);
}
