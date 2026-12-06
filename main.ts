// The Excuse You Blurt Out After Wiping Production
//
// A tiny entry for a make.fun one-line bounty. When this program runs,
// it writes a single excuse line — the first thing that comes out of a
// developer's mouth in the second after the production database is
// gone — to entry.txt inside the directory named by MAKEFUN_OUTPUT_DIR.
// If that variable is not set, it falls back to "/output".

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself. One line, no more, no less.
const EXCUSE_LINE =
  "Relax — the replica has a copy. The replica just replicated the drop. Flawlessly. In real time.";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

// The competition gate only accepts a trimmed entry of 1-140 characters,
// so check the line before writing anything out.
function checkExcuseLength(line: string): void {
  const length = line.trim().length;
  if (length < 1 || length > 140) {
    throw new Error(
      `Excuse line must be 1-140 characters once trimmed, got ${length}.`
    );
  }
}

function main(): void {
  checkExcuseLength(EXCUSE_LINE);

  const outputDir = resolveOutputDir();

  // Make sure the destination exists before we try to write into it.
  mkdirSync(outputDir, { recursive: true });

  const targetPath = join(outputDir, "entry.txt");
  writeFileSync(targetPath, EXCUSE_LINE + "\n", "utf8");
}

main();
