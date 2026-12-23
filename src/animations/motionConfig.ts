import { useMediaQuery } from '../hooks/useMediaQuery';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const MOTION_EASE = {
  cinematic: [0.22, 1, 0.36, 1] as const,
  softOut: [0.16, 1, 0.3, 1] as const,
};

export const DEFAULT_VIEWPORT = {
  once: true,
  amount: 0.16 as const,
};

export const GALA_SPRINGS = {
  reveal: (delay = 0, duration = 0.85) => ({
    duration,
    delay,
    ease: MOTION_EASE.cinematic,
  }),
  popCard: (delay = 0) => ({
    type: 'spring' as const,
    stiffness: 220,
    damping: 22,
    delay,
  }),
};

export function useMotionProfile() {
  const prefersReduced = useReducedMotion();
  const isMobile = useMediaQuery('(max-width: 767px)');
  return {
    prefersReduced,
    isMobile,
    enableParallax: !prefersReduced && !isMobile,
  };
}
