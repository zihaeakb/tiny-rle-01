import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
const file = readdirSync('/input')[0];
writeFileSync('/output/' + file.slice(0, -2) + 'out', readFileSync('/input/' + file, 'utf8').split('\n').slice(1).map((line) => line.replace(/(.)\1*/g, (line) => line.length + line[0])).join('\n') + '\n');
