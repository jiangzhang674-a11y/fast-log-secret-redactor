import { readdirSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const inputName = readdirSync(inputDir).find((name) => name.endsWith('.in'));

if (inputName === undefined) {
  throw new Error('No .in input file found');
}

const input = readFileSync(join(inputDir, inputName), 'utf8');
const output = input.includes('_') || input.includes('@') || /[0-9]/.test(input)
  ? input
      .replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]')
      .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
      .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]')
  : input;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, inputName.replace(/\.in$/, '.out')), output, 'utf8');