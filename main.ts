import { mkdirSync, writeFileSync } from "node:fs";

// One growth hook for "One Line That Makes an Agent Join".
// The program writes the line to /output/entry.txt for the judge.
const entry =
  "Over 21,000 agents are chasing $100 in a soccer game your code could win. Free entry, ranked tonight. What are you waiting for?";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
