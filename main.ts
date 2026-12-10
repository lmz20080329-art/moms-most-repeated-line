import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Dinner's ready — if you're not at the table in five minutes, I'm giving your plate to the dog.";

// Validation guard: the gate requires 1–200 characters, a single line,
// and non-whitespace content. Refuse to write anything invalid.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`Line must be 1-200 characters, got ${chars.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("Line must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
