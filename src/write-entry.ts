import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export function writeEntry(line: string): string {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });

  const destination = join(outputDir, "entry.txt");
  writeFileSync(destination, line, "utf8");
  return destination;
}
