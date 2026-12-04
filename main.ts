// The One Percent Excuse — make.fun entry.
// Writes exactly one line: the excuse a laptop gives as it dies at 1% battery.
// Two-beat: denial ("I didn't die at 1%") + reveal (the other 99% went to a
// 4K video of a sleeping cat). The number 99% is the mechanism: the 1% is
// only what's left after the user burned the rest on trivia. The payoff is
// the last word, "cat" — one concrete noun that redefines the setup: the
// battery didn't die, it was spent on the lowest-energy content at the
// highest-energy format (4K vs sleeping). Laptop voice throughout ("I"),
// no cable/save/update gag, no parsing pause: one image, one sentence.
// Revised from draft 1 ("rendering ... a cat asleep on my keyboard"): that
// version forced a double image (cat in the video AND on the keyboard) and
// "rendering" made it work instead of leisure; "playing ... a sleeping cat"
// is one image, and watching is the frivolous choice that makes the excuse.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I didn't die at 1%. I spent the other 99% playing your 4K video of a sleeping cat.";

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside 1-200 chars`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be exactly one line");
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
