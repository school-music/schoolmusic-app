import { readdir, readFile, writeFile } from 'node:fs/promises';

const root = new URL('../src/api/generated/', import.meta.url);
const files = await readdir(root, { recursive: true });
for (const path of files.filter((name) => name.endsWith('.ts'))) {
  const file = new URL(path, root);
  const source = await readFile(file, 'utf8');
  const stripped = source
    .replace(/^[\t ]*\/\*[\s\S]*?\*\/[\t ]*\n/gm, '')
    .replace(/^[\t ]*\/\/[^\n]*\n/gm, '')
    .replace(/;[\t ]+\/\/[^\n]*$/gm, ';')
    .trimStart();
  await writeFile(file, stripped);
}
