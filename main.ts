import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Sorry, my toddler wore my car keys as a necklace for 23 minutes and refused to release them without a banana ransom.";

if (entry.trim().length === 0 || entry.length > 160) {
  throw new Error(`Entry must be 1-160 characters, got ${entry.length}`);
}
if ((entry.match(/[.!?]/g) ?? []).length !== 1) {
  throw new Error("Entry must be a single sentence");
}

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
console.log(entry);
