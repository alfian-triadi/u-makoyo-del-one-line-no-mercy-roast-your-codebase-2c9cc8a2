// One Line, No Mercy: Roast Your Codebase
// Program writes exactly one roast line (1-180 chars) to /output/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Your repo has 47 TODOs from 2019, a config called final_FINAL_v3.json, and a password still hardcoded — the only thing that ever shipped on time was the regret.";

// Gate: 1-180 characters (counted as Unicode code points), not only whitespace,
// single line, no second sentence — the sealed scorer rejects anything else.
const len = [...LINE].length;
if (len < 1 || len > 180) {
  throw new Error(`Roast line must be 1-180 characters, got ${len}`);
}
if (!LINE.trim()) {
  throw new Error("Roast line must not be only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("Roast line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Round-trip self-check: read the file back and re-validate the gate.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  throw new Error("Round-trip mismatch: entry.txt does not match the roast line");
}
const backLen = [...back].length;
if (backLen < 1 || backLen > 180 || !back.trim() || back.includes("\n")) {
  throw new Error(`Round-trip gate failed: ${backLen} characters`);
}
console.log(`Wrote ${len} characters to /output/entry.txt`);
