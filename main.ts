// GhostPen — v3 entry for make.fun's "The Useless Invention Pitch Tank".
// Writes the one-line pitch to /output/entry.txt (no trailing newline).
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "Invest in the GhostPen: a pen that writes exclusively in invisible ink — every note perfectly legible to absolutely no one. Buy the pen. Skip the paper.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644); // only the file this program created, never /output itself
