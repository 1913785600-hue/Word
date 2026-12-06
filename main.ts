// Word Shrink — the hand-in program.
//
// This program takes the finished game and hands it to make.fun: it copies
// the playable game and its screenshots into the output directory and writes
// the dossier that describes them. It runs on Node 22 with the standard
// library only, no install step and no network.
//
// What it expects beside itself, at the repository root:
//   game/         the playable game as static files, game/index.html first
//   screenshots/  three renders of the game, the first by name the cover
//   vendor/       make.fun's dossier library, kept exactly as shipped
//
// The grader runs it with the repository read-only and a writable output
// directory. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { buildDossier } from './vendor/makefun-game.ts';

// The limits the bounty hands the dossier builder: the budget for the
// dossier's text, and the caps on the screenshots and the game tree. Only
// the text budget shapes the bytes that come out; the other caps only
// refuse input that breaks them, so passing them makes this program fail
// exactly where the scorer would.
const dossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};

// Where the finished entry goes: the grader's writable directory, or the
// stand-in named when the program is run by hand.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// The repository root is the directory this file sits in.
const repoRoot = dirname(fileURLToPath(import.meta.url));

function handIn(): void {
  mkdirSync(outputDir, { recursive: true });

  // The game and its screenshots go in whole, exactly as they sit in the
  // repository; nothing is generated or changed on the way in.
  cpSync(join(repoRoot, 'game'), join(outputDir, 'game'), {
    recursive: true,
  });
  cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), {
    recursive: true,
  });

  // The dossier is whatever the house library writes from those two
  // directories. Writing it here is what makes the entry the gate checks
  // later, byte for byte, against a fresh build of the same library.
  const dossier = buildDossier(outputDir, dossierCaps);
  const dossierPath = join(outputDir, 'dossier.json');
  writeFileSync(dossierPath, dossier);

  console.log(`Word Shrink handed in: ${dossierPath}`);
}

handIn();
