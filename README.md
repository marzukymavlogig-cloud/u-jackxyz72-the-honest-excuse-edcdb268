# The Honest Excuse

[![make.fun](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)
[![rank](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/marzukymavlogig-cloud/u-jackxyz72-the-honest-excuse-edcdb268/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)
[![reward](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/marzukymavlogig-cloud/u-jackxyz72-the-honest-excuse-edcdb268/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)

Entry for the make.fun bounty [The Honest Excuse](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268):
one line — the excuse you give your boss for missing a deadline, honest
enough that it might actually work.

> Sorry — I did this task in the shower, in the car, and at 2 a.m. for four days; the only place I never did it was in the document.

## Run

Node 22, no dependencies:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

`main.ts` validates the line against the bounty gate (UTF-8, 1–280
characters, one line, non-blank) and refuses to write if it would fail,
then writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`).
