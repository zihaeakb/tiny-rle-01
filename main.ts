import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import process from 'node:process';

const INPUT = process.env.INPUT_DIR ?? '/input';

for (const file of (existsSync(INPUT) ? readdirSync(INPUT).sort() : [])) {
  const path = resolve(join(INPUT, file));
  const lines = readFileSync(path, 'utf8')
    .split('\n')
    .slice(1)
    .map((line) => line.replace(/(.)\1*/g, (run) => run.length + run[0]));
  writeFileSync(join('/output', file.replace('in', 'out')), lines.join('\n') + '\n');
}
