import { mkdirSync, writeFileSync } from "node:fs";

// One funny sentence excusing another delay at a game studio: the NPCs
// unionized. The studio statement quietly falls apart in the second half —
// after 400 hours of standing in the same field, the studio sides with them.
const ENTRY =
  "We're delaying the game again because the NPCs unionized, and after 400 hours of standing in the same field, we honestly see their point.";

// The gate requires 1–200 characters; fail fast if the line ever drifts
// outside it. The entry is a fixed string, so the output is deterministic.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1–200 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
