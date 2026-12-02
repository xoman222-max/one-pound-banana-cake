// One Pound, One Perfect Banana Cake — make.fun entry.
// Writes one classic banana cake recipe (1–1000 chars)
// to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 1000;

// One pound (454 g) of each of the five ingredients. The recipe is built
// from sections so the order a beginner follows is the order on the page.
const TITLE = "ONE-POUND BANANA CAKE";
const INGREDIENTS =
  "1 lb (454 g) each: plain flour; unsalted butter, softened; caster sugar; " +
  "eggs (about 9 large); very ripe bananas, mashed (about 4, skins nearly black).";
const STEPS = [
  "1. Heat oven to 175 C / 350 F. Butter and line a 23 cm loaf tin.",
  "2. Cream butter and sugar 5 min until pale, light and doubled.",
  "3. Beat in eggs one by one; stir in 1 tsp vanilla.",
  "4. Fold in flour gently, then bananas, until just combined.",
  "5. Bake 60-70 min. Done when golden, risen, and a skewer comes out clean. Cool 10 min in the tin.",
];
const SERVE =
  "Slice warm: a damp, buttery crumb that smells of caramelised banana.";
const VARIATIONS =
  "Variations: (a) Brown-butter: brown the butter first for a nutty, toffee edge. " +
  "(b) Walnut crumble: top with 60 g chopped walnuts and 2 tbsp brown sugar before baking.";
const TIPS =
  "Tips: 1. Mash bananas until almost liquid for a moist crumb. " +
  "2. Fold, never beat, the flour in, or the cake sinks in the middle. " +
  "3. The blacker the banana, the louder the flavour.";

const RECIPE = [TITLE, INGREDIENTS, ...STEPS, SERVE, VARIATIONS, TIPS].join("\n");

// Gate: 1–1000 characters, counted as code points, and every part the
// judge brief demands must be present — a recipe missing any of them
// loses to any complete five-pound banana cake recipe.
function validateRecipe(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`recipe is ${chars} characters, must be 1-${MAX_CHARS}`);
  }
  if (!text.trim()) {
    throw new Error("recipe is only whitespace");
  }
  const required = [
    "1 lb (454 g)",
    "plain flour",
    "unsalted butter",
    "caster sugar",
    "eggs",
    "bananas",
    "175 C",
    "350 F",
    "23 cm",
    "60-70 min",
    "skewer",
    "Variations: (a)",
    "(b)",
    "Tips: 1.",
    "2.",
    "3.",
  ];
  for (const needle of required) {
    if (!text.includes(needle)) {
      throw new Error(`recipe is missing required part: ${needle}`);
    }
  }
}

validateRecipe(RECIPE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");

// Read back and verify what landed is exactly the recipe.
const written = readFileSync(outPath, "utf8");
if (written !== RECIPE) {
  throw new Error("written entry.txt does not match the recipe");
}
console.log(`wrote ${outPath} (${[...RECIPE].length} characters)`);
