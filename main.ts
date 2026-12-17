// The 3-Minute Barista Cold Brew Concentrate Formula — make.fun entry.
// Writes one cold brew concentrate recipe to /output/entry.txt (UTF-8, 1..180 chars).
// Node and Bun compatible: node:fs only, no Bun-only APIs.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 180;

const ENTRY =
  "100g coffee, ground like raw sugar, + 500g cold filtered water (1:5) + 0.5g salt. " +
  "Stir, cover, fridge 16h. Paper-filter, never squeeze. " +
  "Serve 60g + 120g water over ice (1:2).";

function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry length ${chars} outside 1..${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
}

main();
