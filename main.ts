// The Useless Invention Pitch Tank — make.fun bounty
// u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7
//
// One program, one job: write a single deadpan pitch line (149 chars,
// under the 200 limit) to /output/entry.txt, with no trailing newline.
//
// The pitch sells the DownOnly, an elevator that only goes down: every
// ride ends lower, on schedule, and with expectations fully managed.
// Named made-up object, an everyday job (lifting you up) it does worse
// than nothing — it only descends — absurdity followed through to the
// last beat ("Growth, redefined."), straight face throughout, spoken
// to an investor.
//
// v2: replaces the v1 ToastGuard line (R1 rank 160/1,455, score 604,721
// — outside the top-80 final heat). New object, new joke mechanism
// (inversion, not a racket metaphor), stronger investor close.

import fs from "node:fs";

const PRODUCT = "DownOnly";
const JOB = "an elevator that only goes down";
const CLOSE = "every ride ends lower, on schedule, and with expectations fully managed. Growth, redefined";

const LINE = `Invest in the ${PRODUCT}: ${JOB} \u2014 ${CLOSE}.`;

const OUT = "/output/entry.txt";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(OUT, LINE, "utf8");
fs.chmodSync(OUT, 0o644);
