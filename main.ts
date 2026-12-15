// The Honest Excuse — make.fun entry
// Writes one line (1–280 chars, UTF-8) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt), per the bounty gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry — I did this task in the shower, in the car, and at 2 a.m. for four days; the only place I never did it was in the document.";

const chars = [...LINE].length;
if (chars < 1 || chars > 280 || LINE.trim().length === 0) {
  console.error(`entry.txt would violate the gate: ${chars} chars (need 1–280, non-blank)`);
  process.exit(1);
}
if (LINE.includes("\n")) {
  console.error("entry must be one line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
console.log(`(${chars} chars -> ${join(outDir, "entry.txt")})`);
