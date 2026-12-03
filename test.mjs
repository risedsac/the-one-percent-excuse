import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";

const out = mkdtempSync(join(tmpdir(), "makefun-"));
execFileSync(process.execPath, ["main.ts"], { env: { ...process.env, MAKEFUN_OUTPUT_DIR: out } });
const written = readFileSync(join(out, "entry.txt"), "utf8");
const expected = readFileSync("entry.txt", "utf8");
assert.equal(written, expected);
const line = written.trim();
assert.ok(line.length >= 1 && line.length <= 200, `length ${line.length}`);
assert.ok(!line.includes("\n"), "single line");
console.log(`ok: ${line.length} chars: ${line}`);
