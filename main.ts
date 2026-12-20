// One Line From a Houseplant That Has Given Up — one line spoken by a
// houseplant that has quietly given up. Writes the entry to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, for
// local checks). Deterministic: no network, no randomness, no clock.
// Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Four snoozed Sunday watering reminders in, I've stopped leaning toward the window — the brown leaves are seasonal now, and I'm not correcting you.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: one line, 1-160 characters; the trailing newline counts too.
  if (chars < 1 || chars + 1 > 160) throw new Error(`gate: ${chars} chars, need 1-159`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (text.includes("\n") || text.includes("\r")) throw new Error("gate: must be one line");

  // The concrete beats the line is built on: a countable neglect
  // (four snoozed Sunday watering reminders), the surrender (stopped
  // leaning toward the window), the owner's cover story adopted
  // without a fight (brown leaves are seasonal now), and the quiet
  // resignation that ends it (not correcting you).
  const required = [
    "Four snoozed Sunday watering reminders",
    "stopped leaning toward the window",
    "the brown leaves are seasonal now",
    "I'm not correcting you.",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
