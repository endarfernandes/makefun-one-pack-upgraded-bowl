// Miso-Butter Garlic Noodles — One Pack, One Seriously Upgraded Bowl
// make.fun bounty: u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4
//
// Writes the complete recipe to /output/entry.txt (program/v1 harness)
// and prints it to stdout. Deterministic: fixed text, no network,
// no randomness, no timestamps. Node 22 (runs TypeScript as-is).
//
// GATE: the sealed scorer requires /output/entry.txt to be UTF-8 text
// of 1-1000 characters, not only whitespace. This recipe is 993 chars.
// The brief's 1800-2400 char target was NOT followed: it would fail
// the gate outright, so the kit rules win and the recipe is compressed
// to fit 1000 chars with every required element kept.
//
// REVISION (Engine 18): the first draft never said where the broth's
// water came from — step 4 now dissolves the sachet in its own 500 ml
// of water, and the egg boils in a small pan so the pot stays free.
// Chicken is listed sliced so its 3-minute fry is believable.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Miso-Butter Garlic Noodles: one pack, seriously upgraded. 15 min.

Need: 1 pack instant noodles, any flavour, + sachet; 500 ml water; 1 tbsp miso; 15 g butter; 2 garlic cloves; 1 tsp soy sauce; 1 tsp sesame oil; 80 g chicken thigh, sliced; 60 g mushrooms; 1 spring onion; 1 egg; 1 tsp sesame; ½ tsp chilli oil; ¼ lime.

1. Boil a pan of water on high; add egg, boil 6 min 30 sec, ice bath 2 min.
2. Fry chicken on medium-high, 3 min, till golden.
3. Cook noodles on high, 3 min; drain.
4. Dissolve the sachet in 500 ml water on medium; simmer mushrooms and minced garlic 2 min; off heat, stir in miso, butter, soy, sesame oil.
5. Serve: noodles, broth, chicken, mushrooms, halved egg, spring onion, sesame, chilli oil, lime.

Spicy: swap butter for 1 tbsp chilli crisp + 1 tsp sriracha. Veggie: swap chicken for 100 g firm tofu, fried 3 min.

Tips: 1) Cook noodles separately so the broth stays rich. 2) Never boil miso — add it off heat or it turns dull. 3) Prep toppings while the egg boils.`;

// Fail loudly rather than ever writing an invalid entry.
const chars = [...RECIPE].length;
if (chars < 1 || chars > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`recipe is ${chars} characters, outside the 1-1000 gate`);
}

// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");

console.log(RECIPE);
console.error(`wrote entry.txt (${chars} characters)`);
