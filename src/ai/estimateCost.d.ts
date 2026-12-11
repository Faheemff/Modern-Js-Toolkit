export function estimateCost(
  usage: { inputTokens: number; outputTokens?: number },
  rates: { inputPerMillion: number; outputPerMillion?: number },
): number;
