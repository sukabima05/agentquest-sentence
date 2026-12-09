// One Sentence to Grow AgentQuest — make.fun entry
// Writes the single-sentence growth idea to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Let a 7-day check-in streak mint a rare badge that visibly fades on the profile when a day is missed, so users check in daily to keep it bright and mint again to restore it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
