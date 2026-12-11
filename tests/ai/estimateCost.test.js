import { describe, it, expect } from 'vitest';
import { estimateCost } from '../../src/ai/estimateCost.js';
describe('estimateCost', () => {
  it('uses caller-supplied per-million rates', () =>
    expect(
      estimateCost(
        { inputTokens: 1000, outputTokens: 500 },
        { inputPerMillion: 2, outputPerMillion: 4 },
      ),
    ).toBe(0.004));
  it('defaults output usage to zero', () =>
    expect(estimateCost({ inputTokens: 1000 }, { inputPerMillion: 2 })).toBe(0.002));
  it('rejects negative usage', () =>
    expect(() => estimateCost({ inputTokens: -1 }, { inputPerMillion: 1 })).toThrow(TypeError));
});
