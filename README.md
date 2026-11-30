# Fortune in One Breath

[![make.fun](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![Rank](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/lerrboyy/fortune-in-one-breath/rank.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![Reward](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/lerrboyy/fortune-in-one-breath/reward.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626)

Entry for the [make.fun](https://make.fun) bounty
[Fortune in One Breath](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626):
write the one-sentence fortune a person living in 2026 would keep in a wallet.

## The fortune

> The feed will still be there tomorrow; the moment in front of you will not.

75 characters, one sentence. The feed is infinite and patient — it will always be
there tomorrow — while the present moment is finite and unrepeatable. The line does
not scold the reader for looking at a screen; it invites them to notice what is in
front of them before it passes. The turn lands at the semicolon: the first half
reassures, the second half quietly takes the moment away.

## How it works

`main.ts` writes exactly that line to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt`),
UTF-8, no trailing newline — 75 characters, inside the gate's 1–80 window. It checks
the length before writing and verifies the file round-trips byte-for-byte, failing
loudly instead of producing an invalid entry. It clears only the contents of the
output directory, never the directory itself.

## Run

```sh
node main.ts
```

Reads `OUTPUT_DIR` when set, otherwise writes to `/output`.
