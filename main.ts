import { mkdirSync, writeFileSync } from "node:fs";

// One-line Yelp review, from the dog, of the human it lives with.
// The joke lands early (he apologises to the robot, not the dog),
// then the household pins: Kevin the Roomba, the warm sock by the tub,
// and the cushion secret Kevin is keeping.
const review =
  "★★★★☆ He apologizes to Kevin the Roomba but not to me, dinner is 11 minutes late, yet I stay: every night he drops one warm sock by the tub to steal, and Kevin has not told him who ate the cushion.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review + "\n", "utf8");
console.log(review);
