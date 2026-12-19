export const DEFAULT_BATCH_WEIGHT = 1000;

export const BATCH_WEIGHT_ERROR =
  'A positive batch weight is required — the cards below keep the last valid batch.';

const gramsFormatter = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

/**
 * Parse the raw batch-weight field. An empty string, zero, a negative number
 * or anything non-numeric is rejected so the caller can keep the last valid
 * batch on screen.
 */
export function parseBatchWeight(raw) {
  const trimmed = String(raw ?? '').trim();
  if (trimmed === '') {
    return { ok: false, value: null };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value <= 0) {
    return { ok: false, value: null };
  }
  return { ok: true, value };
}

/** Material grams for one batch percentage, rounded to one decimal place. */
export function gramsFor(percent, batchWeight) {
  return Math.round(((percent * batchWeight) / 100) * 10) / 10;
}

/** A recipe with every ingredient scaled to the given batch weight. */
export function scaleRecipe(recipe, batchWeight) {
  const rows = recipe.ingredients.map((ingredient) => ({
    material: ingredient.material,
    percent: ingredient.percent,
    grams: gramsFor(ingredient.percent, batchWeight),
  }));
  const totalPercent = rows.reduce((sum, row) => sum + row.percent, 0);
  const totalGrams = rows.reduce((sum, row) => sum + row.grams, 0);
  return {
    ...recipe,
    rows,
    totalPercent: Math.round(totalPercent * 100) / 100,
    totalGrams: Math.round(totalGrams * 10) / 10,
  };
}

export function formatGrams(amount) {
  return `${gramsFormatter.format(amount)} g`;
}

export function formatPercent(percent) {
  return `${percent}%`;
}
