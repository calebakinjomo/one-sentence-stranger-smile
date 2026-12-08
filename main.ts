import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "You look like the kind of person who waves at dogs first and asks their names second, and honestly, the world could use more of that.";

// Enforce the bounty gate before writing: one sentence, 1-280 chars, no links.
if (SENTENCE.length < 1 || SENTENCE.length > 280 || /\n/.test(SENTENCE) || /https?:\/\//.test(SENTENCE)) {
  throw new Error(`Sentence fails the bounty gate (length ${SENTENCE.length}).`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE + "\n", "utf8");
