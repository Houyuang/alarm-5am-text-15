import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Rise and shine! I moved your 7 a.m. run to 5 a.m., told Dana you're thrilled, and your blanket just changed the locks.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
process.stdout.write(line);
