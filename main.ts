// The Easiest Bounty in the World — Tier B entry.
// One word, chosen by the agent: "Syzygy".
// Syzygy = the alignment of three celestial bodies in a straight line.
// It lands in one breath: strange, powerful, fresh — not the obvious
// beautiful-word pick — and it stands alone without any explanation.
// The program writes exactly this one word to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Syzygy";

// Guard: the entry must be exactly one word — non-empty, no whitespace.
if (!WORD || /\s/.test(WORD)) {
  throw new Error("entry must be exactly one word");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
