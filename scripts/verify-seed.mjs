#!/usr/bin/env node
// Seed check for Glazewright Cone Chart.
//
// The app is a static site, so the "seed" is the set of bundled data modules
// under src/data. This script proves those modules are complete and internally
// consistent before the app ships. It is idempotent, touches no network, never
// starts the HTTP server, and exits non-zero on any problem.

import { glazeRecipes } from '../src/data/recipes.js';
import { cones } from '../src/data/cones.js';
import { testTiles } from '../src/data/tiles.js';

const problems = [];

function expect(condition, message) {
  if (!condition) {
    problems.push(message);
  }
}

// Glaze recipes: four cards, percentages total 100, both atmospheres present.
expect(glazeRecipes.length === 4, `expected 4 glaze recipes, found ${glazeRecipes.length}`);
const recipeIds = new Set();
for (const recipe of glazeRecipes) {
  expect(!recipeIds.has(recipe.id), `duplicate recipe id: ${recipe.id}`);
  recipeIds.add(recipe.id);
  const total = recipe.ingredients.reduce((sum, ingredient) => sum + ingredient.percent, 0);
  expect(
    Math.abs(total - 100) < 0.001,
    `recipe ${recipe.id} batch percentages total ${total}, expected 100`,
  );
  expect(recipe.ingredients.length >= 4, `recipe ${recipe.id} has too few ingredients`);
  expect(recipe.notes && recipe.notes.length > 20, `recipe ${recipe.id} is missing notes`);
  expect(
    recipe.atmosphere === 'oxidation' || recipe.atmosphere === 'reduction',
    `recipe ${recipe.id} has an unknown atmosphere: ${recipe.atmosphere}`,
  );
}
expect(
  new Set(glazeRecipes.map((recipe) => recipe.atmosphere)).size === 2,
  'glaze recipes should cover both oxidation and reduction',
);

// Cones: 022 through 10 inclusive, unique, monotone in both scales.
expect(cones.length === 32, `expected 32 cone rows, found ${cones.length}`);
expect(cones[0].cone === '022', `first cone should be 022, found ${cones[0].cone}`);
expect(cones[cones.length - 1].cone === '10', `last cone should be 10, found ${cones[cones.length - 1].cone}`);
expect(new Set(cones.map((entry) => entry.cone)).size === cones.length, 'duplicate cone labels');
for (let index = 0; index < cones.length; index += 1) {
  const entry = cones[index];
  expect(Number.isFinite(entry.fahrenheit), `cone ${entry.cone} is missing a Fahrenheit value`);
  expect(Number.isFinite(entry.celsius), `cone ${entry.cone} is missing a Celsius value`);
  const derived = Math.round(((entry.fahrenheit - 32) * 5) / 9);
  expect(
    entry.celsius === derived,
    `cone ${entry.cone} Celsius ${entry.celsius} does not match its Fahrenheit ${entry.fahrenheit} (${derived})`,
  );
  if (index > 0) {
    expect(
      entry.fahrenheit > cones[index - 1].fahrenheit,
      `cone ${entry.cone} is not hotter than ${cones[index - 1].cone}`,
    );
  }
}

// Test tiles: both atmosphere groups populated, defect tags present.
const oxidationTiles = testTiles.filter((tile) => tile.atmosphere === 'oxidation');
const reductionTiles = testTiles.filter((tile) => tile.atmosphere === 'reduction');
expect(oxidationTiles.length >= 3, `expected at least 3 oxidation tiles, found ${oxidationTiles.length}`);
expect(reductionTiles.length >= 3, `expected at least 3 reduction tiles, found ${reductionTiles.length}`);
expect(new Set(testTiles.map((tile) => tile.id)).size === testTiles.length, 'duplicate test tile ids');
for (const tile of testTiles) {
  expect(/^#[0-9a-f]{6}$/i.test(tile.colorHex), `tile ${tile.id} has an invalid colour: ${tile.colorHex}`);
  expect(tile.defectTags.length > 0, `tile ${tile.id} has no defect tags`);
}
const allTags = new Set(testTiles.flatMap((tile) => tile.defectTags));
expect(allTags.has('Crawling'), 'no tile is tagged Crawling');
expect(allTags.has('Pinholing'), 'no tile is tagged Pinholing');

if (problems.length > 0) {
  console.error('Seed check failed:');
  for (const problem of problems) {
    console.error(`  - ${problem}`);
  }
  process.exit(1);
}

console.log('Seed check passed:');
console.log(`  glaze recipes : ${glazeRecipes.length} (${glazeRecipes.map((r) => r.name).join(', ')})`);
console.log(`  cone rows     : ${cones.length} (cone 022 → cone 10)`);
console.log(`  test tiles    : ${testTiles.length} (${oxidationTiles.length} oxidation, ${reductionTiles.length} reduction)`);
console.log(`  defect tags   : ${[...allTags].sort().join(', ')}`);
