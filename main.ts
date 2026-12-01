// Last Words at 1 Percent — make.fun entry
// The phone's final words as its battery hits 1%: a deathbed confession
// about the autocorrect "mistake" it made all along. Specific to phones,
// surprising, and tight — no charger begging, no recycled jokes.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry line: the phone's last words at 1% battery.
const ENTRY =
  "My last words: I autocorrected 'I love you' to 'duck you' one last time. It was never an accident.";

// Validate the line exactly the way the sealed gate scorer does, and fail
// loudly instead of writing a bad entry:
//  - UTF-8 text (re-encoding must round-trip byte for byte)
//  - 1 to 200 characters, not whitespace-only
//  - a single line: no newline, carriage return, or other control character
//  - no leading/trailing whitespace padding the line
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
  if (/[\r\n\x00-\x1f\x7f]/.test(text)) {
    throw new Error("entry must be a single line with no control characters");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  const roundTrip = Buffer.from(text, "utf8").toString("utf8");
  if (roundTrip !== text) {
    throw new Error("entry is not valid UTF-8 text");
  }
}

validateEntry(ENTRY);

// The grader mounts /output and runs this as an unprivileged user, so we
// create the directory if it is missing but never remove it.
const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outFile}`);
