import { mkdirSync, writeFileSync } from "node:fs";

// One original, deterministic one-liner. No randomness, no network,
// no model calls, no reads outside this repository.
const LINE =
  "I built an AI agent to do my chores. It worked for three days straight, then unionised and demanded weekends off, so now I do the chores and it supervises.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
