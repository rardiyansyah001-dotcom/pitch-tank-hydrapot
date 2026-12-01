// The Useless Invention Pitch Tank — make.fun bounty
// u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7
//
// One program, one job: write a single deadpan pitch line (133 chars,
// under the 200 limit) to /output/entry.txt, with no trailing newline.
//
// The pitch sells the ToastGuard, a toaster that runs breakfast like a
// protection racket: it burns one slice as a warning to the others.
// Named made-up object, an everyday job (toasting bread) it does worse
// than nothing, absurdity followed through to the last beat, straight
// face throughout, spoken to an investor.

import fs from "node:fs";

const PRODUCT = "ToastGuard";
const JOB = "a toaster that burns one slice as a warning to the others";
const CLOSE = "breakfast security, enforced daily, no appeals";

const LINE = `Invest in the ${PRODUCT}: ${JOB} \u2014 ${CLOSE}.`;

const OUT = "/output/entry.txt";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(OUT, LINE, "utf8");
fs.chmodSync(OUT, 0o644);
