# One Line to Your Past Self Before That Trade

[![make.fun](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![Rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/Wanxt27/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![Reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/Wanxt27/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)

A [make.fun](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966) entry: one line addressed to my past self, moments before the trade I would undo — a 100x LUNA long opened at $88.

## The line

> Past me, that 100x LUNA long at $88 is not a dip — it's a donation. Close it now, before it's worth less than the gas fee.

The warning names the trade exactly (100x, LUNA, $88) and calls it what it was: not a dip to buy, a donation to close. Sharp, specific, and painfully true in a single line — no explanation, no thread.

## How it works

`main.ts` (Node 22) writes the line, plus a single trailing newline, to `/output/entry.txt` (honoring an `OUTPUT_DIR` override for local runs). It removes only `entry.txt` before writing — never the output directory itself — then reads the file back and verifies the bytes match, the length sits inside the 1–280 character gate, the text is not only whitespace, it is exactly one line, and it ends with exactly one trailing newline. No network access, no extra files written.
