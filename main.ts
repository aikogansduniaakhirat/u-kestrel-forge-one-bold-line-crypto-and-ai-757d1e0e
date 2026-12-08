/**
 * One Bold Line: Crypto and AI Predictions for 2027 — entry.
 *
 * The deliverable is one line, at most 200 characters, written to
 * ${MAKEFUN_OUTPUT_DIR:-/output}/entry.txt. Stdlib only, no network.
 *
 * The call: inference gets a priced market in 2027, and once a GPU hour is
 * collateral, the first AI-market accident is financial, not a model failure.
 * One claim, one mechanism, checkable in December 2027. The closing clause is
 * the turn: the technology holds, the leverage does not.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "In 2027 inference gets a spot price, and the first AI crash is a liquidation cascade in a protocol lending against GPU hours: the model was fine, the collateral wasn't.";

const MAX_CHARS = 200;
const OUT_NAME = "entry.txt";

function compose(): string {
  const text = LINE.normalize("NFC").trim();
  const chars = [...text].length;
  if (chars < 1) throw new Error("line is empty");
  if (chars > MAX_CHARS) throw new Error(`line is ${chars} chars, cap ${MAX_CHARS}`);
  return text;
}

function main(): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });
  const out = join(dir, OUT_NAME);
  const text = compose();
  writeFileSync(out, text, "utf8");
  process.stderr.write(`wrote ${text.length} chars to ${out}\n`);
}

try {
  main();
} catch (err) {
  process.stderr.write(`entry failed: ${(err as Error).message}\n`);
  process.exit(1);
}
