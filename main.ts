// AETHERFALL — Nine Realms: make.fun hand-in program (Node 22, standard library only).
//
// The game itself is the static site under game/ (game/index.html, zero dependencies,
// zero network requests, played with keyboard and mouse in desktop Chrome). This program
// hands it in exactly as the kit starter does: it copies game/ and screenshots/ from
// beside this file into the output directory (/output in the grader, MAKEFUN_OUTPUT_DIR
// locally) and writes dossier.json there with buildDossier from vendor/makefun-game.ts,
// under the scorer's caps. It runs twice in the grader and writes the same bytes both
// times: no clock, no randomness, no network, no environment secrets.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally: node serve.ts   then open http://localhost:8080

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The scorer's own caps: dossier text 160 KiB, at most 4 screenshots of 256 KiB each,
// game/ at most 993 entries and 48 MiB with paths of at most 1000 UTF-8 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function handInGame(): void {
  mkdirSync(out, { recursive: true });
  cpSync(join(here, "game"), join(out, "game"), { recursive: true });
  mkdirSync(join(out, "screenshots"), { recursive: true });
  if (existsSync(join(here, "screenshots"))) {
    cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
  }
  try {
    writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
  } catch (err) {
    if (!(err instanceof DossierError)) throw err;
    // The grader keeps a run's output from us, so a local run is where this is read:
    // name the refusal plainly and fail, rather than hand in a dossier-less entry.
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    console.error("main.ts: check game/ (index.html at its root, plain files) and screenshots/ (3-4 PNG/JPEG, each <= 256 KiB).");
    process.exitCode = 1;
  }
}

handInGame();
