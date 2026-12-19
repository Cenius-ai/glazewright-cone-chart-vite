import { describe, expect, it } from 'vitest';
import { glazeRecipes } from '../src/data/recipes.js';
import { cones } from '../src/data/cones.js';
import { testTiles } from '../src/data/tiles.js';
import {
  DEFAULT_BATCH_WEIGHT,
  formatGrams,
  gramsFor,
  parseBatchWeight,
  scaleRecipe,
} from '../src/lib/scaleRecipe.js';
import { fahrenheitToCelsius, formatTemperature, heatScalePosition } from '../src/lib/temperature.js';

describe('seed data', () => {
  it('ships four glaze recipes whose batch percentages total 100', () => {
    expect(glazeRecipes).toHaveLength(4);
    for (const recipe of glazeRecipes) {
      const total = recipe.ingredients.reduce((sum, ingredient) => sum + ingredient.percent, 0);
      expect(total).toBeCloseTo(100, 5);
      expect(recipe.ingredients.length).toBeGreaterThanOrEqual(4);
      expect(recipe.atmosphere === 'oxidation' || recipe.atmosphere === 'reduction').toBe(true);
    }
  });

  it('ships every cone from 022 through 10 exactly once, hottest last', () => {
    const labels = cones.map((entry) => entry.cone);
    expect(labels).toHaveLength(32);
    expect(new Set(labels).size).toBe(32);
    expect(labels[0]).toBe('022');
    expect(labels[labels.length - 1]).toBe('10');
    for (let index = 1; index < cones.length; index += 1) {
      expect(cones[index].fahrenheit).toBeGreaterThan(cones[index - 1].fahrenheit);
      expect(cones[index].celsius).toBeGreaterThan(cones[index - 1].celsius);
    }
  });

  it('keeps every stored Celsius value in step with its Fahrenheit twin', () => {
    for (const entry of cones) {
      expect(entry.celsius).toBe(fahrenheitToCelsius(entry.fahrenheit));
    }
  });

  it('ships test tiles in both atmospheres with Crawling and Pinholing present', () => {
    const oxidation = testTiles.filter((tile) => tile.atmosphere === 'oxidation');
    const reduction = testTiles.filter((tile) => tile.atmosphere === 'reduction');
    expect(oxidation.length).toBeGreaterThanOrEqual(3);
    expect(reduction.length).toBeGreaterThanOrEqual(3);
    const tags = testTiles.flatMap((tile) => tile.defectTags);
    expect(tags).toContain('Crawling');
    expect(tags).toContain('Pinholing');
    expect(new Set(testTiles.map((tile) => tile.id)).size).toBe(testTiles.length);
  });
});

describe('batch weight parsing', () => {
  it('accepts positive numbers and rejects empty, zero and negative input', () => {
    expect(parseBatchWeight('1000')).toEqual({ ok: true, value: 1000 });
    expect(parseBatchWeight(' 250.5 ')).toEqual({ ok: true, value: 250.5 });
    expect(parseBatchWeight('')).toEqual({ ok: false, value: null });
    expect(parseBatchWeight('   ')).toEqual({ ok: false, value: null });
    expect(parseBatchWeight('0')).toEqual({ ok: false, value: null });
    expect(parseBatchWeight('-50')).toEqual({ ok: false, value: null });
    expect(parseBatchWeight('abc')).toEqual({ ok: false, value: null });
  });
});

describe('scaleRecipe', () => {
  it('turns the default 1000 g batch into percentage × 10 grams', () => {
    const recipe = glazeRecipes.find((item) => item.id === 'iron-tenmoku');
    const scaled = scaleRecipe(recipe, DEFAULT_BATCH_WEIGHT);
    const iron = scaled.rows.find((row) => row.material === 'Red Iron Oxide');
    expect(iron.percent).toBe(10);
    expect(iron.grams).toBe(100);
    expect(scaled.totalPercent).toBe(100);
    expect(scaled.totalGrams).toBe(1000);
  });

  it('rounds gram amounts to one decimal place', () => {
    expect(gramsFor(2.5, 1000)).toBe(25);
    expect(gramsFor(7.5, 333)).toBe(25);
    expect(gramsFor(1, 500)).toBe(5);
    expect(gramsFor(33.3, 1000)).toBe(333);
    expect(gramsFor(2.5, 123)).toBe(3.1);
    expect(formatGrams(1234.56)).toBe('1,234.6 g');
  });

  it('scales every ingredient by the batch weight without touching percentages', () => {
    const recipe = glazeRecipes.find((item) => item.id === 'satin-white');
    const half = scaleRecipe(recipe, 500);
    const full = scaleRecipe(recipe, 1000);
    half.rows.forEach((row, index) => {
      expect(row.percent).toBe(full.rows[index].percent);
      expect(row.grams).toBeCloseTo(full.rows[index].grams / 2, 5);
    });
  });
});

describe('temperature helpers', () => {
  it('formats each unit with the right suffix and thousands separator', () => {
    const cone10 = cones[cones.length - 1];
    expect(formatTemperature(cone10, 'F')).toBe('2,381 °F');
    expect(formatTemperature(cone10, 'C')).toBe('1,305 °C');
  });

  it('places the coolest cone at the bottom of the heat scale', () => {
    expect(heatScalePosition(cones[0], cones, 'F')).toBe(4);
    expect(heatScalePosition(cones[cones.length - 1], cones, 'F')).toBe(100);
  });
});
