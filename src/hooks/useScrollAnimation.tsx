import { useRef } from 'react';

// Content is visible during SSR and before hydration. Page-level motion now
// progressively enhances explicit reveal targets and respects reduced motion.
export const useScrollAnimation = (_threshold = 0.1) => {
  const ref = useRef<HTMLElement>(null);
  return { ref, isVisible: true };
};
