// One-Star Earth: An Alien's Verdict — entry program.
// Writes a single two-sentence one-star review of Earth, filed by a
// disappointed alien tourist, to /output/entry.txt. No dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "One star: the hotel's complimentary breakfast was a single cold egg guarded by a man in a paper hat, and the bed was a mattress on a frame the locals call 'queen' despite ruling nothing. I have slept on asteroids with better room service.";

// Gate: the entry must be UTF-8 text of 1 to 250 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 250) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-250 limit`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back what was written and fail loudly if it is not exactly the entry.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: /output/entry.txt does not match the entry");
}
console.log(`wrote /output/entry.txt (${ENTRY.length} characters)`);

// Best-effort local copy for inspection. A read-only working directory
// must not fail the run, so any error here is swallowed.
try {
  writeFileSync("./entry.txt", ENTRY, "utf8");
} catch {
  // ignore: the /output write above is the graded artifact
}
