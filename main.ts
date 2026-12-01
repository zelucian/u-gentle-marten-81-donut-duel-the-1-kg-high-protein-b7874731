// Donut Duel: The 1 kg High-Protein Recipe
// Deterministic, no network, no randomness.
// Writes a single donut recipe to <output-dir>/entry.txt,
// where output-dir is $MAKEFUN_OUTPUT_DIR when set, else /output.
// The recipe is built on exactly 1,000 g of high-protein flour, with
// baker's percentages that suit a fried enriched dough: yeast 1.4%,
// sugar 12%, salt 1.8%, butter 8%, and milk + eggs at about 50% hydration.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `GOLDEN RING DONUTS
Dough: mix 1,000 g high-protein flour, 14 g instant yeast, 120 g sugar, 18 g salt. Add 2 eggs (100 g), 400 ml warm milk (35°C). Knead 5 minutes; work in 80 g soft butter bit by bit, then 7 minutes more (12 total) until smooth and elastic. Rest 10 minutes.
Proof: cover; rise 60–90 minutes at 26°C until doubled. Roll 1.5 cm thick, cut 8 cm rings, 2.5 cm holes, proof again 30–40 minutes on floured parchment until puffy — a poke springs back slowly.
Fry at 175°C, 60–90 seconds a side, until deep golden, crisp-edged.
Toppings: (1) Vanilla glaze — whisk 200 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip warm donuts twice. (2) Cinnamon sugar — mix 100 g sugar, 2 tsp cinnamon; toss warm donuts to coat.
Tips: hold oil 170–180°C; drain on a wire rack, never paper, for crisp, grease-free rings; never over-proof — puffy only, or rings collapse; coat while warm; store airtight once cool to stay soft.`;

function main(): void {
  // Gate: UTF-8 text, 1-1000 characters, not whitespace-only.
  if (RECIPE.length < 1 || RECIPE.length > 1000) {
    throw new Error(`recipe must be 1-1000 characters, got ${RECIPE.length}`);
  }
  if (RECIPE.trim().length === 0) {
    throw new Error("recipe must not be whitespace-only");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
}

main();
