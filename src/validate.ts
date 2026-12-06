import { Buffer } from "node:buffer";

export type EntryValidation = {
  characters: number;
  bytes: number;
};

export function validateEntryLine(line: string): EntryValidation {
  const characters = [...line].length;
  const bytes = Buffer.byteLength(line, "utf8");

  if (characters < 1 || characters > 199) {
    throw new Error(`entry line must be 1..199 characters, got ${characters}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not be padded with leading or trailing whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry line must be a single line");
  }

  return { characters, bytes };
}
