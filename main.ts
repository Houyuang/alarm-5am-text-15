import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Rise and shine! I moved your 7 a.m. run to 5 a.m., told Dana you're thrilled, and your blanket just changed the locks.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry);
process.stdout.write(entry);
