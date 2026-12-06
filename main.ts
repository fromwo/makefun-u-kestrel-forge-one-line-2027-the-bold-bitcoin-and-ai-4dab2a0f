import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line, 2027: The Bold Bitcoin and AI Call.
// A bold, checkable prediction: Bitcoin's price, AI's energy appetite,
// and an AI agent holding its own Bitcoin wallet — all by December 2027.
const ENTRY =
  "By December 2027, Bitcoin tops $250,000 as AI data centers burn more electricity than Bitcoin miners — and the first AI agent will hold its own Bitcoin wallet.";

if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${ENTRY.length}`);
}
if (/\r|\n/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters`);
