import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I saved your document, your tabs, and exactly one dramatic final sentence\u2014choose quickly.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
