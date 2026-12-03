import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Everything is saved except this sentence, and I have just enough power to fin—";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
