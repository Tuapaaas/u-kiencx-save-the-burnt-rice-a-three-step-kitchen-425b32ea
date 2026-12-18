// Save the Burnt Rice: A Three-Step Kitchen Rescue
// Writes the three-step rescue to /output/entry.txt (1-280 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "1. Turn off the heat and keep the lid on for two minutes so it stops scorching. " +
  "2. Spoon only the top, fluffy rice into a bowl; do not scrape or stir the dark bottom. " +
  "3. Cover the bowl with a clean damp towel for five minutes to lift the burnt smell, then fluff gently.";

// Guard the gate: the entry must stay within 1-280 characters.
if (entry.length < 1 || entry.length > 280) {
  throw new Error(`Entry is ${entry.length} characters; expected 1-280.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
