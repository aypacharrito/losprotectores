import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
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

// The styles travel inside each page, so the first paint never waits for a second download.
const styles = (await readFile('styles.css', 'utf8')).replace(/\n\s*/g, '\n');

for (const file of files) {
  if (!existsSync(file)) continue;
  if (file.endsWith('.html')) {
    const page = await readFile(file, 'utf8');
    await writeFile(`${output}/${file}`, page.replace('<link rel="stylesheet" href="/styles.css" />', () => `<style>\n${styles}</style>`)
      .replace('<link rel="stylesheet" href="/styles.css">', () => `<style>\n${styles}</style>`));
  } else {
    await cp(file, `${output}/${file}`);
  }
}

if (existsSync('assets')) {
  await cp('assets', `${output}/assets`, { recursive: true });
}

console.log('Los Protectores static site built successfully into dist/.');
