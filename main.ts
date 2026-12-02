import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Would not recommend: the free trial ends at eighteen, the alarm has no snooze button, and customer service only plays hold music.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
