// One Packet, One Genius Upgrade, a make.fun bounty entry.
// Writes exactly one sentence (at most 180 characters) to /output/entry.txt.
// Node 22, no network, deterministic: the same sentence every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Crisp last night's roast chicken skin in a dry pan, scatter it over the noodles, and the bowl suddenly has crackling, salt, and something worth fishing for.";

// The 180-character cap is part of the bounty rules: fail loudly instead of
// shipping a sentence the sealed scorer would reject.
if (LINE.length > 180) {
  throw new Error(`line is ${LINE.length} chars, over the 180-char cap`);
}

// The bounty wants one sentence: a stray newline would split the entry and
// break the sealed scorer's single-text check.
if (LINE.includes("\n")) {
  throw new Error("line must not contain a newline");
}

// A trailing space or a doubled space inside the sentence would survive the
// scorer's character count but read as a typo to the judge, so reject both.
if (LINE !== LINE.trim() || LINE.includes("  ")) {
  throw new Error("line must not have leading/trailing or doubled spaces");
}

// The upgrade is one finished sentence, so it must end with a full stop;
// a cut-off sentence would read as a drafting accident to the judge.
if (!LINE.endsWith(".")) {
  throw new Error("line must end with a full stop");
}

// Optional first argument overrides the output directory (used for local
// verification runs); the grader runs with no arguments, so it writes to /output.
const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
