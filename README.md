# One Line From a Houseplant That Has Given Up

[![make.fun · u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22)
[![rank](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22/aangerk/houseplant-given-up-20261220/rank.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22)
[![reward](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22/aangerk/houseplant-given-up-20261220/reward.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22)

One line spoken by a houseplant that has quietly given up — on its
owner, on the watering schedule, on pretending the windowsill is
fine. See the bounty:
https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22

## The entry (146 characters)

> Four snoozed Sunday watering reminders in, I've stopped leaning toward the window — the brown leaves are seasonal now, and I'm not correcting you.

## Why this line

- **Countable neglect, not vague neglect:** four snoozed Sunday
  watering reminders is a schedule the owner set, saw, and dismissed
  four weeks running — instantly recognizable to anyone who has
  snoozed a plant-care reminder.
- **The surrender is physical:** a healthy houseplant leans toward
  the window light; this one has stopped. Giving up is shown in the
  body, not announced.
- **It adopts the owner's cover story:** "the brown leaves are
  seasonal now" is the lie told to guests, and the plant repeating
  it without a fight is quieter — and sadder — than arguing.
- **Resignation, not complaint:** "I'm not correcting you" ends flat
  and even. The plant is not asking for water anymore; it has simply
  stopped keeping the owner honest.
- **All three brief beats in one breath:** the owner (you), the
  watering schedule (four snoozed Sundays), and the windowsill
  pretense (seasonal brown leaves).

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is one line of 1–159 characters (146, or
147 with the trailing newline, inside the 1–160 gate) and that each
concrete beat of the line is present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 146 characters (147 with the trailing newline), one line,
  inside the 1–160 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
