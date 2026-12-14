// Friday Force-Push Excuses — make.fun one-liner entry
// Writes the entry line to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I force-pushed main on Friday because I hallucinated approval from a senior engineer named Definitely Real, Staff Engineer.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
