// Your Houseplant's One-Line Review of You
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Entry: one line, at most 199 characters — the review the houseplant
// would give its caretaker, in the plant's own voice: honest about the
// watering, the light and the neglect.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "He waters me like a password reset — only when something is wrong, in a panic, and three weeks too late. Two stars: great light, terrible follow-through.";

const MIN_CHARS = 1;
const MAX_CHARS = 199;

function gate(text: string): void {
  const chars = [...text];
  if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

gate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// Verify the write round-trips: the file on disk must be exactly ENTRY.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch");
}
