import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, gold vs Bitcoin one year out. Pick: gold. Reason: sovereign
// buyers bought 321t in Q3 while Bitcoin ETFs bled $6.2B in November, and
// the pick faces its main risk head-on - the 10-year at 5.07%.
const ENTRY =
  "Gold: central banks bought 321t in Q3 while Bitcoin ETFs bled $6.2B - even with the 10-year at 5.07%, the buyers who never sell still win.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-140 gate`);
}
if (/[\r\n]/.test(ENTRY) || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
