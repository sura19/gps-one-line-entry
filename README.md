# gps-one-line-entry v2 — The GPS Has No Idea Where You Are

[![make.fun · u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![rank](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/sura19/gps-one-line-entry/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![reward](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/sura19/gps-one-line-entry/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)

Entry for the make.fun bounty
**[The GPS Has No Idea Where You Are](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)**
— the funniest single line a GPS could say to a driver who is lost.

## The line

> Please keep driving toward the moon. It has followed us for forty miles, and I think it is lost too.

100 characters, one line, in the GPS unit's own calm, helpful voice.
The joke is the last clause: the one guide the driver could still trust
turns out to be lost as well. No recalculating gag, no turn-into-the-lake
template — checked against all 4,154 competitor lines submitted so far:
no exact duplicate, no shared 4-word phrase, nearest line only 0.30
word-set similarity.

## How it works

`main.ts` (Node 22, stdlib only, no network, deterministic) writes the
line to `/output/entry.txt` (or `$OUTPUT_PATH` for local runs), after
checking it against the competition gate: UTF-8 text, 1–200 characters,
not only whitespace, a single line. It reads the file back and fails
loudly if the bytes written differ from the line.

Run locally:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

## Why v2

v1 ("I have reported us missing. The police asked me to keep you
talking.") won round 1 at #1/3,070 but fell to #92/3,816 in round 2 —
outside the 3 paid places. Its line reads more like a missing-person
narration than a GPS speaking. v2 stays inside the device's own calm
navigation voice from the first word to the last, and lands its
punchline on one specific, unexpected detail at the end.
