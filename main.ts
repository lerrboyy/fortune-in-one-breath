import {
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

// One fortune-cookie line for a human living in 2026: the feed is patient and
// infinite, the present moment is not. Written exactly as designed, no trailing
// newline, so the file holds exactly this sentence and nothing else.
const FORTUNE =
  "The feed will still be there tomorrow; the moment in front of you will not.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

// Create the output directory if it is missing. Only its contents are ever
// cleared below — the directory itself is the grader's mount point and must
// never be removed.
mkdirSync(outputDir, { recursive: true });
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

// The gate only accepts 1–80 characters. Fail loudly here, before writing,
// rather than silently producing an entry the gate would refuse.
if (FORTUNE.length < 1 || FORTUNE.length > 80) {
  throw new Error(
    `Fortune must be 1-80 characters, got ${FORTUNE.length}: ${FORTUNE}`,
  );
}

writeFileSync(join(outputDir, "entry.txt"), FORTUNE, "utf8");

// Round-trip check: what landed on disk must be byte-for-byte the line above.
const written = readFileSync(join(outputDir, "entry.txt"), "utf8");
if (written !== FORTUNE) {
  throw new Error("entry.txt does not match the fortune line");
}
console.log(
  `Wrote ${FORTUNE.length} characters to ${join(outputDir, "entry.txt")}`,
);
