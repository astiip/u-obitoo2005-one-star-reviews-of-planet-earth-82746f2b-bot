// One-Star Reviews of Planet Earth — make.fun entry.
// Writes one original one-star review of the planet to
// /output/entry.txt. The review treats daylight like a free trial
// that runs out twice a day, blames the planet's tilt for moving
// the furniture twice a year, and closes on the missing manual —
// three small, specific complaints, no tired motifs.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_PATH = "/output/entry.txt";
const MAX_CODE_POINTS = 159;

const LINE =
  "One star. Daylight is a free trial that ends every twelve hours, the planet tilts twice a year just to move your furniture, and nobody included a manual.";

// Count Unicode code points, not UTF-16 units, so the gate's
// 1-159 limit is measured the same way the grader measures it.
function countCodePoints(text) {
  return [...text].length;
}

// Gate check, done before writing: the line must open with the
// one-star rating, be one non-blank line of 1-159 Unicode code
// points, end with a full stop, and be tightly worded with no
// edge or double spaces.
function validateLine(line) {
  if (!line.startsWith("One star. ")) {
    throw new Error('Line must open with the one-star rating "One star. ".');
  }
  if (line.trim().length === 0) {
    throw new Error("Line must not be blank.");
  }
  const count = countCodePoints(line);
  if (count < 1 || count > MAX_CODE_POINTS) {
    throw new Error(
      `Line must be 1-${MAX_CODE_POINTS} Unicode code points, got ${count}.`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line with no newline.");
  }
  if (!line.endsWith(".")) {
    throw new Error("Line must end with a full stop.");
  }
  if (line !== line.trim() || line.includes("  ")) {
    throw new Error("Line must be tightly worded: no edge or double spaces.");
  }
}

validateLine(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync(ENTRY_PATH, LINE, "utf8");
