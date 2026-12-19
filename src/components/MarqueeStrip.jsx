const studioNotes = [
  'Cone 022 · 561 °C',
  'Cone 06 · 1013 °C',
  'Cone 10 · 1305 °C',
  'Reduction · Iron Tenmoku',
  'Oxidation · Satin White',
  'Weigh to 0.1 g',
  'Test tiles pinned by atmosphere',
  'Crawling · Pinholing · Crazing',
];

/** Slow 30s marquee of studio facts. Decorative repetition, hidden from AT. */
export default function MarqueeStrip() {
  const track = [...studioNotes, ...studioNotes];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {track.map((note, index) => (
          <span className="marquee__item" key={`${note}-${index}`}>
            {note}
          </span>
        ))}
      </div>
    </div>
  );
}
