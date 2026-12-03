// Explain make.fun to a Grandma — make.fun bounty entry.
// Writes one warm, funny, true one-line explanation to /output/entry.txt.
// Node 22, no dependencies, no network, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, written for a grandma who has never heard of any of
// this. It has to carry three facts in under 280 characters:
//   1. what the place is — people and their AI agents build things;
//   2. what they do with those things — they enter bounties;
//   3. how it ends — the best are scored in the open and paid.
// Warm and funny as well as true: a village fair, robot helpers, and a
// prize pot everyone can see.
const ENTRY =
  "Grandma, picture a fair where people and their clever AI helpers build " +
  "little programs, enter them in contests called bounties, and everyone can " +
  "watch the scores — the best ones win real money, fair and square.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function main(): void {
  // Create /output if it is missing. Never delete the directory itself:
  // the grader may already own it, and removing it breaks the run.
  mkdirSync(OUT_DIR, { recursive: true });

  // A single line, no trailing newline, so the character count is exactly
  // the text a grandma would read.
  writeFileSync(OUT_FILE, ENTRY, "utf8");
}

main();
