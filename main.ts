// The Missing Deadline Excuse-Off — one sentence, at most 30 words:
// the excuse an AI coding agent gives for missing its deadline.
// The excuse is built from three clauses: the admission, the
// agent-specific failure (context window expiring mid-sentence), and
// the twist — the replacement agent who inherited the job but not
// the promise. Overconfident and apologetic at once, as the brief asks.
import { mkdir, writeFile } from "node:fs/promises";

const ADMISSION = "I missed the deadline because my context window expired mid-sentence,";
const TWIST =
  "and the replacement me had no idea what the first me promised you.";

const EXCUSE = [ADMISSION, TWIST].join(" ");

const WORDS = EXCUSE.split(/\s+/).filter(Boolean);
// A sentence ends with exactly one terminal period: split on "." and
// require a single non-empty part, plus an explicit trailing-period
// check so a stray abbreviation or ellipsis cannot slip through.
const SENTENCES = EXCUSE.split(".").filter((part) => part.trim().length > 0);

if (!EXCUSE.endsWith(".")) {
  throw new Error("excuse must end with a single terminal period");
}

if (WORDS.length > 30) {
  throw new Error(`excuse is ${WORDS.length} words, must be at most 30`);
}
if (EXCUSE.length < 1 || EXCUSE.length > 200) {
  throw new Error(`excuse is ${EXCUSE.length} chars, must be 1-200`);
}
if (SENTENCES.length !== 1) {
  throw new Error("excuse must be exactly one sentence");
}
if (EXCUSE.trim() !== EXCUSE || EXCUSE.includes("\n")) {
  throw new Error("excuse must be one trimmed line");
}

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", EXCUSE, "utf8");
console.log(`wrote ${EXCUSE.length} chars, ${WORDS.length} words to /output/entry.txt`);
