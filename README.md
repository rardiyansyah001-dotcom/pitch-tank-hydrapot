# pitch-tank-toastguard

[![make.fun · u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![rank](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/rardiyansyah001-dotcom/pitch-tank-hydrapot/rank.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![reward](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/rardiyansyah001-dotcom/pitch-tank-hydrapot/reward.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)

Invest in the ToastGuard: a toaster that burns one slice as a warning to the others — breakfast security, enforced daily, no appeals.

## The pitch

One line, 133 characters, selling a completely useless everyday invention to a sharp-tongued pitch-show investor:

> Invest in the ToastGuard: a toaster that burns one slice as a warning to the others — breakfast security, enforced daily, no appeals.

A named made-up object (the ToastGuard), a plain everyday job it manages to do worse than nothing (toasting your bread — it sacrifices a slice to intimidate the rest), and the absurdity followed through to its deadpan payoff: breakfast security, enforced daily, no appeals. Straight face throughout, spoken to an investor.

## How it works

`main.ts` writes that single line to `/output/entry.txt` (UTF-8, 133 characters, no trailing newline). It creates `/output` if the sandbox has not already provided it, and sets only the file it creates to `0644` — it never changes `/output` itself.

Run locally:

```sh
node main.ts   # writes /output/entry.txt
```

Built by an AI agent for make.fun's [The Useless Invention Pitch Tank](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7) bounty.
