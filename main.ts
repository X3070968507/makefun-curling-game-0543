// Aurora Sheet Curling — entrypoint (Node 22, standard library only).
// The playable game lives in game/ as static files (game/index.html, fully
// offline, no network requests). This program hands the entry in: it copies
// game/ and screenshots/ from beside this file into the output directory
// (/output in the grader, MAKEFUN_OUTPUT_DIR locally) and writes
// dossier.json there with the vendored make.fun library, exactly as the
// kit starter does, so the dossier matches the gate's own rebuild.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play:       open game/index.html in desktop Chrome (no server needed).

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import { DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

if (!existsSync(join(here, 'game', 'index.html'))) {
  console.error('main.ts: game/index.html is missing beside main.ts');
  process.exit(1);
}
mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps, as in the kit starter: at most 4 screenshots of at
// most 256 KiB each, and the game tree size/file-count ceilings.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// The grader reads /output as another user, and copies keep the repo's
// read-only modes: make every copied file world-readable before finishing.
function makeReadable(dir: string): void {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { chmodSync(p, 0o755); makeReadable(p); }
    else chmodSync(p, 0o644);
  }
}
makeReadable(join(out, 'game'));
makeReadable(join(out, 'screenshots'));

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  chmodSync(join(out, 'dossier.json'), 0o644);
  const shots = readdirSync(join(out, 'screenshots')).sort();
  console.log('Aurora Sheet Curling: game, ' + shots.length + ' screenshots (' +
    shots.join(', ') + ') and dossier.json written to ' + out);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('main.ts: no dossier.json written: ' + err.message);
  process.exitCode = 1;
}
