import { useState } from 'react';
import ConeTable from '../components/ConeTable';
import RevealHeading from '../components/RevealHeading';
import { coneRangeNote, cones } from '../data/cones';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { UNITS, UNIT_LABELS } from '../lib/temperature';

const unitOptions = [
  { value: UNITS.fahrenheit, short: '°F', long: 'Fahrenheit' },
  { value: UNITS.celsius, short: '°C', long: 'Celsius' },
];

export default function ConesPage() {
  const [unit, setUnit] = useState(UNITS.fahrenheit);
  useDocumentTitle('Kiln cone chart · Glazewright Cone Chart');

  return (
    <>
      <section className="page-head" aria-labelledby="cones-heading">
        <div className="page-head__text">
          <p className="kicker">Reference · {cones.length} cones · 022 to 10</p>
          <RevealHeading as="h1" className="page-title" id="cones-heading" text="Kiln cone chart" />
          <p className="page-lead">
            Pyrometric cones bend when a firing has delivered a known amount of heat work, so the
            chart reads from cone 022 — the coolest row — down to cone 10, the hottest. Switch the
            whole table between Fahrenheit and Celsius with the toggle.
          </p>
        </div>
        <div className="unit-toggle" role="group" aria-label="Temperature unit">
          {unitOptions.map((option) => {
            const isActive = unit === option.value;
            return (
              <button
                key={option.value}
                type="button"
                className={isActive ? 'unit-toggle__button is-active' : 'unit-toggle__button'}
                aria-pressed={isActive}
                onClick={() => setUnit(option.value)}
              >
                {option.short}
                <span className="visually-hidden"> — {option.long}</span>
              </button>
            );
          })}
        </div>
      </section>

      <p className="note" role="note">
        {coneRangeNote}
      </p>

      <p className="unit-status" role="status">
        Showing every cone in {UNIT_LABELS[unit].long}.
      </p>

      <div className="table-frame">
        <ConeTable unit={unit} />
      </div>

      <section className="cones-reading" aria-labelledby="reading-heading">
        <h2 className="band__title" id="reading-heading">
          Reading the chart
        </h2>
        <div className="cones-reading__columns">
          <p>
            Cone 022 through cone 06 covers low-fire work: lustres, overglaze enamels and earthenware
            bodies. Bisque firings usually sit between cone 04 and cone 02, where the clay has lost
            its chemical water and carbon but is still porous enough to glaze.
          </p>
          <p>
            Cone 5 and cone 6 are the mid-range stoneware cones most electric kilns reach. Cone 9 and
            cone 10 are high-fire — the range where reduction glazes such as tenmoku, celadon and
            shino do their work. Between cone 01 and cone 1 the numbering restarts, so cone 1 is
            hotter than cone 01.
          </p>
        </div>
      </section>
    </>
  );
}
