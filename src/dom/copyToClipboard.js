/** Copy text using the clipboard API or a temporary text field.
 * @example await copyToClipboard('Copied')
 */
export async function copyToClipboard(text) {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText)
    return navigator.clipboard.writeText(String(text));
  if (typeof document === 'undefined' || !document.body)
    throw new Error('copyToClipboard: clipboard is not available');
  const input = document.createElement('textarea');
  input.value = String(text);
  input.setAttribute('readonly', '');
  input.style.position = 'fixed';
  input.style.opacity = '0';
  document.body.append(input);
  input.select();
  try {
    if (!document.execCommand('copy')) throw new Error('copyToClipboard: copy failed');
  } finally {
    input.remove();
  }
}
