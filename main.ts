// Last-Line Deduper: keep only the last occurrence of each line,
// preserving the order of those last occurrences.
// Modes:
//   1. If /input/*.in exists: process each to /output/<name>.out
//   2. Otherwise: read stdin, write stdout
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export function dedupeLast(text: string): string {
  if (text.length === 0) return "";
  const hasTrailingNewline = text.endsWith("\n");
  const body = hasTrailingNewline ? text.slice(0, -1) : text;
  if (body.length === 0) return text;
  const lines = body.split("\n");
  const lastIndex = new Map<string, number>();
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].endsWith("\r") ? lines[i].slice(0, -1) : lines[i];
    lines[i] = line;
    lastIndex.set(line, i);
  }
  const keptIdx = Array.from(lastIndex.values()).sort((a, b) => a - b);
  const out = keptIdx.map((i) => lines[i]).join("\n");
  return hasTrailingNewline ? out + "\n" : out;
}

function runFileMode(): boolean {
  const inputDir = "/input";
  if (!existsSync(inputDir)) return false;
  let files: string[];
  try {
    files = readdirSync(inputDir).filter((f) => f.endsWith(".in")).sort();
  } catch {
    return false;
  }
  if (files.length === 0) return false;
  mkdirSync("/output", { recursive: true });
  for (const file of files) {
    const text = readFileSync(join(inputDir, file), "utf8");
    const outName = file.slice(0, -3) + ".out";
    writeFileSync(join("/output", outName), dedupeLast(text));
  }
  return true;
}

function main(): void {
  if (runFileMode()) return;
  const chunks: Buffer[] = [];
  process.stdin.on("data", (c: Buffer) => chunks.push(c));
  process.stdin.on("end", () => {
    process.stdout.write(dedupeLast(Buffer.concat(chunks).toString("utf8")));
  });
}

main();
