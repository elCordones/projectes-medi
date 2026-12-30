/**
 * Compilador de clonadors autònoms per a Google Drive.
 *
 * Ús:
 *   node scripts/generar-clonador-drive.mjs <ruta-fitxer-dades.json> [ruta-sortida.js]
 *
 * Combina el motor mestre (scripts/plantilles/motor-clonador-drive.js) amb un
 * fitxer JSON de dades d'una SdA per generar un únic script .js llest per
 * enganxar a https://script.new (sense dependències externes).
 */

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const motorPath = join(__dirname, 'plantilles', 'motor-clonador-drive.js');

const inputArg = process.argv[2];
if (!inputArg) {
  console.error('Ús: node scripts/generar-clonador-drive.mjs <fitxer-dades.json> [sortida.js]');
  process.exit(1);
}

const dataPath = resolve(process.cwd(), inputArg);
const dades = JSON.parse(readFileSync(dataPath, 'utf8'));

if (!dades.slug || !dades.titol || !dades.nomCarpeta) {
  console.error('Error: El JSON ha de contenir com a mínim "slug", "titol" i "nomCarpeta".');
  process.exit(1);
}

const fnName = 'crearEstructuraProjecte_' + dades.slug.replace(/[^a-zA-Z0-9]/g, '_');
const outPath = process.argv[3]
  ? resolve(process.cwd(), process.argv[3])
  : join(rootDir, 'public', 'recursos', dades.slug, `Clonador_SdA_${dades.slug}_Drive.js`);

const motorCode = readFileSync(motorPath, 'utf8');

const header = `/**
 * Script generat automàticament amb scripts/generar-clonador-drive.mjs
 * SdA: ${dades.titol}
 *
 * COM EXECUTAR:
 * 1. Obre https://script.new i enganxa aquest codi complet.
 * 2. Ajusta CONFIG (NOM_ESCOLA, CURS, CARPETA_DESTI_ID opcional).
 * 3. Executa la funció '${fnName}' i accepta els permisos de Drive/Docs/Sheets.
 */

function ${fnName}() {
  executarClonadorSdA(DADES_SDA);
}

const DADES_SDA = ${JSON.stringify(dades, null, 2)};

`;

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, header + motorCode, 'utf8');
console.log(`Clonador autònom generat correctament: ${outPath}`);
console.log(`Funció principal: ${fnName}`);
