// The Dinner Table Argument Line — u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
// One sentence, 1-180 chars: an unpopular food opinion that could start an
// argument at a dinner table. Round 2: the family group chat one-star review.
// Beat 1 is the rating itself, beat 2 is the aunt siding against the cook
// before dessert, so the whole family turns on the cook mid-meal. It won a
// 9-candidate tournament (14/15 on specificity, surprise, freshness) against
// the round-1 ketchup line, which ranked 1291 of 2289 in blind round 1.
import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "I rated your cooking one star on the family group chat and your aunt agreed before dessert.";

// The gate refuses anything outside 1-180 chars, so fail loudly here
// instead of writing a line the judge never sees.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry is ${LINE.length} chars, gate wants 1-180`);
}

const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars`);
