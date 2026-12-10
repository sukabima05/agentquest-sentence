// One Sentence to Grow AgentQuest — make.fun entry
// Writes the single-sentence growth idea to /output/entry.txt
//
// The idea: the streak badge evolves through three stages — spark (7 days),
// flame (30 days), supernova (100 days) — and fades one stage for every
// missed day. Protecting a hard-won stage drives the daily check-in, and
// each evolution is a new mint, so one mechanic grows both check-ins and
// mints across a 100-day horizon.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Make the streak badge evolve from spark to flame to supernova at 7, 30, and 100 check-in days, fading one stage for every missed day, so users check in daily to protect their stage and mint each new evolution.";

// Gate guard: entry.txt must be 1-240 UTF-8 characters, one sentence.
const chars = [...SENTENCE].length;
if (chars < 1 || chars > 240) {
  throw new Error(`entry sentence must be 1-240 characters, got ${chars}`);
}
if (!SENTENCE.trim()) {
  throw new Error("entry sentence must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
