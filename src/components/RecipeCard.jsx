import { formatGrams, formatPercent, scaleRecipe } from '../lib/scaleRecipe';
import { atmospheres } from '../data/recipes';

export default function RecipeCard({ recipe, batchWeight }) {
  const scaled = scaleRecipe(recipe, batchWeight);
  const atmosphereLabel = atmospheres[recipe.atmosphere] ?? recipe.atmosphere;

  return (
    <article className="recipe-card" aria-labelledby={`recipe-${recipe.id}`}>
      <header className="recipe-card__head">
        <p className="kicker">
          Cone {recipe.cone} · {atmosphereLabel}
        </p>
        <h3 className="recipe-card__title" id={`recipe-${recipe.id}`}>
          {recipe.name}
        </h3>
      </header>

      <table className="ingredient-table">
        <caption className="ingredient-table__caption">Batch · {formatGrams(batchWeight)}</caption>
        <thead>
          <tr>
            <th scope="col">Material</th>
            <th scope="col" className="is-numeric">
              Batch %
            </th>
            <th scope="col" className="is-numeric">
              Grams
            </th>
          </tr>
        </thead>
        <tbody>
          {scaled.rows.map((row) => (
            <tr key={row.material}>
              <th scope="row">{row.material}</th>
              <td className="is-numeric">{formatPercent(row.percent)}</td>
              <td className="is-numeric">{formatGrams(row.grams)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">Total</th>
            <td className="is-numeric">{formatPercent(scaled.totalPercent)}</td>
            <td className="is-numeric">{formatGrams(scaled.totalGrams)}</td>
          </tr>
        </tfoot>
      </table>

      <p className="recipe-card__notes">{recipe.notes}</p>
    </article>
  );
}
