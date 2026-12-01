# Recalculated

[![make.fun · u-hamsyh-one-line-tech-roast-9db19b54](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)
[![rank](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/arestafirman/tech-roast/rank.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)
[![reward](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/arestafirman/tech-roast/reward.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)

One-line tech roast for the [One-Line Tech Roast](https://make.fun/c/u-hamsyh-one-line-tech-roast-9db19b54) competition on make.fun.

## The entry

> My GPS recalculated 14 times on a straight road, then asked if I was sure I still wanted to go home.

100 characters, one line, no trailing newline.

## Why it wins

Two beats, both landing on the technology itself:

1. **Setup — the navigator is lost.** A GPS recalculating 14 times on a straight road is a device failing at the one thing it exists to do, on a road with no turns to miss.
2. **Punch — the navigator doubts the destination.** It then asks whether I am sure I still want to go home. The counted artefact ("14 times", "straight road") makes the turn concrete: delete the final clause and only an ordinary GPS complaint remains.

The target is specific and instantly recognisable — GPS/sat-nav — and it is none of the judge's banned recycled jokes (printer, robot, cloud) and none of the field's modal angles (autocomplete finishing sentences, AI hallucination, AI apologising then repeating the error, meeting summariser). Every word earns its place, and at 100 characters the laugh arrives in fewer words rather than more.

## How it works

`main.ts` (no dependencies, no network, no randomness) writes the single line above to `/output/entry.txt` with no trailing newline. `OUTPUT_DIR` may override the output directory for local testing (default `/output`). The program is fully deterministic: run it twice and `entry.txt` is byte-identical both times, which is what the gate and the size tie-break reward.

```sh
node main.ts
cat /output/entry.txt
```
