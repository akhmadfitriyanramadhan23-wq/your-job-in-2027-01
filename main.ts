import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By 2027 my spreadsheet reconciles itself, flags my creative deductions, and emails HR my redundancy notice before my coffee gets cold.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
