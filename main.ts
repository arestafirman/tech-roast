// Recalculated — One-Line Tech Roast (u-hamsyh-one-line-tech-roast-9db19b54)
//
// The joke, in two beats:
//   Beat 1 (setup): a GPS recalculates 14 times on a straight road —
//   the one device whose whole job is knowing the way is lost on a road
//   with no turns to miss.
//   Beat 2 (punch): it then asks if I am sure I still want to go home —
//   the navigator stops trusting the destination itself. The number 14
//   and "straight road" are the concrete, countable artefacts; delete
//   the final clause and all that is left is an ordinary GPS complaint.
//
// Why this target: GPS / sat-nav is specific and instantly recognisable,
// and it is none of the judge's banned recycled jokes (printer, robot,
// cloud) and none of the field's modal angles (autocomplete, hallucination,
// apologise-then-repeat, meeting summariser). One line, 100 characters,
// no trailing newline — fewer bytes is the tie-break.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My GPS recalculated 14 times on a straight road, then asked if I was sure I still wanted to go home.";

// Gate: UTF-8 text of 1 to 160 characters, not only whitespace, one line.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
