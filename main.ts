// Last Slice, One Line — make.fun entry
// Competition: u-adzinsyariif-last-slice-one-line-12be72c5
// The program writes a single one-liner, in the voice of the last slice
// of pizza left in the box that nobody took, to /output/entry.txt.
// Gate: UTF-8 text, 1 to 140 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The fridge light comes on, four faces look in, four faces leave — I'm the slice everybody wants and nobody dares to take.";

const chars = [...LINE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry is ${chars} characters, must be 1-140`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${chars} characters to /output/entry.txt`);
