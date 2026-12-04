import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const sourceRoot = fileURLToPath(new URL('../src/', import.meta.url));
const violations = [];

async function checkDirectory(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await checkDirectory(entryPath);
      continue;
    }

    if (!/\.(jsx?|tsx?)$/i.test(entry.name)) continue;
    const source = await readFile(entryPath, 'utf8');
    if (/\/images\/(products|categories|placeholders)\//i.test(source)) {
      violations.push(path.relative(sourceRoot, entryPath));
    }
  }
}

await checkDirectory(sourceRoot);
if (violations.length) {
  console.error('Found static product/category image references in storefront source:');
  violations.forEach((file) => console.error(`- ${file}`));
  process.exitCode = 1;
} else {
  console.log('No static product/category photos are referenced by the storefront.');
}
