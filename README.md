# One-Star Reviews of Planet Earth

[![make.fun](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)
[![rank](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/samidyt/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b-makefun/rank.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/leaderboard)
[![reward](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/samidyt/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b-makefun/reward.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)

A [make.fun](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b) bounty entry: the funniest one-line 1-star review of Planet Earth, under 160 characters.

## The entry

> One star. Gravity only works when you drop your phone, 70% of the floor plan is water, and the landlord kept my deposit.

## How it works

`main.ts` (Node 22+, standard library only, no dependencies) writes that single
line to `/output/entry.txt` with no trailing newline, then self-checks the gate
(UTF-8 text, 1–159 characters, not only whitespace, exactly one line) and prints
the line, its character count, and its sha256.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
