// One Word Monday — the entry writes exactly one word to /output/entry.txt.
//
// The winning word, chosen in this session from 10 fresh candidates by a
// head-to-head Groq judge (openai/gpt-oss-120b) on the house criteria:
// "Sighday" — a whole Monday in a single sigh. It is fresh (a Monday + sigh
// blend, not the first obvious word), instantly recognisable, witty, and
// needs no explanation.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Sighday";
const MIN_CHARS = 1;
const MAX_CHARS = 16;

const outputDir = "/output";
const entryPath = `${outputDir}/entry.txt`;

// Gate: the entry must be 1 to 16 characters, a single word, no whitespace.
// [...WORD] counts Unicode code points, so one emoji counts as one character.
const chars = [...WORD];
if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
  throw new Error(
    `word must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars.length}`,
  );
}
if (/\s/.test(WORD)) {
  throw new Error("word must contain no whitespace");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, WORD, "utf8");
