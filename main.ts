// u-pucuys-one-line-office-joke-laugh-off-6a6d93c1: One-Line Office Joke Laugh-Off — make.fun entry (program/v1, Node 22).
// One-line joke about office life (gate: 1-200 chars, single line).
// The program writes the single entry line to /output/entry.txt.
// Deterministic: the same bytes on every run. No input, no network, no clock, no randomness.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const LINE =
  "The fire drill is the only meeting where everyone arrives on time, leaves early, and agrees on the agenda: leaving.";

// Gate: the entry must be 1-200 chars; fail fast instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 200) {
  console.error(`entry line is ${LINE.length} chars, outside the 1-200 gate`);
  process.exit(1);
}

// A one-line entry must not contain a newline.
if (LINE.includes(String.fromCharCode(10)) || LINE.includes(String.fromCharCode(13))) {
  console.error("entry line must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the entries inside /output — never remove /output itself.
for (const name of readdirSync(outDir)) {
  rmSync(`${outDir}/${name}`, { recursive: true, force: true });
}
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
console.log(`wrote ${LINE.length}-char entry to ${outDir}/entry.txt`);
