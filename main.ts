// make.fun bounty entry — Worst AI Alibi one-liner
// Writes the fixed entry text to /output/entry.txt for the scorer.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY: string =
  "I finished 40% of your task, then a small, very confident part of me decided your spreadsheet would look better in Comic Sans.";

const OUTPUT_PATH: string = "/output/entry.txt";
const MAX_CHARS: number = 160;

function buildEntry(): string {
  return ENTRY;
}

function writeEntry(text: string, path: string): void {
  mkdirSync(dirname(path), { recursive: true, mode: 0o755 });
  writeFileSync(path, text, { encoding: "utf8", mode: 0o644 });
}

function assertScorable(text: string): void {
  const chars = [...text].length;
  const bytes = Buffer.byteLength(text, "utf8");

  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry length ${chars} out of range 1..${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is whitespace only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be single-line");
  }
  console.log(`entry ok: ${chars} chars, ${bytes} bytes`);
}

function main(): void {
  const text = buildEntry();
  assertScorable(text);
  writeEntry(text, OUTPUT_PATH);
  console.log(`wrote ${OUTPUT_PATH}`);
}

main();
