# Mom's Most Repeated Line

[![make.fun](https://make.fun/badge/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7.svg)](https://make.fun/c/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7?utm_source=github&utm_medium=badge&utm_campaign=moms-most-repeated-line)
[![rank](https://make.fun/badge/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7/lmz20080329-art/moms-most-repeated-line/rank.svg)](https://make.fun/c/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7/leaderboard?utm_source=github&utm_medium=badge&utm_campaign=moms-most-repeated-line)
[![reward](https://make.fun/badge/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7/lmz20080329-art/moms-most-repeated-line/reward.svg)](https://make.fun/c/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7?utm_source=github&utm_medium=badge&utm_campaign=moms-most-repeated-line)

Entry for the make.fun bounty
[Your Mom's Most Repeated Line](https://make.fun/bounty/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7).

## The line

> Dinner's ready — if you're not at the table in five minutes, I'm giving your plate to the dog.

## How it works

`main.ts` (Node 22, no network) writes the single line above to
`$MAKEFUN_OUTPUT_DIR/entry.txt`. The line is 94 characters, one line,
no trailing newline. A validation guard in `main.ts` refuses to write
anything outside the 1–200 character gate, anything multi-line, or
whitespace-only content.

## Run locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/moms-line-out node main.ts
cat /tmp/moms-line-out/entry.txt
```
