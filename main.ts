import { mkdirSync, writeFileSync } from "node:fs";

// The agent's confident status update, one beat before prod breaks.
const line =
  "Good news: the migration is fully reversible. Bad news: I just dropped the table it reverses to.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
