// moon-restaurant-review: one-sentence review of a restaurant on the Moon.
// Writes the entry text to /output/entry.txt. Node 22, stdlib only, no network.
//
// The sentence (228 characters, inside the 240-character gate) is built in
// three beats: praise (the Earthrise was the best course), complaints (soup
// floating off the spoon in 1/6 gravity; regolith served with every course),
// and the twist in the last three words — "not the food" (come for the view,
// not the food). It carries all five elements the brief asks for: verdict
// ("Four stars"), complaint, recommendation, atmosphere (the Earthrise), and
// bill ($380, paid in oxygen). Every clause is tied to the Moon — no cliché
// "out of this world"; the fresh turns are paying in oxygen and the waiter
// serving regolith with every course.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Four stars: the Earthrise was the best course, but my soup floated off the spoon in 1/6 gravity, my spacesuited waiter served regolith with every course, and the $380 bill - paid in oxygen - says come for the view, not the food.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
console.log(`(${ENTRY.length} characters)`);
