// Selling ice to a penguin, one beak at a time.
//
// The pitch leans on the oldest trick in sales: everyone else
// already bought one. Every other penguin on the floe is in, the
// prospect's beak is the only dry one left, and nobody wants to be
// that penguin. It is peer pressure, but make it Antarctic.
//
// Nothing here is fancy. The program keeps a single sentence,
// proves it fits the length window the competition allows, and
// drops it into entry.txt with the trailing newline the format
// expects. Anything out of bounds stops the run with an error.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "Every other penguin on this floe already bought one. Yours is the only beak still dry. Don't be that penguin.";

function guardSentence(text: string, floor: number, ceiling: number): void {
  const size = text.length;
  if (size < floor || size > ceiling) {
    throw new Error(
      `penguin pitch is ${size} characters; the window is ${floor} to ${ceiling}`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("penguin pitch must be a single line");
  }
}

try {
  guardSentence(PITCH, 1, 199);
  const outFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outFolder, { recursive: true });
  writeFileSync(join(outFolder, "entry.txt"), PITCH + "\n", "utf8");
  console.log(`penguin pitch written (${PITCH.length} chars)`);
} catch (err) {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
}
