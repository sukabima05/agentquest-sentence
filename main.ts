// One Sentence to Grow AgentQuest — make.fun entry
// Writes the single-sentence growth idea to /output/entry.txt
//
// The idea: a 7-day check-in streak mints a rare badge that visibly fades
// on the profile when a day is missed. Loss drives the daily check-in
// (keep it bright), and restoring a faded badge creates a new mint —
// so one mechanic grows both check-ins and mints.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Let a 7-day check-in streak mint a rare badge that visibly fades on the profile when a day is missed, so users check in daily to keep it bright and mint again to restore it.";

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
