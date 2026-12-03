import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I saved your work, but at 1% my battery is quitting mid-sentence—plug me in or say goodbye to—";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
