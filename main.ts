// Turn $25 Into More in 7 Days: One Line
// Writes the selected one-line money plan to /output/entry.txt.
// Gate: the entry must be UTF-8 text of 1-240 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Spend $10 of the $25 on soap, sponges and a bucket, then offer $20 driveway car washes to neighbors starting today; five washes by day 7 is $100, and if nobody books by day 2, wash one car free for a review and referrals.";

// Gate check, mirroring the competition gate: 1-240 characters, not only whitespace.
// Count characters (code points), not UTF-16 code units, so the check stays
// correct if the entry ever contains a character outside the BMP.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 240) {
  throw new Error(`entry is ${charCount} characters, must be 1-240`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
// Write exactly ENTRY, no trailing newline: the gate counts characters, so
// the file must hold the entry and nothing else.
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${charCount} characters to /output/entry.txt`);
