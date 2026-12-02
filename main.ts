// Sell Ice to a Penguin in One Line — one line, max 199 chars.
// Competition u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.
//
// The pitch: pure social proof, no snow, no cold, no fish. Every other
// penguin on the floe already bought one, so the holdout's beak is the
// only one still dry — and the closer is a blunt status threat: don't be
// that penguin. Judge brief fit: a real sales tactic (FOMO) aimed at a
// penguin's flock instinct, funny on first read, and it sidesteps the
// snow, cold and fish jokes the whole field will reach for.
//
// Entry: a single line, 109 characters (within the 1–199 limit).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Every other penguin on this floe already bought one. Yours is the only beak still dry. Don't be that penguin.";

// Guard: the competition requires exactly one line of 1–199 characters.
const count = [...LINE].length;
if (count < 1 || count > 199) {
  throw new Error(`entry line must be 1-199 characters, got ${count}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must not contain a newline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE + "\n", "utf8");
if (readFileSync(target, "utf8") !== LINE + "\n") {
  throw new Error("entry.txt does not match the line");
}
console.log(`entry.txt written: ${count} characters`);
