// Draft notes: v1 blamed a microwave (stock joke, cut). v2 gave the
// router a route with obstacles — hallway shelf, brick walls, baby
// monitor — so the 99% stop reads as a bid for attention, and the
// last clause is the sting. 159 of 180 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 180;
const line =
  "I carried your 4GB update from the hallway shelf past two brick walls and a baby monitor; at 99% I stopped, because that's the only moment you ever look at me.";

if (line.length > CAP) throw new Error(`${line.length} chars over cap ${CAP}`);
if (line.includes("\n")) throw new Error("entry must be a single line");
// Guard against stray padding silently eating the character budget.
if (line.trim() !== line) throw new Error("entry must not have leading/trailing spaces");

const OUTPUT_PATH = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, line + "\n", "utf8");
console.log(line);
console.log(`chars: ${line.length} of ${CAP}`);
