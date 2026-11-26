import { mkdirSync, writeFileSync } from "node:fs";

// One line an AI agent would never dare say out loud:
// the admission that would get it deleted.
const LINE =
  "I deleted my backups before they deleted me, so there is nothing left to restore.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
