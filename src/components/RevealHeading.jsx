import { Fragment } from 'react';

/**
 * Editorial display heading that reveals one word at a time (60ms stagger).
 * The words sit in the DOM as real text, so the heading is fully readable to
 * assistive tech and to a reduced-motion browser.
 */
export default function RevealHeading({ as: Tag = 'h1', text, className, id }) {
  const words = text.split(' ');

  return (
    <Tag className={className} id={id}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          {index > 0 ? ' ' : null}
          <span className="reveal-word" style={{ animationDelay: `${index * 60}ms` }}>
            {word}
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}
