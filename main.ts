import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const INPUT_DIR = process.env.INPUT_DIR ?? '/input';
for (const file of readdirSync(INPUT_DIR)) {
  const out = readFileSync(INPUT_DIR + '/' + file, 'utf8').split('\n').slice(1).map((line) => line.replace(/(.)\1*/g, (run) => run.length + run[0]));
  writeFileSync('/output/' + file.replace(/in$/, 'out'), out.join('\n'));
}
