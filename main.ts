import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import process from 'node:process';
const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  const lines = readFileSync(path, 'utf8').split('\n').slice(1).map(line => line.replace(/(.)\1*/g, m => m.length + m[0]));
  writeFileSync(join('/output', name.replace('in','out')), lines.join('\n') + '\n');
}