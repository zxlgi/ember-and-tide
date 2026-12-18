// Ember & Tide — entry program.
//
// The game is one static file and needs no building at all, so this does
// the only two things left to do: hand in game/ and screenshots/ exactly
// as they sit beside this file, and write the dossier make.fun's scorer
// will rebuild from them. Runs as-is under `node main.ts` — Node standard
// library only, no install, no network.
//
// Where the entry goes: MAKEFUN_OUTPUT_DIR when it is set (handy for
// trying it out locally), otherwise /output, where the grader looks.

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

// The bounty gate's own numbers. Only text_max_bytes shapes the dossier;
// the rest are passed so this program refuses exactly where the scorer
// would, rather than handing in something it will not accept.
const CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

const here = import.meta.dirname;
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(out, { recursive: true });
for (const part of ['game', 'screenshots']) {
  cpSync(join(here, part), join(out, part), { recursive: true });
}

// Built from the output directory rather than from this repository, so the
// dossier describes what was actually handed in.
writeFileSync(join(out, 'dossier.json'), buildDossier(out, CAPS));

console.log(`Ember & Tide: game/, screenshots/ and dossier.json written to ${out}`);
