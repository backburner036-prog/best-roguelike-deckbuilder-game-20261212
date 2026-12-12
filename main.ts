// Wayang Deck entrypoint for make.fun (Node 22, no dependencies).
// Copies the static game and its screenshots to the output directory and
// writes dossier.json with the kit library, exactly as the gate rebuilds it.

import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function handInGame(): void {
  mkdirSync(outputDir, { recursive: true });
  for (const name of ["game", "screenshots"]) {
    const target = join(outputDir, name);
    rmSync(target, { recursive: true, force: true });
    cpSync(join(repoDir, name), target, { recursive: true });
  }
  const dossier = buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  });
  writeFileSync(join(outputDir, "dossier.json"), dossier);
  console.log("Wayang Deck handed in: game/, screenshots/ and dossier.json (" + dossier.length + " bytes) in " + outputDir);
}

handInGame();
