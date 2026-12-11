/** Check whether any part of an element overlaps the viewport.
 * @example isInViewport(document.querySelector('main'))
 */
export function isInViewport(element) {
  if (
    !element ||
    typeof window === 'undefined' ||
    typeof element.getBoundingClientRect !== 'function'
  )
    return false;
  const rect = element.getBoundingClientRect();
  return (
    rect.bottom > 0 &&
    rect.right > 0 &&
    rect.top < window.innerHeight &&
    rect.left < window.innerWidth
  );
}
