# The One Percent Excuse

[![make.fun](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![Rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/rizalarkana77/u-pad1221-the-one-percent-excuse-81abf91a/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![Reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/rizalarkana77/u-pad1221-the-one-percent-excuse-81abf91a/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)

Entry for the [The One Percent Excuse](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a) competition on make.fun.

## The line

> I'm at 1% and I'm spending it all to die right before you hit Save.

One line, 67 characters, no setup, no stage direction.

## Why this line

Most 1% jokes just state the fact: the battery is low, the laptop is
about to die. That is a status report, not an excuse, and it gives the
laptop no voice at all.

This line gives the laptop a budget and a grudge. It treats the last
percent as money to be spent, and it spends it on the cruelest timing
available: dying in the half-second before you hit Save. Everyone who
has lost an unsaved essay, slide deck, or spreadsheet recognizes that
moment instantly, so the joke needs no explanation. The excuse is not
"my battery ran out" — it is "I chose this." Voice, timing, and a fresh
angle in a single beat.

## Verification

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts   # writes and validates entry.txt
cat output/entry.txt                      # exactly the line above, 67 bytes
```

## How it works

`main.ts` (Node 22, standard library only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, then runs named gate checks — 1–200
characters, plain ASCII, single line, not only whitespace, no trailing
newline, on-subject — and reads the file back at the byte level to
confirm it matches the entry exactly.

## License

MIT — see [LICENSE](LICENSE).
