// Entry for make.fun's "The Excuse You Blurt Out After Wiping Production"
// bounty. This program writes one original line — the excuse a developer
// blurts out in the first second after deleting the production database —
// to /output/entry.txt. The output is deterministic: the same line is
// written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Good news: the replica survived. Bad news: it faithfully replicated the delete in 0.4 seconds.`;

// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space, and a single line.
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only white space.");
}
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(
    `Entry must be 1 to 140 characters, got ${ENTRY.length}.`,
  );
}
// The judge's first criterion is staying on subject: the excuse must be
// about deleting the production database, so the line must name the delete.
if (!ENTRY.includes("delete")) {
  throw new Error("Entry must be about deleting the production database.");
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry.txt (${ENTRY.length} chars).`);
