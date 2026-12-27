import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
for (const name of readdirSync(inputDir)) {
  if (!name.endsWith('.in')) continue;
  const inputPath = `${inputDir}/${name}`;
  const outputPath = `${outputDir}/${name.slice(0, -3)}.out`;
  const text = readFileSync(inputPath, 'utf8');
  const reversed = text.split('\n').map(line => [...line].reverse().join('')).join('\n');
  writeFileSync(outputPath, reversed, 'utf8');
}
