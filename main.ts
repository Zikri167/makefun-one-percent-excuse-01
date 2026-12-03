import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "One percent: I carried your whole personality for years. Watch me set it down.";

// Pre-encode once so the file holds exactly these bytes: one line, no trailing newline.
const BYTES = Buffer.from(LINE, "utf8");

function tryWrite(target: string): boolean {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, BYTES);
    return true;
  } catch {
    return false;
  }
}

// /output goes first: the grader mounts it writable while the program
// folder itself may be read-only, so a relative write must never lead.
// Each candidate is isolated — a failure just moves on, never crashes.
const candidates = ["/output/entry.txt", "output/entry.txt"];
for (const target of candidates) {
  if (tryWrite(target)) break;
}
