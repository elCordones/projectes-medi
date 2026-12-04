import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { RUBRIQUES, toCoRubricsCSV } from '../.vitepress/theme/rubriquesData.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const outDir = join(rootDir, 'public', 'recursos', 'rubriques');

mkdirSync(outDir, { recursive: true });

let count = 0;
for (const rubrica of Object.values(RUBRIQUES)) {
  const filename = rubrica.csvFile.split('/').pop();
  const targetPath = join(outDir, filename);
  writeFileSync(targetPath, toCoRubricsCSV(rubrica), 'utf8');
  console.log(`Generat: ${filename}`);
  count++;
}

console.log(`Total fitxers CSV generats: ${count}`);
