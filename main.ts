import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Keep only the last occurrence of each line, in the order those last
 * occurrences appear. One reverse pass with a Set: O(n) average time.
 */
function dedupe(text: string): string {
  if (text.length === 0) return "";

  const lines: string[] = text.split("\n");
  // A trailing newline terminates the last line; it does not add an
  // extra empty line. Internal empty lines are kept as real lines.
  if (lines[lines.length - 1] === "") lines.pop();

  const seen = new Set<string>();
  const keptReversed: string[] = [];

  if (text.indexOf("\r") === -1) {
    // Fast path (plain LF input): one hash lookup per line, using the
    // Set size change to detect first sightings from the back.
    for (let i = lines.length - 1; i >= 0; i--) {
      const line = lines[i];
      const before = seen.size;
      seen.add(line);
      if (seen.size !== before) keptReversed.push(line);
    }
  } else {
    // CRLF input: normalize so "a\r" and "a" count as the same line.
    for (let i = lines.length - 1; i >= 0; i--) {
      const line = lines[i];
      const key = line.endsWith("\r") ? line.slice(0, -1) : line;
      const before = seen.size;
      seen.add(key);
      if (seen.size !== before) keptReversed.push(key);
    }
  }

  keptReversed.reverse();
  return keptReversed.length === 0 ? "" : keptReversed.join("\n") + "\n";
}

const inputDir = "/input";
const outputDir = "/output";

const inputFiles = existsSync(inputDir)
  ? readdirSync(inputDir).filter((name) => name.endsWith(".in")).sort()
  : [];

if (inputFiles.length > 0) {
  mkdirSync(outputDir, { recursive: true });
  for (const name of inputFiles) {
    const text = readFileSync(join(inputDir, name), "utf8");
    writeFileSync(join(outputDir, name.slice(0, -3) + ".out"), dedupe(text));
  }
} else {
  const text = readFileSync(0, "utf8");
  process.stdout.write(dedupe(text));
}
