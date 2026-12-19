import { atmospheres } from '../data/recipes';

/** Small deterministic hash so each tile's marks sit in a different place. */
function hashTile(id) {
  let hash = 0;
  for (let index = 0; index < id.length; index += 1) {
    hash = (hash * 31 + id.charCodeAt(index)) % 997;
  }
  return hash;
}

function tileMarks(tile) {
  const offset = hashTile(tile.id) % 9;
  const marks = [];

  if (tile.defectTags.includes('Crawling')) {
    marks.push(
      <path
        key="crawl-a"
        className="swatch__crack"
        d={`M${22 + offset} 44 l14 20 l-9 18 l16 22`}
      />,
      <path
        key="crawl-b"
        className="swatch__crack"
        d={`M${94 - offset} 62 l-12 16 l8 20 l-14 18`}
      />,
      <ellipse
        key="crawl-pull"
        className="swatch__bare"
        cx={64 + offset}
        cy={132}
        rx={11}
        ry={16}
      />,
    );
  }

  if (tile.defectTags.includes('Pinholing')) {
    const dots = [0, 1, 2, 3, 4, 5].map((step) => (
      <circle
        key={`pin-${step}`}
        className="swatch__pin"
        cx={30 + ((step * 19 + offset * 3) % 78)}
        cy={52 + ((step * 23 + offset * 5) % 88)}
        r={1.8 + (step % 3) * 0.5}
      />
    ));
    marks.push(<g key="pins">{dots}</g>);
  }

  if (tile.defectTags.includes('Crazing')) {
    marks.push(
      <path
        key="craze-a"
        className="swatch__craze"
        d={`M${38 + offset} 96 l18 14 l-8 16 l20 12`}
      />,
      <path
        key="craze-b"
        className="swatch__craze"
        d={`M${84 - offset} 88 l-10 18 l12 14 l-6 18`}
      />,
    );
  }

  if (tile.defectTags.includes('Blistering')) {
    marks.push(
      <circle key="blister-a" className="swatch__blister" cx={46} cy={110} r={5} />,
      <circle key="blister-b" className="swatch__blister" cx={86} cy={74} r={4} />,
    );
  }

  return marks;
}

export default function SwatchCard({ tile }) {
  const atmosphereLabel = atmospheres[tile.atmosphere] ?? tile.atmosphere;
  const description = `${tile.title}, fired in ${atmosphereLabel} atmosphere, defects: ${tile.defectTags.join(', ')}`;

  return (
    <figure className="swatch-card">
      <svg
        className="swatch"
        viewBox="0 0 132 168"
        role="img"
        aria-label={description}
        focusable="false"
        style={{ '--swatch': tile.colorHex }}
      >
        <rect className="swatch__body" x="0" y="0" width="132" height="168" />
        <rect className="swatch__light" x="0" y="0" width="132" height="74" />
        <path
          className="swatch__pool"
          d="M0 112 q26 -12 52 -3 q30 10 54 -6 q16 -8 26 -2 l0 67 l-132 0 z"
        />
        <path className="swatch__drip" d="M30 104 q8 28 0 42 q14 -8 12 -42 z" />
        <path className="swatch__drip" d="M88 100 q7 24 -1 36 q13 -6 11 -36 z" />
        {tileMarks(tile)}
        <rect className="swatch__edge" x="0.5" y="0.5" width="131" height="167" />
      </svg>
      <figcaption className="swatch-card__caption">
        <span className="swatch-card__title">{tile.title}</span>
        <ul className="tag-list">
          {tile.defectTags.map((tag) => (
            <li className="tag" key={tag}>
              {tag}
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
