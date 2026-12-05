// moon-restaurant-review: one-sentence review of a restaurant on the Moon.
// Writes the entry text to /output/entry.txt. Node 22, stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Four stars: the Earthrise was the best course, but my soup floated off the spoon in 1/6 gravity, my spacesuited waiter served regolith with every course, and the $380 bill - paid in oxygen - says come for the view, not the food.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
console.log(`(${ENTRY.length} characters)`);
