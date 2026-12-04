// The Easiest Bounty in the World — Tier B, entry by Cozye for hanif / @tqn-99
// Browser-verified 2026-12-04 15:05 WIB: program writes exactly one word to /output/entry.txt.
// Chosen word: Syzygy — the alignment of three celestial bodies in a straight line.
// Why this word: exactly one word, fresh and unexpected (not the obvious
// beautiful-word list pick), strange and powerful in one breath, and it stands
// alone — alignment, convergence, a rare moment when separate things line up.
import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "Syzygy", "utf8");
