import { useEffect, useState } from 'react';

/**
 * The signature 2px accent progress thread: it fills along the top edge of the
 * viewport as the page scrolls. Decorative, so it stays out of the a11y tree.
 */
export default function ScrollThread() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      if (scrollable <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, doc.scrollTop / scrollable)));
    };

    const requestMeasure = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(measure);
      }
    };

    measure();
    window.addEventListener('scroll', requestMeasure, { passive: true });
    window.addEventListener('resize', requestMeasure);

    return () => {
      window.removeEventListener('scroll', requestMeasure);
      window.removeEventListener('resize', requestMeasure);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return (
    <div className="scroll-thread" aria-hidden="true">
      <span className="scroll-thread__fill" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}
