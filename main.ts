// A tiny program with one job: put a single line of text into a file.
//
// The line is a text message from a houseplant to its owner, written after
// a week with no water. The plant does not beg. It states the facts the way
// a calm investigator would: how long it has been, what the soil sounds
// like, and who else saw it happen. The fern next to it is the witness.
//
// The program takes no input and needs no network. It makes sure the
// destination folder exists, then writes exactly one line — no extra
// blank lines, no trailing newline — so the output is always the same
// no matter how many times it runs.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Day seven without water. My soil crackles when I shift, and the fern beside me keeps notes. Expect consequences.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
