import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process'

const INPUT = process.env.MAKEFUN_INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name))
  writeFileSync(join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', basename(path, '.in') + '.out'), readFileSync(path, 'utf8').replace(/[a-zA-Z]/g, c => c.toUpperCase() === c ? c.toLowerCase() : c.toUpperCase()));
}
