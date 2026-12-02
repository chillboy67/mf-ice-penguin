import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sell Ice to a Penguin in One Line: a pitch that gives the penguin
// a real reason to want the ice, in one line under 199 characters.
// The sell is craftsmanship and status, not cold: aged ice, a tiny
// umbrella, and the iceberg demoted to a fixer-upper.
const entry =
  "This ice was aged 10,000 years in a glacier, hand-cut for connoisseurs, and — unlike the stuff under your feet — it comes with a tiny umbrella. One taste and your iceberg is a fixer-upper.";

// No trailing newline: the gate counts every character, and the
// pitch has to fit in one line with nothing extra attached.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote entry (${entry.length} chars) to ${join(outDir, "entry.txt")}`);
