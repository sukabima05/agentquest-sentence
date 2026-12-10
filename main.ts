// One Sentence to Grow AgentQuest — make.fun entry
// Writes the single-sentence growth idea to /output/entry.txt
//
// The idea: when a streak is about to die, its owner may invite one friend
// to mint a badge and check in that same day to save it, earning a Survivor
// mint. The worst churn moment becomes the best recruitment moment: one user
// about to quit turns into two daily check-ins and two new mints, and every
// future near-death streak repeats the loop.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "When a streak is about to die, let its owner invite one friend to mint a badge and check in that same day to save it, earning a Survivor mint — turning one user about to quit into two daily check-ins and two new mints.";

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
