import { writeFileSync, mkdirSync } from "node:fs";

// Clause 14.7 — buried in the definitions, as all good traps are.
const entry =
  "Section 14.7: by using the Service, you grant us a perpetual licence to your soul (the \u2018Soul\u2019), which we may sublicense to third parties, including demons, to serve you targeted ads in the afterlife.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
