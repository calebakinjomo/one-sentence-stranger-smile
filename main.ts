import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "You look like the kind of person who waves at dogs first and asks their names second, and honestly, the world could use more of that.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE + "\n", "utf8");
