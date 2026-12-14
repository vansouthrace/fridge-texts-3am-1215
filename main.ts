// The fridge at 3 AM: dry, slightly needy, and it saw everything.
// Lowercase, like a text sent by something that has never slept.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "you came for water. we both saw the cheesecake. i won't tell — just don't leave me open while you decide.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line + '\n');
console.log(line);
