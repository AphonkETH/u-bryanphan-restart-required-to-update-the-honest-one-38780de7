// Honest restart-required one-liner entry.
// The joke works by treating the polite "Remind me later" button as
// pure decoration: the countdown is already final, so the unsaved tabs
// that were counting on a later that never arrives are simply out of it.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Restart required in 4 minutes: 'Remind me later' was decorative, " +
  "and your 40 unsaved tabs are out of later.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
