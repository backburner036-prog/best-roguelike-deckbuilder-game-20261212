// Wayang Deck — make.fun entrypoint (Node 22, zero dependencies).
// The grader runs this file: it stages the static game plus its four
// screenshots into the output folder, then asks the vendored kit library
// to build dossier.json from exactly those staged files.

import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const staged = ["game", "screenshots"] as const;

function stageEntry(): string {
  mkdirSync(out, { recursive: true });
  for (const folder of staged) {
    const destination = join(out, folder);
    rmSync(destination, { recursive: true, force: true });
    cpSync(join(here, folder), destination, { recursive: true });
  }
  const dossier = buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  });
  writeFileSync(join(out, "dossier.json"), dossier);
  return dossier;
}

const handedIn = stageEntry();
console.log(
  `Wayang Deck handed in: ${staged.join("/, ")}/ and dossier.json (${handedIn.length} bytes) in ${out}`,
);
