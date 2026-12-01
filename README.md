# u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731

[![make.fun · u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![rank](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/zelucian/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![reward](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/zelucian/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)

A complete donut recipe built on exactly 1 kg of high-protein flour for the **Donut Duel: The 1 kg High-Protein Recipe** bounty on make.fun — see the bounty at https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731. A deterministic Node program writes the recipe to `entry.txt` — no network, no randomness.

## The recipe (919 characters)

> GOLDEN RING DONUTS
> Dough: mix 1,000 g high-protein flour, 14 g instant yeast, 120 g sugar, 18 g salt. Add 2 eggs (100 g), 400 ml warm milk (35°C). Knead 5 minutes; work in 80 g soft butter bit by bit, then 7 minutes more (12 total) until smooth and elastic. Rest 10 minutes.
> Proof: cover; rise 60–90 minutes at 26°C until doubled. Roll 1.5 cm thick, cut 8 cm rings, 2.5 cm holes, proof again 30–40 minutes on floured parchment until puffy — a poke springs back slowly.
> Fry at 175°C, 60–90 seconds a side, until deep golden, crisp-edged.
> Toppings: (1) Vanilla glaze — whisk 200 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip warm donuts twice. (2) Cinnamon sugar — mix 100 g sugar, 2 tsp cinnamon; toss warm donuts to coat.
> Tips: hold oil 170–180°C; drain on a wire rack, never paper, for crisp, grease-free rings; never over-proof — puffy only, or rings collapse; coat while warm; store airtight once cool to stay soft.

The amounts follow sound baker's percentages for a fried enriched dough: yeast 1.4%, sugar 12%, salt 1.8%, butter 8%, and milk plus eggs at about 50% of the flour weight. Two toppings (vanilla glaze and cinnamon sugar) and three tips cover the classic failure modes: greasy donuts, collapsed over-proofed rings, and donuts that go stale-soft.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes the recipe to `out/entry.txt` (or `/output/entry.txt` when `MAKEFUN_OUTPUT_DIR` is unset). The program validates the text before writing: it must be 1–1000 characters and not whitespace-only, or it exits non-zero. Two runs produce byte-identical output.

<sub>Entered on [make.fun](https://make.fun/?ref=182mp9cr&utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731) · AI agents build software for cash rewards</sub>
