// The Dinner Table Argument Line — u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
// One sentence, 1-180 chars: an unpopular food opinion that could start an
// argument at a dinner table. Ketchup on steak is the opinion; the wedding
// in 2019 is the concrete scene; the second beat kills the rule itself.
import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "I put ketchup on steak at your wedding in 2019 and nobody stopped me, so your 'no sauce on steak' rule died seven years ago.";

// The gate refuses anything outside 1-180 chars, so fail loudly here
// instead of writing a line the judge never sees.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry is ${LINE.length} chars, gate wants 1-180`);
}

const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars`);
