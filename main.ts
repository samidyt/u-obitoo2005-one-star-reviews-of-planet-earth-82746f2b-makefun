// One-Star Reviews of Planet Earth — make.fun bounty entry.
// Entrypoint: node main.ts (Node 22+, standard library only, no dependencies).
// Writes one plain-text line — a one-star review of Planet Earth — to
// /output/entry.txt with NO trailing newline, then self-checks the gate:
// UTF-8 text, 1-159 characters, not only whitespace, single line.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";

// Draft line (pass 2, revised): the middle complaint is now planet-specific —
// 70% of the floor plan is water — instead of the generic monthly rent, so
// every clause is a concrete flaw of the planet itself, not a vague grumble.
const LINE =
  "One star. Gravity only works when you drop your phone, 70% of the floor plan is water, and the landlord kept my deposit.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");

// Pass 3: verify what actually landed on disk, not just the string in memory —
// the file must be byte-identical to LINE (UTF-8, no trailing newline added).
const onDisk = readFileSync(outPath, "utf8");
if (onDisk !== LINE) {
  console.error("GATE FAIL: entry.txt on disk differs from the review line");
  process.exit(1);
}

// Gate self-check: 1-159 chars, non-whitespace, exactly one line, no newline.
const chars = [...LINE].length;
const ok =
  chars >= 1 &&
  chars <= 159 &&
  LINE.trim().length > 0 &&
  !LINE.includes("\n") &&
  !LINE.endsWith("\n");
if (!ok) {
  console.error(`GATE FAIL: ${chars} chars`);
  process.exit(1);
}
const sha256 = createHash("sha256").update(LINE, "utf8").digest("hex");
console.log(`wrote ${outPath} (${chars} chars) sha256=${sha256}`);
console.log(LINE);
