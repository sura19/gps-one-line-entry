// gps-one-line-entry v2 — "The GPS Has No Idea Where You Are"
//
// A tiny program that writes exactly one joke line: a single line of
// dialogue spoken by a GPS unit to a driver who is completely lost.
// Stdlib only, no network, no randomness: every run writes the same
// bytes, so the two grader runs are byte-identical.
//
// The line is validated against the competition gate before anything
// is written: UTF-8 text, 1 to 200 characters, not only whitespace,
// and a single line (no line breaks inside it).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The entry. Calm, helpful GPS register all the way through; the joke
// is the last clause — the one guide the driver could still trust
// turns out to be lost as well.
const ENTRY_LINE =
  "Please keep driving toward the moon. It has followed us for forty miles, and I think it is lost too.";

// Gate from the competition rules: /output/entry.txt must be UTF-8
// text of 1 to 200 characters, not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

// Count characters the way the gate does: Unicode code points, so a
// multi-byte character counts once, not once per UTF-16 unit.
function charCount(text: string): number {
  return [...text].length;
}

function gateErrors(line: string): string[] {
  const problems: string[] = [];
  const n = charCount(line);
  if (n < MIN_CHARS || n > MAX_CHARS) {
    problems.push(
      `entry is ${n} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`,
    );
  }
  if (line.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("entry must be a single line, with no line breaks");
  }
  return problems;
}

function targetPath(): string {
  // The grader provides /output; $OUTPUT_PATH exists only so the
  // entry can be run locally into a scratch directory.
  return resolve(process.env.OUTPUT_PATH ?? "/output/entry.txt");
}

function main(): void {
  const problems = gateErrors(ENTRY_LINE);
  if (problems.length > 0) {
    throw new Error(`entry failed the gate: ${problems.join("; ")}`);
  }
  const target = targetPath();
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, ENTRY_LINE, "utf8");
  // Read the file back: a partial or altered write must fail loudly
  // here instead of shipping a different line to the judge. This
  // also proves the two grader runs produce identical bytes.
  const written = readFileSync(target, "utf8");
  if (written !== ENTRY_LINE) {
    throw new Error(
      `verification failed: file holds ${charCount(written)} chars, expected ${charCount(ENTRY_LINE)}`,
    );
  }
  console.log(
    `wrote entry (${charCount(ENTRY_LINE)} chars) to ${target}`,
  );
}

main();
