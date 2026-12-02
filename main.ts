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

// Gate check, done before writing: the line must be one non-blank
// line of 1-159 Unicode code points, ending with a full stop.
const codePointCount = [...LINE].length;
if (LINE.trim().length === 0) {
  throw new Error("Line must not be blank.");
}
if (codePointCount < 1 || codePointCount > MAX_CODE_POINTS) {
  throw new Error(
    `Line must be 1-${MAX_CODE_POINTS} Unicode code points, got ${codePointCount}.`,
  );
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line with no newline.");
}
if (!LINE.endsWith(".")) {
  throw new Error("Line must end with a full stop.");
}
// Tight-wording guard: no leading/trailing space, no double space.
if (LINE !== LINE.trim() || LINE.includes("  ")) {
  throw new Error("Line must be tightly worded: no edge or double spaces.");
}

mkdirSync("/output", { recursive: true });
writeFileSync(ENTRY_PATH, LINE, "utf8");
