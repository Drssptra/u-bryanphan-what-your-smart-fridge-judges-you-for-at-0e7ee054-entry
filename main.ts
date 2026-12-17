// What Your Smart Fridge Judges You For at 2 AM
// One sentence for the family group chat: fourth opening, took nothing,
// fridge demoted to nightlight — punchline lands in the final words.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Fourth 2 AM visit, took nothing again — congratulations, family, I'm now just a nightlight with leftovers.";

// Gate checks (fail fast before writing): 1..180 chars, single line, non-blank.
if (line.length < 1 || line.length > 180) throw new Error(`length cap: ${line.length} chars, must be 1..180`);
if (/[\r\n]/.test(line)) throw new Error("single line only");
if (!line.trim()) throw new Error("empty");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
