import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Would not recommend adulthood: the 'weekend' feature is free, but every ad is a Monday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
