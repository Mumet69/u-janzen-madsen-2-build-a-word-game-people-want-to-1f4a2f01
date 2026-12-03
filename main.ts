// main.ts — the entrypoint: hand the game in.
// One job: copy game/ and screenshots/ from this repository to the
// output directory, then write dossier.json with buildDossier from
// vendor/makefun-game.ts. Standard library only; no network; the grader
// runs it on Node 22 in a fresh container with a read-only repository
// and a writable output directory, within 10 seconds.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const rootDir = resolve(dirname(fileURLToPath(import.meta.url)));

mkdirSync(outDir, { recursive: true });
cpSync(join(rootDir, 'game'), join(outDir, 'game'), { recursive: true });
cpSync(join(rootDir, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
