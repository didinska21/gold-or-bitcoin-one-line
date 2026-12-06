const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

// The entry: one line of plain text, 123 characters, inside the gate's
// 1 to 140 character limit, written with no trailing newline. It picks
// gold, faces gold's best-known weakness first (it pays no yield), and
// answers it with the collateral case: lenders haircut gold less than
// almost anything else, so in a cash squeeze it borrows instead of being
// sold at a loss. That financing value is the store-of-value argument.
const line = 'Gold: It has no yield, but lenders\' smaller collateral haircuts can turn a cash squeeze into a loan instead of a fire sale.';

const outDir = process.env.OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
