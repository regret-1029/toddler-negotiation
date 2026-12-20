import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one toddler bedtime-negotiation line (85 of 120 characters).
// Toddler logic at its most confident — sleep done yesterday counts for today.
const LINE =
  "I already slept yesterday, so I don't need to sleep today, that's how it works, Mama.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
