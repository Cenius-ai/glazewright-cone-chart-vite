import { DEFAULT_BATCH_WEIGHT, formatGrams } from '../lib/scaleRecipe';

/**
 * The one batch-weight field that drives every recipe card on the page.
 * `batch` carries the raw field text, the last valid weight in grams, and the
 * validation message (empty when the field is valid).
 */
export default function BatchWeightControl({ batch, onChange, onReset }) {
  const hasError = Boolean(batch.error);
  const describedBy = hasError
    ? 'batch-weight-help batch-weight-error'
    : 'batch-weight-help';

  return (
    <section className="batch-card" aria-labelledby="batch-weight-kicker">
      <p className="kicker" id="batch-weight-kicker">
        Shared batch
      </p>
      <label className="batch-card__label" htmlFor="batch-weight">
        Batch weight in grams
      </label>
      <div className="batch-card__row">
        <div className="batch-card__field">
          <input
            id="batch-weight"
            name="batchWeight"
            className="batch-card__input"
            type="number"
            inputMode="decimal"
            step="1"
            min="1"
            value={batch.raw}
            onChange={onChange}
            aria-invalid={hasError ? 'true' : undefined}
            aria-describedby={describedBy}
          />
          <span className="batch-card__unit" aria-hidden="true">
            g
          </span>
        </div>
        <button type="button" className="button-quiet" onClick={onReset}>
          Reset to {DEFAULT_BATCH_WEIGHT} g
        </button>
      </div>
      <p id="batch-weight-help" className="hint">
        Every recipe card below rescales to this weight, live. Currently mixing{' '}
        <strong>{formatGrams(batch.grams)}</strong>.
      </p>
      {hasError ? (
        <p id="batch-weight-error" className="field-error" role="alert">
          {batch.error}
        </p>
      ) : null}
    </section>
  );
}
