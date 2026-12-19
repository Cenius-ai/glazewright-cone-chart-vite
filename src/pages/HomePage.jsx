import { useState } from 'react';
import BatchWeightControl from '../components/BatchWeightControl';
import MarqueeStrip from '../components/MarqueeStrip';
import RecipeCard from '../components/RecipeCard';
import RevealHeading from '../components/RevealHeading';
import SwatchGallery from '../components/SwatchGallery';
import { glazeRecipes } from '../data/recipes';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import {
  BATCH_WEIGHT_ERROR,
  DEFAULT_BATCH_WEIGHT,
  formatGrams,
  parseBatchWeight,
} from '../lib/scaleRecipe';

/** Build reference stamped on the studio's copy of the app; also in CHANGELOG.md. */
export const RELEASE_TOKEN = 'FUS2612191139PMIW';

const initialState = {
  raw: String(DEFAULT_BATCH_WEIGHT),
  grams: DEFAULT_BATCH_WEIGHT,
  error: '',
};

export default function HomePage() {
  const [batch, setBatch] = useState(initialState);
  useDocumentTitle('Glazewright Cone Chart — glaze batches, test tiles and cone temperatures');

  const handleBatchChange = (event) => {
    const raw = event.target.value;
    const parsed = parseBatchWeight(raw);
    if (parsed.ok) {
      setBatch({ raw, grams: parsed.value, error: '' });
      return;
    }
    // Keep the last valid amounts on screen and explain what is wrong.
    setBatch((current) => ({ raw, grams: current.grams, error: BATCH_WEIGHT_ERROR }));
  };

  const handleBatchReset = () => setBatch(initialState);

  return (
    <>
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero__lead">
          <p className="kicker">Studio glaze index · Cone 022 to cone 10</p>
          <RevealHeading
            className="hero__title"
            id="hero-heading"
            text="Weigh the batch. Read the cone."
          />
          <p className="hero__copy">
            Glaziewright is the glaze-room page that stays open on the bench: four working recipes
            that rescale to any batch weight, the test tiles from the last two firings pinned up by
            atmosphere, and a kiln cone chart that reads in Fahrenheit or Celsius.
          </p>
        </div>
        <BatchWeightControl batch={batch} onChange={handleBatchChange} onReset={handleBatchReset} />
      </section>

      <section className="whats-new" aria-labelledby="whats-new-heading">
        <h2 className="whats-new__label" id="whats-new-heading">
          What's new
        </h2>
        <p className="whats-new__body">
          The cone chart now flips between Fahrenheit and Celsius from one toggle, and every test
          tile on the swatch wall carries the defects its firing left behind. Batch build{' '}
          <span className="whats-new__token">{RELEASE_TOKEN}</span> — full notes in CHANGELOG.md.
        </p>
      </section>

      <MarqueeStrip />

      <section className="band" aria-labelledby="recipes-heading">
        <header className="band__head">
          <div>
            <p className="kicker">Section 01 · Batch recipes</p>
            <h2 className="band__title" id="recipes-heading">
              Four glazes, one batch weight
            </h2>
          </div>
          <p className="band__meta">
            Mixing {formatGrams(batch.grams)} · percentages stay fixed, gram amounts follow the
            shared batch field above.
          </p>
        </header>
        <div className="recipe-grid">
          {glazeRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} batchWeight={batch.grams} />
          ))}
        </div>
      </section>

      <section className="band" aria-labelledby="swatches-heading">
        <header className="band__head">
          <div>
            <p className="kicker">Section 02 · Test tiles</p>
            <h2 className="band__title" id="swatches-heading">
              Swatch wall, by atmosphere
            </h2>
          </div>
          <p className="band__meta">
            Each tile is a real glaze test from the studio shelf, tagged with what the firing did to
            it.
          </p>
        </header>
        <SwatchGallery />
      </section>
    </>
  );
}
