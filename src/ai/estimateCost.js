/** Estimate model cost from caller-supplied per-million-token rates.
 * @example estimateCost({ inputTokens: 100, outputTokens: 50 }, rates)
 */
export function estimateCost(
  { inputTokens, outputTokens = 0 },
  { inputPerMillion, outputPerMillion = 0 },
) {
  if (
    ![inputTokens, outputTokens, inputPerMillion, outputPerMillion].every(Number.isFinite) ||
    inputTokens < 0 ||
    outputTokens < 0 ||
    inputPerMillion < 0 ||
    outputPerMillion < 0
  )
    throw new TypeError('estimateCost: expected non-negative finite values');
  return (
    (inputTokens * inputPerMillion) / 1_000_000 + (outputTokens * outputPerMillion) / 1_000_000
  );
}
