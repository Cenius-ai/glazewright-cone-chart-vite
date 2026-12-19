import { cones } from '../data/cones';
import { UNIT_LABELS, formatTemperature, heatScalePosition } from '../lib/temperature';

export default function ConeTable({ unit }) {
  const unitLabel = UNIT_LABELS[unit];
  const caption = `Pyrometric cone temperatures from cone 022 to cone 10 in ${unitLabel.long}`;

  return (
    <table className="cone-table">
      <caption className="visually-hidden">{caption}</caption>
      <thead>
        <tr>
          <th scope="col">Cone</th>
          <th scope="col" className="is-numeric">
            Temperature ({unitLabel.short})
          </th>
        </tr>
      </thead>
      <tbody>
        {cones.map((entry) => {
          const position = heatScalePosition(entry, cones, unit);
          return (
            <tr key={entry.cone}>
              <th scope="row" className="cone-table__cone">
                {entry.cone}
              </th>
              <td className="is-numeric">
                <span className="cone-table__cell">
                  <span className="cone-table__bar" aria-hidden="true">
                    <span className="cone-table__bar-fill" style={{ width: `${position}%` }} />
                  </span>
                  <span className="cone-table__value">{formatTemperature(entry, unit)}</span>
                </span>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
