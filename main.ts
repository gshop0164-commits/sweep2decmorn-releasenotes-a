// Release notes from real life — variant A: the 3 a.m. wake-up, v2.4.1.
// Writes the single changelog line to <MAKEFUN_OUTPUT_DIR>/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CHANGELOG_A = `v2.4.1 — Fixed: 3 a.m. wake-up now correctly labelled 'doomscrolling', not 'insomnia'. Known issue: user still blames the mattress.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");

// The gate is 1-160 characters: a changelog line is flat, factual and short.
const MIN_CHARS = 1;
const MAX_CHARS = 160;

// Gate: 1 to 160 characters, not only white space.
if (CHANGELOG_A.length < MIN_CHARS || CHANGELOG_A.length > MAX_CHARS) {
  throw new Error(`changelog line length ${CHANGELOG_A.length} outside ${MIN_CHARS}-${MAX_CHARS}`);
}
if (CHANGELOG_A.trim().length === 0) {
  throw new Error("changelog line is blank");
}

writeFileSync(target, CHANGELOG_A, "utf8");
const back = readFileSync(target, "utf8");
if (back !== CHANGELOG_A) {
  throw new Error("round-trip mismatch");
}
console.log(`entry.txt written: ${back.length} characters`);
