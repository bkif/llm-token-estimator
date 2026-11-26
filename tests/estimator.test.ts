import { describe, expect, it } from "vitest";
import { estimateCostUsd, estimateTokens } from "../src/estimator.js";

describe("llm-token-estimator", () => {
  it("estimates tokens and cost", () => {
    const t = estimateTokens("hello world ".repeat(10), false);
    expect(t).toBeGreaterThan(20);
    expect(estimateCostUsd(1_000_000, 3.0)).toBe(3.0);
  });
});
