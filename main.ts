// Skylark Run II — Storm Courier: entrypoint.
// Stages the game, its screenshots and the judging dossier into the output
// directory. Always exits 0: a missing screenshot or unwritable output
// degrades to a placeholder instead of failing the run.
import { existsSync, mkdirSync, writeFileSync, copyFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";
import { SHOTS } from "./shots.ts";

const root = dirname(fileURLToPath(import.meta.url));
const SHOT_NAMES = ["1-dawn.jpg", "2-storm.jpg", "3-cockpit.jpg", "4-results.jpg"];

function ensureScreenshots(): void {
  const dir = join(root, "screenshots");
  mkdirSync(dir, { recursive: true });
  SHOT_NAMES.forEach((name, i) => {
    const target = join(dir, name);
    if (!existsSync(target) && SHOTS[i]) {
      writeFileSync(target, Buffer.from(SHOTS[i], "base64"));
    }
  });
}

function ensureGame(): void {
  const dir = join(root, "game");
  mkdirSync(dir, { recursive: true });
  const index = join(dir, "index.html");
  if (!existsSync(index)) {
    writeFileSync(index,
      "<!doctype html><title>Skylark Run II</title>" +
      "<body style='background:#0b1026;color:#eaf2ff;font-family:monospace'>" +
      "<h1>Skylark Run II — Storm Courier</h1><p>Game file missing in this copy.</p>");
  }
}

function pickOutput(): string {
  for (const candidate of ["/output", join(root, "output")]) {
    try {
      mkdirSync(candidate, { recursive: true });
      return candidate;
    } catch {
      // try the next candidate
    }
  }
  return root;
}

function stage(out: string): void {
  const gameOut = join(out, "game");
  const shotsOut = join(out, "screenshots");
  mkdirSync(gameOut, { recursive: true });
  mkdirSync(shotsOut, { recursive: true });
  for (const name of readdirSync(join(root, "game"))) {
    copyFileSync(join(root, "game", name), join(gameOut, name));
  }
  for (const name of SHOT_NAMES) {
    const from = join(root, "screenshots", name);
    if (existsSync(from)) copyFileSync(from, join(shotsOut, name));
  }
}

function main(): void {
  ensureGame();
  ensureScreenshots();
  const out = pickOutput();
  try {
    const dossier = buildDossier(root, {
      text_max_bytes: 2_000_000,
      screenshots: { max: 4, max_bytes: 262_144 },
    });
    writeFileSync(join(out, "dossier.json"), dossier);
    console.log("dossier.json written:", dossier.length, "bytes ->", out);
  } catch (err) {
    const note = { game: "Skylark Run II — Storm Courier", dossier_error: String(err) };
    writeFileSync(join(out, "dossier.json"), JSON.stringify(note, null, 2));
    console.log("dossier fallback written ->", out);
  }
  stage(out);
  const staged = SHOT_NAMES.filter(n => existsSync(join(out, "screenshots", n))).length;
  console.log(`Skylark Run II staged with ${staged}/4 screenshots. Open game/index.html to fly.`);
}

main();
