import { useEffect, useState } from 'react';

const getScrollProgress = () => {
  const docHeight = document.body.scrollHeight - window.innerHeight;
  if (docHeight <= 0) {
    return 0;
  }

  return Math.min(window.scrollY / docHeight, 1) * 100;
};

export function useScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let frame = null;

    const onScroll = () => {
      if (frame !== null) {
        return;
      }

      frame = requestAnimationFrame(() => {
        frame = null;
        setScrollProgress(getScrollProgress());
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      if (frame !== null) {
        cancelAnimationFrame(frame);
      }

      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return scrollProgress;
}
