import { useMemo } from 'react';

const clampPercent = (value) => {
  if (Number.isNaN(value)) {
    return 1;
  }

  return Math.max(0, Math.min(1, value));
};

export function usePostRenderStates() {
  return useMemo(() => {
    return {
      style: {
        animationName: 'hero-focus-shift',
        animationDuration: '1s',
        animationFillMode: 'forwards',
        animationTimingFunction: 'var(--premium-easing, cubic-bezier(0.22, 1, 0.36, 1))',
      },
      articleContainerClass: 'relative mx-auto w-full',
      getImageParallaxStyle: (scrollY) => ({
        transform: `translateY(${(scrollY || 0) * 0.02}px)`,
      }),
      getImageOpacity: (scrollY, windowHeight = 1) => {
        const fadeThreshold = windowHeight * 0.4;
        const opacity = 1 - ((scrollY || 0) / fadeThreshold);
        return clampPercent(opacity);
      },
    };
  }, []);
}
