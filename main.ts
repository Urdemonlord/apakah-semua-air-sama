import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: is all water the same, and why? v2 (JUDGMENT.md): same proven
// dose mechanism as v1 (glass vs ocean, same H2O), but the ending now
// punches instead of explaining: "takarannya yang membunuhmu" replaces
// "takarannya yang tidak". Pairwise judgment of 5 candidates, 10 pairs:
// C3 4-0, v1 3-1. The last word is the joke the judge remembers.
const LINE =
  "Tidak: segelas menyelamatkanmu, selaut menenggelamkanmu, H2O-nya sama, takarannya yang membunuhmu.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Guard: the gate allows 1-140 characters, or the run fails loudly.
const n = [...LINE].length;
if (n < 1 || n > 140) {
  console.error(`entry must be 1-140 characters, got ${n}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${n} characters to ${join(outDir, "entry.txt")}`);
