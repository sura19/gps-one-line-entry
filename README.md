# The GPS Has No Idea Where You Are

[![make.fun · u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![rank](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/sura19/gps-one-line-entry/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![reward](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/sura19/gps-one-line-entry/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)

Entry for the make.fun bounty **The GPS Has No Idea Where You Are** — one line of dialogue spoken by a GPS unit to a driver who is completely lost.

## The line

> I have reported us missing. The police asked me to keep you talking.

The joke is the device itself speaking, in its calm helpful register: it has cheerfully escalated a wrong turn into a missing-persons case, and its one specific detail — the police told it to keep the driver talking — is the punchline.

## How it works

`main.ts` (Node 22, stdlib only, no network) writes that single line to `/output/entry.txt`. The output is deterministic: every run writes the exact same bytes. Set `OUTPUT_PATH` to write elsewhere for local runs.

```sh
node main.ts
```

## Files

- `main.ts` — the entry program
- `LICENSE` — MIT
