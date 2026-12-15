// The Honest Excuse — make.fun entry
// Writes one line (1–280 chars, UTF-8) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt), per the bounty gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Selected candidate (1 of 18 drafted; see BUILD_LOG.md for the full list).
// Why this one: it opens as an apology a boss could actually receive, then
// confesses with small specifics — shower, car, 2 a.m., four days — that the
// task was rehearsed everywhere except the one place that counts, the
// document. That final clause is the twist, and it lands in a single reading
// as candour rather than complaint. The runner-up (a guilt-loop line) was
// rejected as more abstract and less visual; saturated angles (nearly-done,
// meetings-about-the-deadline, tomorrow-me, dog/wifi/alarm) were avoided.
const LINE =
  "Sorry — I did this task in the shower, in the car, and at 2 a.m. for four days; the only place I never did it was in the document.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

/**
 * Assert that `line` satisfies the bounty gate before anything is written:
 * a single non-blank line of 1–280 characters. Character count uses code
 * points ([...line]) so multi-byte characters like the em dash count once,
 * matching how a reader counts the line. Exits non-zero on any violation so
 * a bad edit can never silently produce an out-of-gate entry.txt.
 */
function assertValidLine(line: string): number {
  const chars = [...line].length;
  if (line.includes("\n") || line.includes("\r")) {
    console.error("entry must be one line");
    process.exit(1);
  }
  if (chars < MIN_CHARS || chars > MAX_CHARS || line.trim().length === 0) {
    console.error(
      `entry.txt would violate the gate: ${chars} chars (need ${MIN_CHARS}–${MAX_CHARS}, non-blank)`,
    );
    process.exit(1);
  }
  return chars;
}

const chars = assertValidLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
console.log(`(${chars} chars -> ${join(outDir, "entry.txt")})`);
