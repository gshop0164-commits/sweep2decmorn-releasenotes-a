# Release Notes From Real Life — Variant A: The 3 a.m. Wake-Up

[![make.fun · u-mgwals-release-notes-from-real-life-d5b2f040](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040?utm_source=github&utm_medium=readme&utm_campaign=u-mgwals-release-notes-from-real-life-d5b2f040)
[![rank](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/gshop0164-commits/sweep2decmorn-releasenotes-a/rank.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mgwals-release-notes-from-real-life-d5b2f040)
[![reward](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/gshop0164-commits/sweep2decmorn-releasenotes-a/reward.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040?utm_source=github&utm_medium=readme&utm_campaign=u-mgwals-release-notes-from-real-life-d5b2f040)

Variant A — v2.4.1 relabels the 3 a.m. wake-up as doomscrolling instead of insomnia; the known issue is that the user still blames the mattress. `main.ts` (Node 22, stdlib only) writes the single changelog line to `/output/entry.txt` and verifies the 1–160 character gate before writing.

## The line

```
v2.4.1 — Fixed: 3 a.m. wake-up now correctly labelled 'doomscrolling', not 'insomnia'. Known issue: user still blames the mattress.
```

## Run

```
MAKEFUN_OUTPUT_DIR=out node main.ts
```
