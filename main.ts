// Pitch a Game in One Line — entry for make.fun bounty
// u-shino-pitch-a-game-in-one-line-a0014c57
//
// The pitch is a single line (114 characters) written to /output/entry.txt
// with a trailing newline, so the file is 115 bytes. The grader runs this
// program with its working directory at /, so every path here is absolute.
// Only the Node.js standard library is used.

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "PATCH NOTES: you are the final update. Nerf the hero's sword mid-swing, buff the slime, survive the players' rage.";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

// Create the output directory if it is missing. Never delete /output
// itself: on the grader it is a root-owned mount.
mkdirSync(OUT_DIR, { recursive: true });

// One line, one trailing newline, UTF-8.
writeFileSync(OUT_FILE, PITCH + "\n", "utf8");
