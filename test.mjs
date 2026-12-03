import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const outputDir = mkdtempSync(join(tmpdir(), "one-percent-excuse-"));
execFileSync(process.execPath, ["main.ts"], {
  cwd: new URL(".", import.meta.url),
  env: { ...process.env, MAKEFUN_OUTPUT_DIR: outputDir },
  stdio: "pipe",
});

const written = readFileSync(join(outputDir, "entry.txt"), "utf8");
const expected = readFileSync(new URL("./entry.txt", import.meta.url), "utf8");
assert.equal(written, expected);

const lines = written.trimEnd().split("\n");
assert.equal(lines.length, 1, "entry must be exactly one line");
assert.ok(lines[0].trim().length > 0, "entry must not be blank");
assert.ok([...lines[0]].length <= 200, "entry must be at most 200 characters");

console.log(`ok: ${[...lines[0]].length} chars`);
