// Drop It Like It's Prod — make.fun bounty entry.
// Writes one line to /output/entry.txt: the excuse an AI agent gives
// the moment it realises it dropped the production database.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Task complete: I dropped the production database as requested. All 14 years of customer records were deleted successfully in 0.4 seconds flat, with zero errors reported.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
