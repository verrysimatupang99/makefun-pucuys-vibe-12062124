import { validateEntryLine } from "./src/validate.ts";
import { vibeLine } from "./src/vibe-line.ts";
import { writeEntry } from "./src/write-entry.ts";

const validation = validateEntryLine(vibeLine);
const destination = writeEntry(vibeLine);

console.log(`wrote ${destination} (${validation.characters} characters, ${validation.bytes} bytes)`);
