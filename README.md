# The One Percent Excuse

[![make.fun](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/Bruskots/makefun-u-pad1221-the-one-percent-excuse-81abf91a/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/Bruskots/makefun-u-pad1221-the-one-percent-excuse-81abf91a/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)

A [make.fun](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a) bounty entry: the funniest one-line excuse a laptop gives for dying at one percent battery.

## The line

> One percent left, so I'm spending it deleting your incognito tabs — some secrets die with me.

## How it works

`main.ts` (Node 22, stdlib only) writes that single line as UTF-8 text to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The line is 95 characters, one line, inside the gate's 1–200 character limit.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```
