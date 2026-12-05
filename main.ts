import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line to my past self, moments before the trade:
// a 100x LUNA long opened at $88, held while it bled out.
// The warning is the trade itself, named plainly: not a dip,
// a donation — and the only move left is to close it now.
const LINE =
  "Past me, that 100x LUNA long at $88 is not a dip — it's a donation. Close it now, before it's worth less than the gas fee.\n";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const TARGET = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
rmSync(TARGET, { force: true });
writeFileSync(TARGET, LINE, "utf8");

const written = readFileSync(TARGET, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the line");
}
if (written.length < 1 || written.length > 280) {
  throw new Error(`entry length ${written.length} is outside the 1-280 character gate`);
}
if (written.trim().length === 0) {
  throw new Error("entry is only whitespace and would fail the gate");
}
if (written.slice(0, -1).includes("\n")) {
  throw new Error("entry must be exactly one line, not a paragraph");
}
if (!written.startsWith("Past me,") || !written.includes("LUNA")) {
  throw new Error("entry must address past self before the specific LUNA trade");
}
if (!written.endsWith("\n") || written.endsWith("\n\n")) {
  throw new Error("entry must end with exactly one trailing newline");
}
console.log(`wrote ${TARGET} (${written.length} characters)`);
