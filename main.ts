import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = `// JSON cleanup: keep the first record for each id, then sort by id.
const fs = require('node:fs');

// Read the whole JSON array from stdin (input is always valid).
const records = JSON.parse(fs.readFileSync(0, 'utf8'));

// One pass: index the first record seen for each id; later duplicates
// are dropped, so their differing fields never replace the original.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Numeric sort: subtracting ids orders negatives and large
// safe-integer ids by value, never as strings. Every field of each
// surviving record is preserved untouched.
const cleaned = [...firstById.values()].sort((a, b) => a.id - b.id);

// Stdout carries exactly the resulting JSON array, nothing else.
process.stdout.write(JSON.stringify(cleaned));
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry);
