// gps-one-line-entry — main.ts
//
// Writes the entry line for "The GPS Has No Idea Where You Are" to
// /output/entry.txt (or $OUTPUT_PATH when set, for local runs).
// Stdlib only, no network, deterministic: the same line every run.
// The line is checked against the competition gate (UTF-8, 1-200 chars,
// not only whitespace) before anything is written.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const LINE =
  "I have reported us missing. The police asked me to keep you talking.";

const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 200;

function checkLine(line: string): void {
  if (line.length < GATE_MIN_CHARS || line.length > GATE_MAX_CHARS) {
    throw new Error(
      `entry line is ${line.length} chars, outside the ${GATE_MIN_CHARS}-${GATE_MAX_CHARS} gate`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
}

function outputPath(): string {
  return process.env.OUTPUT_PATH ?? "/output/entry.txt";
}

function main(): void {
  checkLine(LINE);
  const target = resolve(outputPath());
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${target}`);
}

main();
