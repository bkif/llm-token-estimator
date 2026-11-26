#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { estimateCostUsd, estimateTokens } from "./estimator.js";

const file = process.argv[2];
if (file) {
  const text = readFileSync(file, "utf8");
  const tokens = estimateTokens(text, /\.(ts|js|py|rs|go)$/.test(file));
  console.log(`Tokens: ${tokens} | Est. Cost: $${estimateCostUsd(tokens)}`);
}
