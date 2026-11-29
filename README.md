# a shorter two-phase solver

[![make.fun · rubiks-cube-solver-01-run-20261129](https://make.fun/badge/rubiks-cube-solver-01-run-20261129.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/2780qq/shorter-two-phase/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/2780qq/shorter-two-phase/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)

A 3x3x3 cube solver that spends a node budget to shorten its answers.

The score is 200 for solving plus 800 x min(1, par / moves)^2, so length dominates. The house baseline
asks the two-phase search for its first solution of at most 22 moves and stops there, which on the
practice set is 21 or 22 moves and about 565,000. This entry asks the same search to keep going, seeded
with a quick answer and then lowered, so the length limit falls as shorter answers turn up.

On the practice set of 10 cubes it answers in 16 to 20 moves for about 686,000, a fifth more than the
baseline, in about 25 seconds of the 60 the wall allows. The search is bounded by nodes rather than by
the clock, so two runs write the same bytes.

Entered in make.fun's [Rubik's Cube solver](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129) bounty.

## Running it

```sh
MAKEFUN_INPUT_DIR=path/to/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Licence

MIT. `cube.mjs` and `twophase.mjs` are make.fun's own reference (derived from cubejs 1.3.2), kept with
their LICENSE and NOTICE.
