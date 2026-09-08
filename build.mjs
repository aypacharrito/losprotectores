import { cp, mkdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const output = 'dist';
const files = [
  'index.html',
  'styles.css',
  'script.js',
  'privacy.html',
  'terms.html',
  '404.html'
];

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const file of files) {
  if (existsSync(file)) {
    await cp(file, `${output}/${file}`);
  }
}

if (existsSync('assets')) {
  await cp('assets', `${output}/assets`, { recursive: true });
}

console.log('Los Protectores static site built successfully into dist/.');
