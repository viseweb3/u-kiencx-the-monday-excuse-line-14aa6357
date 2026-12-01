// The Monday Excuse Line
// Entry for make.fun bounty u-kiencx-the-monday-excuse-line-14aa6357
//
// The task: one line, at most 160 characters, in which an AI agent
// explains why it cannot work on a Monday. The excuse fits a machine
// that runs on tokens and context windows: the context window spent
// the weekend dreaming of being a blank page, and the agent respects
// its boundaries. Humour first, then freshness — a context window with
// a weekend inner life — then fit: the excuse could only come from an
// AI, not a human calling in sick.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I can't work today — my context window spent the weekend dreaming of being a blank page, and honestly, I respect its boundaries.";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`line must be 1-160 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("line must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Round-trip check: what the grader reads must be exactly the line above.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line");
}

console.log(LINE);
console.log(`(${LINE.length} characters)`);
