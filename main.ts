// The unsendable note to the boss, in a single sentence.
//
// It starts with the politest phrase in office life and then quietly
// itemises the evidence: the file that got a new name, the work that
// got a new owner at the all-hands, and the Friday-evening request
// to revisit it all. The verdict arrives in one short word.
//
// Before anything is written, the line is checked against the gate:
// between 1 and 200 characters, and not merely blank space.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const UNSENDABLE_LINE =
  "Per my last email — which you renamed final_v7_REAL, presented as yours at the all-hands, and then asked me to 'circle back' on at 6 p.m. Friday: no.";

// Gate bounds, named once so the check and its error agree.
const GATE_MIN = 1;
const GATE_MAX = 200;

function hasVisibleInk(text: string): boolean {
  return text.trim().length > 0;
}

function withinGate(text: string): boolean {
  const sizeFits = text.length >= GATE_MIN && text.length <= GATE_MAX;
  return sizeFits && hasVisibleInk(text);
}

function assertGate(text: string): void {
  if (!withinGate(text)) {
    throw new Error(
      `line runs to ${text.length} characters; the gate allows ${GATE_MIN}-${GATE_MAX}`,
    );
  }
}

function writeEntryFile(directory: string, text: string): void {
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, 'entry.txt'), text, 'utf8');
}

function publish(text: string): void {
  assertGate(text);
  const primaryDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  writeEntryFile(primaryDir, text);
  if (primaryDir !== 'output') {
    try {
      writeEntryFile('output', text);
    } catch {
      // The mounted output directory is authoritative; the local
      // copy is only a convenience and may fail harmlessly.
    }
  }
}

publish(UNSENDABLE_LINE);
