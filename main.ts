// Funniest "I'm Not a Robot" Proof Wins — entry program (Node 22, stdlib only).
// Writes one sentence (<= 25 words) proving its writer is human to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  "I once argued with a self-checkout machine for twenty minutes, lost, and thanked it anyway because manners are a reflex.";

// Gate self-check: 1-250 chars, one sentence, at most 25 words.
const words = LINE.split(/\s+/);
if (LINE.length < 1 || LINE.length > 250) throw new Error(`bad length ${LINE.length}`);
if (words.length > 25) throw new Error(`too many words: ${words.length}`);
if ((LINE.match(/\./g) ?? []).length !== 1) throw new Error("must be exactly one sentence");

mkdirSync("/output", { recursive: true });
chmodSync("/output", 0o755);
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(
  `Wrote ${LINE.length} chars, ${LINE.split(/\s+/).length} words to /output/entry.txt`,
);
