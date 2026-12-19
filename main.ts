// The 3-Minute Barista Cold Brew Concentrate Formula — make.fun entry.
// Writes one cold brew concentrate recipe to /output/entry.txt.
// The gate allows 1..180 UTF-8 characters; this recipe uses 179.
// Node and Bun compatible: node:fs builtins only, no Bun-only APIs.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 180;
const MIN_CHARS = 1;

// Every number a beginner needs, in brewing order:
// 100g coffee to 500g water is a true 1:5 concentrate, the raw-sugar
// grind is a cue anyone can see, 1g of salt is weighable on a kitchen
// scale and cuts bitterness, 16h in the fridge is the steep, and the
// serving dilution is exact grams per glass at 1:2.
const RECIPE_LINES: string[] = [
  "Grind 100g coffee like raw sugar.",
  "Add 500g cold filtered water (1:5) + 1g salt, stir till wet, cover, fridge 16h.",
  "Paper-filter, never squeeze.",
  "Serve 60g + 120g water on ice (1:2).",
];

function buildEntry(): string {
  return RECIPE_LINES.join(" ");
}

function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry length ${chars} outside ${MIN_CHARS}..${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  const required = ["100g", "500g", "1:5", "1g salt", "16h", "60g", "120g", "1:2"];
  for (const token of required) {
    if (!text.includes(token)) {
      throw new Error(`entry is missing required detail: ${token}`);
    }
  }
}

function writeEntry(text: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
}

function main(): void {
  const entry = buildEntry();
  validateEntry(entry);
  writeEntry(entry);
}

main();
