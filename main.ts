import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: is all water the same, and why? Chosen of six candidates by
// pairwise judgment against the kit judge brief (on-subject + reason, then
// wit, sharpness, clarity, originality): the dose twist wins. A glass keeps
// you alive, an ocean drowns you; the H2O is the same, only the measure
// differs. Front-loaded contrast, twist ending. It avoids the field's
// saturated tropes (salty tears, PDAM bills, paid gallon water, thirsty
// seawater, tap vs mineral).
const LINE =
  "Tidak: segelas air menghidupkanmu, selaut air menenggelamkanmu, H2O-nya sama, takarannya yang tidak.";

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
