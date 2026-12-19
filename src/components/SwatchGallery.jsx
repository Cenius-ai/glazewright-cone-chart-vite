import SwatchCard from './SwatchCard';
import { testTiles } from '../data/tiles';

const atmosphereGroups = [
  {
    key: 'oxidation',
    title: 'Oxidation',
    blurb: 'Clean, full supply of oxygen in the kiln — electric test kiln, no reduction.',
  },
  {
    key: 'reduction',
    title: 'Reduction',
    blurb: 'Oxygen-starved firing — iron and copper break, pool and blush in the chamber.',
  },
];

export default function SwatchGallery() {
  return (
    <div className="swatch-gallery">
      {atmosphereGroups.map((group) => {
        const tiles = testTiles.filter((tile) => tile.atmosphere === group.key);
        return (
          <section
            className="swatch-group"
            key={group.key}
            aria-labelledby={`swatch-group-${group.key}`}
          >
            <header className="swatch-group__head">
              <div>
                <p className="kicker">Atmosphere · {tiles.length} tiles</p>
                <h3 className="swatch-group__title" id={`swatch-group-${group.key}`}>
                  {group.title}
                </h3>
              </div>
              <p className="swatch-group__blurb">{group.blurb}</p>
            </header>
            <ul className="swatch-columns">
              {tiles.map((tile) => (
                <li className="swatch-columns__item" key={tile.id}>
                  <SwatchCard tile={tile} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
