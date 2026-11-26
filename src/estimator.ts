export function estimateTokens(text: string, isCode = false): number {
  const charsPerToken = isCode ? 3.2 : 4.0;
  return Math.max(1, Math.ceil(text.length / charsPerToken));
}

export function estimateCostUsd(tokens: number, perMillionUsd = 3.0): number {
  return Number(((tokens / 1_000_000) * perMillionUsd).toFixed(6));
}
