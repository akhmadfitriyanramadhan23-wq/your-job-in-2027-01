// Your Job in 2027: The Sharpest Line — entrypoint (Node 22 stdlib only, no network).
//
// Writes one line (134 chars) to /output/entry.txt: an accountant's spreadsheet
// reconciles itself, flags the "creative" deductions, and emails HR the redundancy
// notice before the coffee gets cold. One concrete job, one concrete AI behaviour,
// rule -> literal violation -> flat consequence; no generic doom talk.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By 2027 my spreadsheet reconciles itself, flags my creative deductions, and emails HR my redundancy notice before my coffee gets cold.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
